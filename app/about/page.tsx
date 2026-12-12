import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Check, Shield, Leaf, Zap, Heart } from "lucide-react"
import { Reveal } from "@/components/motion/Reveal"
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup"

export const metadata: Metadata = {
  title: "About BreakFit",
  description:
    "BreakFit — FSSAI certified healthy snacks. Protein Beans 12.66g protein, Muesli no added sugar. R & B Foods, Mumbai. Real food, no shortcuts.",
}

const VALUES = [
  {
    icon: Shield,
    title: "FSSAI Certified",
    desc: "Licensed food manufacturer. Lic. No. 21526001001336. Every batch made to India's food safety standards.",
  },
  {
    icon: Leaf,
    title: "Zero shortcuts",
    desc: "No added sugar in Muesli. No trans-fat in Protein Beans. Honey never heated above 40°C.",
  },
  {
    icon: Zap,
    title: "Real nutrition",
    desc: "12.66g protein per 30g Beans pack. 8g dietary fibre in Muesli. Numbers you can verify on the label.",
  },
  {
    icon: Heart,
    title: "Made in India",
    desc: "R & B Foods, Mumbai. Ships pan-India in 3–7 business days.",
  },
]

const PRODUCTS_OVERVIEW = [
  {
    name: "Breakfast Muesli",
    slug: "breakfast-muesli",
    price: "₹70",
    bundle: "6-pack ₹400",
    image: "/product_image/museli/museli-front.png",
    adImage: "/product_image/ad-museli.png",
    stat: "0g",
    statLabel: "Added sugar",
    facts: ["Whole rolled oats", "Almonds, walnuts & seeds", "Naturally dried fruits"],
  },
  {
    name: "Protein Beans",
    slug: "protein-beans",
    price: "₹50",
    bundle: "6-pack ₹280",
    image: "/product_image/protein-beans/proetin-beans-front.png",
    adImage: "/product_image/ad-protein-beans.png",
    stat: "12.66g",
    statLabel: "Protein per 30g",
    facts: ["Black, cream & green beans", "Zero trans-fat", "High dietary fibre"],
  },
]

export default function AboutPage() {
  return (
    <div id="main-content" style={{ background: "#0A0A0A" }} className="min-h-screen">

      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="relative overflow-hidden" style={{ background: "#000000" }}>
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(57,255,20,0.05) 0%, transparent 60%)" }}
          aria-hidden="true"
        />
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-24 md:py-32 relative z-10 text-center">
          <Reveal>
            <span className="eyebrow justify-center mb-5">Our story</span>
            <h1
              className="font-display font-extrabold text-white text-balance mx-auto mb-6"
              style={{ fontSize: "clamp(2.5rem,7vw,5.5rem)", letterSpacing: "-0.04em", maxWidth: "900px" }}
            >
              Real food.<br />
              <span style={{
                background: "linear-gradient(90deg, #39FF14 0%, #7FFF00 60%, #39FF14 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}>
                No shortcuts.
              </span>
            </h1>
            <p className="text-lg md:text-xl max-w-2xl mx-auto leading-relaxed" style={{ color: "rgba(255,255,255,0.5)" }}>
              We started BreakFit because we couldn&apos;t find a healthy snack we actually trusted.
              So we made our own — FSSAI certified, handcrafted in Jodhpur.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── Story ────────────────────────────────────────── */}
      <section className="py-16 md:py-24" style={{ background: "#0A0A0A" }}>
        <div className="max-w-[1200px] mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <Reveal>
              <div className="relative rounded-4xl overflow-hidden aspect-[4/3]" style={{ background: "#111111" }}>
                <Image
                  src="/product_image/ad-museli.png"
                  alt="BreakFit Muesli — handcrafted in Jodhpur"
                  fill className="object-cover"
                  sizes="(max-width:1024px) 100vw, 50vw"
                />
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <span className="eyebrow mb-5 block">How we started</span>
              <h2 className="font-display font-extrabold text-white text-balance mb-5"
                style={{ fontSize: "clamp(1.75rem,3.5vw,2.5rem)" }}>
                We couldn&apos;t find a muesli worth eating. So we made one.
              </h2>
              <div className="space-y-4" style={{ color: "rgba(255,255,255,0.55)" }}>
                <p className="text-sm md:text-base leading-relaxed">
                  Most &ldquo;healthy&rdquo; snacks are full of hidden sugar, artificial flavours, and
                  ingredients nobody can pronounce. We decided to do something about it.
                </p>
                <p className="text-sm md:text-base leading-relaxed">
                  Every BreakFit product starts with one rule: if you can&apos;t read the label,
                  we don&apos;t use the ingredient. No added sugar in Muesli. No trans-fat in Protein Beans.
                  Honey that&apos;s never heated.
                </p>
                <p className="text-sm md:text-base leading-relaxed">
                  We&apos;re based in Jodhpur, Rajasthan. FSSAI licensed (Lic. No. 21526001001336).
                  Ships pan-India directly from us — no middlemen, no old stock.
                </p>
              </div>

              {/* Quick facts */}
              <div className="grid grid-cols-3 gap-3 mt-8 pt-8" style={{ borderTop: "1px solid #222222" }}>
                {[
                  { v: "0g",    l: "Added sugar" },
                  { v: "12.66g",l: "Protein/pack"  },
                  { v: "FSSAI", l: "Lic. certified" },
                ].map((f) => (
                  <div key={f.l} className="text-center px-2 py-3 rounded-2xl" style={{ background: "#111111", border: "1px solid #222222" }}>
                    <span className="font-display font-extrabold block mb-0.5" style={{ fontSize: "clamp(1rem,2vw,1.5rem)", color: "#39FF14" }}>{f.v}</span>
                    <span className="text-2xs font-medium" style={{ color: "rgba(255,255,255,0.4)" }}>{f.l}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Values ───────────────────────────────────────── */}
      <section className="py-16 md:py-24" style={{ background: "#000000" }}>
        <div className="max-w-[1200px] mx-auto px-4 md:px-6">
          <Reveal className="text-center mb-14">
            <span className="eyebrow justify-center mb-3">What drives us</span>
            <h2 className="font-display font-extrabold text-white text-balance"
              style={{ fontSize: "clamp(1.75rem,3.5vw,2.75rem)" }}>
              Four things we never compromise on
            </h2>
          </Reveal>
          <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {VALUES.map((v) => (
              <StaggerItem key={v.title}>
                <div className="flex flex-col h-full p-6 rounded-3xl transition-colors duration-200"
                  style={{ background: "#111111", border: "1px solid #222222" }}>
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-5 flex-shrink-0"
                    style={{ background: "rgba(57,255,20,0.1)", border: "1px solid rgba(57,255,20,0.2)" }}>
                    <v.icon size={18} style={{ color: "#39FF14" }} aria-hidden="true" />
                  </div>
                  <h3 className="font-display font-bold text-white text-base mb-2">{v.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.45)" }}>{v.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* ── Products ─────────────────────────────────────── */}
      <section className="py-16 md:py-24" style={{ background: "#0A0A0A" }}>
        <div className="max-w-[1200px] mx-auto px-4 md:px-6">
          <Reveal className="text-center mb-14">
            <span className="eyebrow justify-center mb-3">What we make</span>
            <h2 className="font-display font-extrabold text-white text-balance"
              style={{ fontSize: "clamp(1.75rem,3.5vw,2.75rem)" }}>
              Three products. All done properly.
            </h2>
          </Reveal>
          <div className="space-y-6">
            {PRODUCTS_OVERVIEW.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.1}>
                <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr_auto] gap-6 items-center p-6 md:p-8 rounded-3xl transition-colors duration-200"
                  style={{ background: "#111111", border: "1px solid #222222" }}>

                  {/* Image */}
                  <div className="flex items-center gap-5">
                    <div className="relative w-20 h-20 md:w-28 md:h-28 rounded-2xl overflow-hidden flex-shrink-0" style={{ background: "#1A1A1A" }}>
                      <Image src={p.image} alt={p.name} fill className="object-contain p-2" sizes="112px" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-white text-lg md:text-xl mb-1">{p.name}</h3>
                      <div className="flex items-baseline gap-2">
                        <span className="font-display font-extrabold" style={{ fontSize: "1.5rem", color: "#39FF14" }}>{p.price}</span>
                        {p.bundle && <span className="text-xs" style={{ color: "rgba(255,255,255,0.35)" }}>{p.bundle}</span>}
                      </div>
                    </div>
                  </div>

                  {/* Facts */}
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <span className="font-display font-extrabold" style={{ fontSize: "1.5rem", color: "#39FF14" }}>{p.stat}</span>
                      <span className="text-xs font-medium" style={{ color: "rgba(255,255,255,0.4)" }}>{p.statLabel}</span>
                    </div>
                    <ul className="space-y-1.5">
                      {p.facts.map((f) => (
                        <li key={f} className="flex items-center gap-2 text-xs" style={{ color: "rgba(255,255,255,0.5)" }}>
                          <Check size={10} style={{ color: "#39FF14" }} className="flex-shrink-0" aria-hidden="true" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA */}
                  <div className="flex flex-col gap-2">
                    <Link href={`/products/${p.slug}`}
                      className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-full font-bold text-sm transition-all whitespace-nowrap"
                      style={{ background: "#39FF14", color: "#000" }}>
                      Order Now <ArrowRight size={14} />
                    </Link>
                    <a
                      href={`https://wa.me/918237619015?text=${encodeURIComponent(`Hi BreakFit! I want to order ${p.name}`)}`}
                      target="_blank" rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-full font-semibold text-sm transition-all whitespace-nowrap"
                      style={{ background: "transparent", color: "rgba(255,255,255,0.6)", border: "1px solid rgba(255,255,255,0.12)" }}>
                      WhatsApp
                    </a>
                  </div>

                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Lab Report QR Scanner ─────────────────── */}
      <section className="py-16 md:py-24" style={{ background: "#000000" }}>
        <div className="max-w-[1200px] mx-auto px-4 md:px-6">
          <Reveal className="text-center mb-14">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4"
              style={{ background: "rgba(57,255,20,0.08)", border: "1px solid rgba(57,255,20,0.2)" }}>
              <Shield size={14} style={{ color: "#39FF14" }} aria-hidden="true" />
              <span className="text-xs font-bold" style={{ color: "#39FF14" }}>
                Lab Tested · NABL Accredited · Third-party Verified
              </span>
            </div>
            <h2 className="font-display font-extrabold text-white text-balance"
              style={{ fontSize: "clamp(1.75rem,3.5vw,2.5rem)" }}>
              Quality Reports
            </h2>
            <p className="mt-3 text-sm max-w-xl mx-auto" style={{ color: "rgba(255,255,255,0.4)" }}>
              Scan the QR codes to view complete lab analysis reports from Varni Analytical LLP (NABL Accredited). 
              FSSAI Lic. No. 21526001001336.
            </p>
          </Reveal>

          <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                product: "Breakfast Muesli",
                labId: "VAL/2607/270003",
                ulrNo: "TC1193926000029231",
                qrImage: "/qr-muesli-report.png",
                reportUrl: "https://tracesam.varnianalyticallabs.in/RD?_=OTY2MDQ=",
              },
              {
                product: "Protein Beans",
                labId: "VAL/2607/270004",
                ulrNo: "TC1193926000029230",
                qrImage: "/qr-beans-report.png",
                reportUrl: "https://tracesam.varnianalyticallabs.in/RD?_=OTY2MDU=",
              },
            ].map((r) => (
              <StaggerItem key={r.labId}>
                <div className="rounded-3xl overflow-hidden p-6 md:p-8 h-full" 
                  style={{ background: "#0A0A0A", border: "1px solid #1A1A1A" }}>
                  <div className="flex flex-col sm:flex-row items-center gap-6">
                    {/* QR Code - clickable */}
                    <a
                      href={r.reportUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-shrink-0 group"
                      aria-label={`View ${r.product} lab report`}
                    >
                      <div className="p-4 rounded-2xl bg-white transition-transform group-hover:scale-105">
                        <div className="w-32 h-32 md:w-36 md:h-36 relative">
                          <Image
                            src={r.qrImage}
                            alt={`QR code for ${r.product} lab report`}
                            fill
                            className="object-contain"
                            sizes="144px"
                          />
                        </div>
                      </div>
                    </a>

                    {/* Report Details */}
                    <div className="flex-1 text-center sm:text-left">
                      <h3 className="font-display font-bold text-white text-lg mb-3">
                        {r.product}
                      </h3>
                      <div className="space-y-2 mb-4">
                        <div>
                          <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>Lab ID</p>
                          <p className="font-mono text-sm font-semibold" style={{ color: "#39FF14" }}>
                            {r.labId}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>ULR Number</p>
                          <p className="font-mono text-sm font-semibold" style={{ color: "rgba(255,255,255,0.7)" }}>
                            {r.ulrNo}
                          </p>
                        </div>
                      </div>
                      <p className="text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.5)" }}>
                        Scan with your phone camera to view the complete quality analysis report.
                      </p>
                    </div>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
          
          <p className="text-center mt-8 text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>
            All tests conducted by Varni Analytical LLP (ISO/IEC 17025:2017, NABL Accredited)
          </p>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────── */}
      <section className="py-16 md:py-20" style={{ background: "#0A0A0A", borderTop: "1px solid #1A1A1A" }}>
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 text-center">
          <Reveal>
            <h2 className="font-display font-extrabold text-white text-balance mb-4"
              style={{ fontSize: "clamp(1.75rem,4vw,3rem)" }}>
              Ready to try it?
            </h2>
            <p className="text-sm mb-8 max-w-lg mx-auto" style={{ color: "rgba(255,255,255,0.4)" }}>
              Protein Beans from ₹50. Muesli from ₹70. Free delivery on orders above ₹500.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link href="/products"
                className="inline-flex items-center gap-2 h-13 px-8 py-3.5 rounded-full font-bold text-sm transition-all"
                style={{ background: "#39FF14", color: "#000" }}>
                Shop All Products <ArrowRight size={15} />
              </Link>
              <a
                href={`https://wa.me/918237619015?text=${encodeURIComponent("Hi BreakFit! I want to order")}`}
                target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 h-13 px-8 py-3.5 rounded-full font-semibold text-sm transition-all"
                style={{ background: "transparent", color: "rgba(255,255,255,0.7)", border: "1px solid rgba(255,255,255,0.15)" }}>
                Order on WhatsApp
              </a>
            </div>
          </Reveal>
        </div>
      </section>

    </div>
  )
}
