"use client"

import Image from "next/image"
import Link from "next/link"
import { motion, useInView, AnimatePresence } from "framer-motion"
import { useRef, useEffect, useState } from "react"
import { ArrowRight, Check, ShieldCheck, Truck, Leaf, Zap, Download, FileText, ShoppingCart } from "lucide-react"
import { PRODUCTS } from "@/lib/products"
import { Reveal } from "@/components/motion/Reveal"
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup"
import { useCart } from "@/lib/cart-context"
import { toast } from "sonner"
import { ReviewsSection } from "@/components/Reviews"

const E = [0.16, 1, 0.3, 1] as const

// ── Animated stat ──────────────────────────────────────────
function AnimatedStat({ value, label, index = 0 }: { value: string; label: string; index?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-40px" })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.12, ease: E }}
      className="flex flex-col items-center text-center px-6 py-14"
    >
      <motion.span
        initial={{ opacity: 0, scale: 0.85 }}
        animate={inView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.5, delay: index * 0.12 + 0.1, ease: E }}
        className="font-display font-extrabold leading-none mb-3"
        style={{ fontSize: "clamp(2.5rem,5vw,4rem)", color: "#39FF14" }}
      >
        {value}
      </motion.span>
      <span className="text-sm font-medium max-w-[160px] leading-relaxed" style={{ color: "rgba(255,255,255,0.5)" }}>
        {label}
      </span>
    </motion.div>
  )
}

// ── Product card with equal-aspect image + green wave hover ─
function ProductCard({ product, index }: { product: (typeof PRODUCTS)[0]; index: number }) {
  const [hovered, setHovered] = useState(false)
  const { addItem } = useCart()
  const front = product.images[0]
  const back  = product.images[1] ?? product.images[0]

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    addItem(product, 0, 1) // Add first variant (single pack) with quantity 1
    toast.success(`Added ${product.name} to cart!`)
  }

  return (
    <StaggerItem>
      <motion.article
        whileHover={{ y: -6 }}
        transition={{ duration: 0.3, ease: E }}
        onHoverStart={() => setHovered(true)}
        onHoverEnd={() => setHovered(false)}
        className="group flex flex-col h-full rounded-3xl overflow-hidden transition-all duration-300"
        style={{ background: "#111111", border: "1px solid #222222" }}
      >
        {/* Image — fixed aspect, both images same size */}
        <Link
          href={`/products/${product.slug}`}
          className="relative overflow-hidden block"
          aria-label={`View ${product.name}`}
          style={{ aspectRatio: "1 / 1", background: "transparent" }}
        >
          {/* Front image */}
          <AnimatePresence initial={false}>
            {!hovered && (
              <motion.div
                key="front"
                initial={{ opacity: 0, y: 0 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.45, ease: E }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <Image
                  src={front}
                  alt={product.name}
                  fill
                  sizes="(max-width:1024px) 50vw, 50vw"
                  className="object-contain p-6"
                  priority={index === 0}
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Back image — slides up with green wave */}
          <AnimatePresence initial={false}>
            {hovered && (
              <motion.div
                key="back"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.5, ease: E }}
                className="absolute inset-0 flex items-center justify-center"
              >
                {/* Green wave at bottom */}
                <motion.div
                  initial={{ scaleY: 0, originY: 1 }}
                  animate={{ scaleY: 1 }}
                  exit={{ scaleY: 0 }}
                  transition={{ duration: 0.4, ease: E }}
                  className="absolute bottom-0 left-0 right-0 h-16 pointer-events-none"
                  style={{
                    background: "linear-gradient(to top, rgba(57,255,20,0.08) 0%, transparent 100%)",
                    borderBottom: "1px solid rgba(57,255,20,0.15)",
                  }}
                  aria-hidden="true"
                />
                <Image
                  src={back}
                  alt={`${product.name} — back view`}
                  fill
                  sizes="(max-width:1024px) 50vw, 50vw"
                  className="object-contain p-6"
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Badges */}
          <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-2xs font-bold tracking-wider z-10"
            style={{ background: "#39FF14", color: "#000" }}>
            {product.badge}
          </div>
          {product.freeGift && (
            <div className="absolute bottom-3 left-3 right-3 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-2xs font-semibold z-10"
              style={{ background: "rgba(57,255,20,0.12)", border: "1px solid rgba(57,255,20,0.3)", color: "#39FF14" }}>
              🍯 {product.freeGift.label} included
            </div>
          )}
        </Link>

        {/* Body */}
        <div className="flex flex-col flex-1 p-4 md:p-5 gap-3">
          <div>
            <Link href={`/products/${product.slug}`}>
              <h3 className="font-display font-bold text-base md:text-xl text-white leading-tight mb-1 hover:text-neon transition-colors">
                {product.name}
              </h3>
            </Link>
            <p className="text-xs md:text-sm line-clamp-1" style={{ color: "rgba(255,255,255,0.4)" }}>
              {product.tagline}
            </p>
          </div>

          <ul className="hidden md:block space-y-1.5">
            {product.benefits.slice(0, 3).map((b) => (
              <li key={b} className="flex items-center gap-2 text-xs" style={{ color: "rgba(255,255,255,0.55)" }}>
                <Check size={10} style={{ color: "#39FF14" }} className="flex-shrink-0" aria-hidden="true" />
                {b}
              </li>
            ))}
          </ul>

          <div className="mt-auto pt-3" style={{ borderTop: "1px solid #222222" }}>
            <div className="flex items-baseline gap-2 mb-1">
              <span className="font-display font-extrabold text-xl md:text-2xl" style={{ color: "#39FF14" }}>
                ₹{product.price}
              </span>
              <span className="text-xs md:text-sm line-through" style={{ color: "rgba(255,255,255,0.3)" }}>
                ₹{product.originalPrice}
              </span>
            </div>
            {product.bundlePrice && (
              <p className="text-xs mb-2" style={{ color: "rgba(255,255,255,0.35)" }}>
                {product.bundleQty}-pack: <strong style={{ color: "#39FF14" }}>₹{product.bundlePrice}</strong>
              </p>
            )}
            <div className="flex gap-2">
              <button
                onClick={handleAddToCart}
                className="flex-1 flex items-center justify-center gap-2 h-11 rounded-full font-bold text-xs md:text-sm transition-all hover:brightness-110"
                style={{ background: "#39FF14", color: "#000" }}
              >
                <ShoppingCart size={16} />
                Add
              </button>
              <Link href={`/products/${product.slug}`}
                className="flex items-center justify-center h-11 px-4 rounded-full font-bold text-xs md:text-sm transition-all"
                style={{ background: "rgba(57,255,20,0.1)", color: "#39FF14", border: "1px solid rgba(57,255,20,0.3)" }}>
                View
              </Link>
            </div>
          </div>
        </div>
      </motion.article>
    </StaggerItem>
  )
}

const TICKER = [
  "FSSAI Certified · Lic. 21526001001336",
  "12.66g Protein per 30g Beans pack",
  "High fiber Muesli",
  "Zero trans-fat",
  "Ships pan-India · 3–7 days",
  "Protein Beans ₹50/pack",
  "Crunchy Muesli ₹70/pack · FREE honey sachet",
  "Bundle 10-pack: Muesli ₹700 · Beans ₹500",
  "100% natural",
  "Lab tested · Varni Analytical LLP",
]

const FEATURES = [
  { icon: ShieldCheck, label: "FSSAI Certified",   sub: "Lic. 21526001001336"   },
  { icon: Leaf,        label: "High fiber",         sub: "Muesli — naturally rich"  },
  { icon: Zap,         label: "12.66g protein",     sub: "Per 30g beans pack"   },
  { icon: Truck,       label: "Ships pan-India",    sub: "Mumbai to your door" },
]

const STATS = [
  { value: "12.66g",label: "Natural protein per 30g beans pack"  },
  { value: "High",  label: "Dietary fiber in Muesli" },
  { value: "100%",  label: "Natural ingredients, zero shortcuts" },
]

// Lab reports with real data
const LAB_REPORTS = [
  {
    product:    "Breakfast Muesli",
    sampleName: "Makhana (Mix Muesli)",
    labId:      "VAL/2607/270003",
    ulrNo:      "TC1193926000029231",
    reportDate: "07-08-2026",
    labName:    "Varni Analytical LLP",
    pdfPath:    "/certs/quality-1.pdf",
    refNo:      "VAL/TC/2607270003",
    qrLink:     "https://tracesam.varnianalyticallabs.in/RD?_=OTY2MDQ=",
    qrImage:    "/qr-muesli-report.png",
    highlights: [
      { label: "Protein",      value: "15.51g/100g" },
      { label: "Trans Fat",    value: "ND (<0.05g)"  },
      { label: "Dietary Fibre",value: "8.73g/100g"  },
      { label: "Energy",       value: "462.5 kcal"  },
    ],
  },
  {
    product:    "Protein Beans",
    sampleName: "Edamame",
    labId:      "VAL/2607/270004",
    ulrNo:      "TC1193926000029230",
    reportDate: "07-08-2026",
    labName:    "Varni Analytical LLP",
    pdfPath:    "/certs/quality-2.pdf",
    refNo:      "VAL/TC/2607270004",
    qrLink:     "https://tracesam.varnianalyticallabs.in/RD?_=OTY2MDU=",
    qrImage:    "/qr-beans-report.png",
    highlights: [
      { label: "Protein",      value: "42.21g/100g" },
      { label: "Trans Fat",    value: "ND (<0.05g)"  },
      { label: "Dietary Fibre",value: "14.23g/100g" },
      { label: "Energy",       value: "434.6 kcal"  },
    ],
  },
]

export default function HomePage() {
  return (
    <div className="flex flex-col overflow-x-hidden" style={{ background: "#000000" }}>

      {/* ══ HERO ════════════════════════════════════════════ */}
      <section className="relative min-h-[85vh] md:min-h-[90vh] flex items-center overflow-hidden" style={{ background: "#000000" }}>
        <div className="pointer-events-none absolute inset-0"
          style={{ background: "radial-gradient(ellipse 70% 60% at 65% 10%, rgba(57,255,20,0.06) 0%, transparent 65%)" }}
          aria-hidden="true" />
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 w-full relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-[52%_48%] gap-8 md:gap-10 items-center min-h-[82vh] md:min-h-[88vh] py-12 md:py-16">
            <div>
              <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: E }}>
                <span className="eyebrow mb-4 md:mb-5 block text-2xs md:text-xs">Handcrafted in India · FSSAI 21526001001336</span>
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.08, ease: E }}
                className="font-display font-extrabold text-white text-balance mb-4 md:mb-5 leading-[0.95]"
                style={{ fontSize: "clamp(2.5rem,10vw,6rem)", letterSpacing: "-0.04em" }}
              >
                Real food.<br />
                <span className="gradient-text">No shortcuts.</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.16, ease: E }}
                className="text-base md:text-lg leading-relaxed max-w-[460px] mb-6 md:mb-8"
                style={{ color: "rgba(255,255,255,0.55)" }}
              >
                Protein Beans 12.66g protein. High fiber Muesli. FSSAI certified, lab tested, ships pan-India.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.22, ease: E }}
                className="flex flex-wrap gap-2 mb-6 md:mb-9"
              >
                {[{ l: "Protein Beans", p: "₹50" }, { l: "Muesli", p: "₹70" }, { l: "10 pcs pack", p: "from ₹500" }].map((c) => (
                  <div key={c.l} className="inline-flex items-center gap-1.5 px-2.5 py-1.5 md:px-3 md:py-1.5 rounded-full text-xs md:text-sm font-medium"
                    style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.75)" }}>
                    {c.l} <span style={{ color: "#39FF14", fontWeight: 700 }}>{c.p}</span>
                  </div>
                ))}
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.28, ease: E }}
                className="flex flex-col sm:flex-row flex-wrap gap-3"
              >
                <Link href="/products" className="btn-neon text-sm justify-center sm:justify-start">Shop Products <ArrowRight size={15} /></Link>
                <a href={`https://wa.me/918237619015?text=${encodeURIComponent("Hi BreakFit! I want to order")}`}
                  target="_blank" rel="noopener noreferrer" className="btn-ghost text-sm justify-center sm:justify-start">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                  </svg>
                  Order on WhatsApp
                </a>
              </motion.div>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.4, ease: E }}
                className="flex flex-wrap gap-4 md:gap-5 mt-6 md:mt-9 pt-5 md:pt-7" style={{ borderTop: "1px solid rgba(255,255,255,0.1)" }}>
                {["FSSAI Certified", "Lab tested", "Free delivery ₹500+"].map((t) => (
                  <span key={t} className="flex items-center gap-1.5 text-2xs md:text-xs font-medium" style={{ color: "rgba(255,255,255,0.4)" }}>
                    <Check size={11} style={{ color: "#39FF14" }} className="flex-shrink-0" aria-hidden="true" />{t}
                  </span>
                ))}
              </motion.div>
            </div>
            <motion.div initial={{ opacity: 0, scale: 0.93 }} animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2, ease: E }}
              className="flex items-center justify-center mt-8 lg:mt-0">
              <div className="relative w-full max-w-[320px] sm:max-w-[360px] lg:max-w-[400px] rounded-3xl lg:rounded-4xl overflow-hidden" style={{ aspectRatio: "4/5", background: "#0A0A0A" }}>
                <video src="/product_image/ad vide0.mp4" autoPlay loop muted playsInline
                  className="w-full h-full object-cover" aria-label="BreakFit product showcase" />
                <div className="absolute top-3 left-3 md:top-5 md:left-5 glass-dark rounded-xl md:rounded-2xl px-3 py-2 md:px-4 md:py-2.5" style={{ animation: "float-badge 4s ease-in-out infinite" }}>
                  <span className="text-3xs md:text-2xs block" style={{ color: "rgba(255,255,255,0.5)" }}>High fiber</span>
                  <span className="font-display font-extrabold text-base md:text-lg" style={{ color: "#39FF14" }}>Muesli</span>
                </div>
                <div className="absolute bottom-4 right-3 md:bottom-6 md:right-5 glass-dark rounded-xl md:rounded-2xl px-3 py-2 md:px-4 md:py-2.5" style={{ animation: "float-badge 4s ease-in-out 1.5s infinite" }}>
                  <span className="text-3xs md:text-2xs block" style={{ color: "rgba(255,255,255,0.5)" }}>Protein (Beans)</span>
                  <span className="font-display font-extrabold text-base md:text-lg" style={{ color: "#39FF14" }}>12.66g</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ══ TICKER ══════════════════════════════════════════ */}
      <div style={{ background: "#39FF14" }} aria-hidden="true">
        <div className="ticker-track flex gap-14 w-max py-2.5">
          {[...TICKER, ...TICKER].map((item, i) => (
            <span key={i} className="text-xs font-bold tracking-wide whitespace-nowrap flex-shrink-0 text-black">
              · {item}
            </span>
          ))}
        </div>
      </div>

      {/* ══ FEATURES ════════════════════════════════════════ */}
      <section style={{ background: "#0A0A0A", borderBottom: "1px solid #1A1A1A" }} aria-label="Why BreakFit">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4" style={{ borderBottom: "none" }}>
            {FEATURES.map((f, i) => (
              <Reveal key={f.label} delay={i * 0.08}>
                <div className="flex flex-col items-center text-center px-4 py-8 gap-2" style={{ borderRight: i < 3 ? "1px solid #1A1A1A" : "none" }}>
                  <f.icon size={22} style={{ color: "#39FF14" }} className="mb-1" aria-hidden="true" />
                  <p className="font-semibold text-sm text-white">{f.label}</p>
                  <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>{f.sub}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══ PRODUCTS — 2 col all screens ════════════════════ */}
      <section className="section-py" style={{ background: "#000000" }} aria-label="Our products">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6">
          <Reveal className="text-center mb-12">
            <span className="eyebrow justify-center mb-3">What we make</span>
            <h2 className="font-display font-extrabold text-white text-balance"
              style={{ fontSize: "clamp(2rem,4.5vw,3.25rem)" }}>
              Two products.<br className="hidden sm:block" /> Both done properly.
            </h2>
          </Reveal>
          {/* Always 2 columns — mobile and desktop */}
          <StaggerGroup className="grid grid-cols-2 gap-4 md:gap-8 max-w-3xl mx-auto">
            {PRODUCTS.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* ══ STATS ═══════════════════════════════════════════ */}
      <section style={{ background: "#000000", borderTop: "1px solid #1A1A1A", borderBottom: "1px solid #1A1A1A" }} aria-label="Key numbers">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-16 md:py-24">
          <Reveal className="mb-14 text-center">
            <span className="eyebrow justify-center mb-4">By the numbers</span>
            <h2 className="font-display font-extrabold text-white text-balance"
              style={{ fontSize: "clamp(2rem,4vw,3rem)" }}>
              The numbers speak for themselves
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-3" style={{ borderTop: "1px solid #1A1A1A", borderBottom: "1px solid #1A1A1A" }}>
            {STATS.map((s, i) => (
              <div key={s.label} style={{ borderRight: i < 2 ? "1px solid #1A1A1A" : "none" }}>
                <AnimatedStat value={s.value} label={s.label} index={i} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ AD BANNER — Muesli ══════════════════════════════ */}
      <section className="section-py" style={{ background: "#0A0A0A" }} aria-label="Muesli spotlight">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <Reveal>
              <div className="relative rounded-4xl overflow-hidden" style={{ aspectRatio: "4/3", background: "#111111" }}>
                <Image src="/product_image/ad-museli.png" alt="BreakFit Breakfast Muesli" fill className="object-cover" sizes="(max-width:1024px) 100vw, 50vw" />
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <span className="eyebrow mb-4 block">Featured — Free honey sachet included</span>
              <h2 className="font-display font-extrabold text-white text-balance mb-5"
                style={{ fontSize: "clamp(1.75rem,3.5vw,2.75rem)" }}>
                Breakfast Muesli<br /><span style={{ color: "#39FF14" }}>High fiber blend.</span>
              </h2>
              <ul className="space-y-3 mb-7">
                {PRODUCTS[0].benefits.map((b) => (
                  <li key={b} className="flex items-center gap-3 text-sm" style={{ color: "rgba(255,255,255,0.65)" }}>
                    <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: "rgba(57,255,20,0.15)", border: "1px solid rgba(57,255,20,0.3)" }}>
                      <Check size={11} style={{ color: "#39FF14" }} aria-hidden="true" />
                    </div>{b}
                  </li>
                ))}
              </ul>
              <div className="flex items-baseline gap-3 mb-2">
                <span className="font-display font-extrabold text-4xl" style={{ color: "#39FF14" }}>₹70</span>
              </div>
              <p className="text-sm mb-5" style={{ color: "rgba(255,255,255,0.4)" }}>10 pcs pack ₹700 · Free delivery above ₹500</p>
              <Link href="/products/breakfast-muesli" className="btn-neon inline-flex">Order Muesli <ArrowRight size={15} /></Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ══ REVIEWS — between ad sections ══════════════════ */}
      <ReviewsSection />

      {/* ══ AD BANNER — Protein Beans ═══════════════════════ */}      <section className="section-py" style={{ background: "#000000" }} aria-label="Protein Beans spotlight">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <Reveal delay={0.1} className="order-2 lg:order-1">
              <span className="eyebrow mb-4 block">High Protein</span>
              <h2 className="font-display font-extrabold text-white text-balance mb-5"
                style={{ fontSize: "clamp(1.75rem,3.5vw,2.75rem)" }}>
                Protein Beans<br /><span style={{ color: "#39FF14" }}>12.66g per 30g pack.</span>
              </h2>
              <ul className="space-y-3 mb-7">
                {PRODUCTS[1].benefits.map((b) => (
                  <li key={b} className="flex items-center gap-3 text-sm" style={{ color: "rgba(255,255,255,0.65)" }}>
                    <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: "rgba(57,255,20,0.15)", border: "1px solid rgba(57,255,20,0.3)" }}>
                      <Check size={11} style={{ color: "#39FF14" }} aria-hidden="true" />
                    </div>{b}
                  </li>
                ))}
              </ul>
              <div className="flex items-baseline gap-3 mb-2">
                <span className="font-display font-extrabold text-4xl" style={{ color: "#39FF14" }}>₹50</span>
              </div>
              <p className="text-sm mb-5" style={{ color: "rgba(255,255,255,0.4)" }}>10 pcs pack ₹500 · Free delivery above ₹500</p>
              <Link href="/products/protein-beans" className="btn-neon inline-flex">Order Protein Beans <ArrowRight size={15} /></Link>
            </Reveal>
            <Reveal className="order-1 lg:order-2">
              <div className="relative rounded-4xl overflow-hidden" style={{ aspectRatio: "4/3", background: "#111111" }}>
                <Image src="/product_image/ad-protein-beans.png" alt="BreakFit Protein Beans — 12.66g protein" fill className="object-cover" sizes="(max-width:1024px) 100vw, 50vw" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ══ LAB REPORTS — QR SCANNERS ═══════════════════════ */}
      <section className="section-py" style={{ background: "#0A0A0A" }} aria-label="Lab test reports">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6">
          <Reveal className="text-center mb-12">
            <span className="eyebrow justify-center mb-3">Lab Tested</span>
            <h2 className="font-display font-extrabold text-white text-balance"
              style={{ fontSize: "clamp(1.75rem,3.5vw,2.75rem)" }}>
              Third-party quality verified
            </h2>
            <p className="mt-3 text-sm max-w-xl mx-auto" style={{ color: "rgba(255,255,255,0.4)" }}>
              Every product tested by Varni Analytical LLP — ISO/IEC 17025:2017, NABL Accredited.
              Scan the QR code to view full reports.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {LAB_REPORTS.map((r, i) => (
              <Reveal key={r.labId} delay={i * 0.1}>
                <div className="rounded-3xl overflow-hidden" style={{ background: "#111111", border: "1px solid #222222" }}>
                  {/* Header */}
                  <div className="px-6 py-5" style={{ borderBottom: "1px solid #222222" }}>
                    <div className="flex items-center justify-between gap-3 mb-3">
                      <div>
                        <p className="font-display font-bold text-white text-base">{r.product}</p>
                        <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>{r.sampleName}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-2xs font-mono" style={{ color: "#39FF14" }}>{r.labId}</p>
                        <p className="text-2xs font-mono" style={{ color: "rgba(255,255,255,0.3)" }}>{r.reportDate}</p>
                      </div>
                    </div>
                    <p className="text-2xs" style={{ color: "rgba(255,255,255,0.3)" }}>
                      ULR: {r.ulrNo} · Ref: {r.refNo}
                    </p>
                  </div>

                  {/* Key results */}
                  <div className="px-6 py-4 grid grid-cols-2 gap-3" style={{ borderBottom: "1px solid #222222" }}>
                    {r.highlights.map((h) => (
                      <div key={h.label} className="rounded-xl px-3 py-2.5" style={{ background: "#1A1A1A", border: "1px solid #2A2A2A" }}>
                        <p className="text-2xs font-medium mb-0.5" style={{ color: "rgba(255,255,255,0.4)" }}>{h.label}</p>
                        <p className="text-sm font-bold font-mono" style={{ color: "#39FF14" }}>{h.value}</p>
                      </div>
                    ))}
                  </div>

                  {/* Lab info + QR code */}
                  <div className="px-6 py-5 flex items-center justify-between gap-4">
                    <div className="flex-1">
                      <p className="text-xs font-semibold text-white">{r.labName}</p>
                      <p className="text-2xs mb-3" style={{ color: "rgba(255,255,255,0.35)" }}>
                        ISO/IEC 17025:2017 · NABL Accredited
                      </p>
                      <p className="text-xs" style={{ color: "rgba(255,255,255,0.5)" }}>
                        Scan to view full report
                      </p>
                    </div>
                    <a 
                      href={r.qrLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-shrink-0 group"
                      aria-label={`View ${r.product} lab report`}
                    >
                      <div className="p-3 rounded-2xl bg-white transition-transform group-hover:scale-105">
                        <div className="w-24 h-24 relative">
                          <Image
                            src={r.qrImage}
                            alt={`QR code for ${r.product} lab report`}
                            fill
                            className="object-contain"
                            sizes="96px"
                          />
                        </div>
                      </div>
                    </a>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══ BOTTOM CTA ═══════════════════════════════════════ */}
      <section style={{ background: "#000000", borderTop: "1px solid #1A1A1A" }} aria-label="Order CTA">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-16 md:py-20">
          <Reveal>
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="text-center md:text-left">
                <h2 className="font-display font-extrabold text-white text-balance mb-2"
                  style={{ fontSize: "clamp(1.5rem,3vw,2.25rem)" }}>
                  Ready to eat better?
                </h2>
                <p className="text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>
                  Protein Beans from ₹50. Muesli from ₹70. Ships pan-India.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
                <Link href="/products" className="btn-neon text-sm">
                  Shop All Products <ArrowRight size={15} />
                </Link>
                <a
                  href={`https://wa.me/918237619015?text=${encodeURIComponent("Hi BreakFit! I want to place an order")}`}
                  target="_blank" rel="noopener noreferrer"
                  className="btn-ghost text-sm"
                >
                  Order on WhatsApp
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

    </div>
  )
}
