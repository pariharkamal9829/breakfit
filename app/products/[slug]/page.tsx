"use client"

import { useParams } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { useState } from "react"
import { motion } from "framer-motion"
import { Check, ChevronRight, MessageCircle, Minus, Plus, Shield, FileText, ShoppingCart } from "lucide-react"
import { getProductBySlug } from "@/lib/products"
import { Reveal } from "@/components/motion/Reveal"
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup"
import { ProductGallery } from "@/components/ProductGallery"
import { useCart } from "@/lib/cart-context"
import { toast } from "sonner"
import { ReviewsSection } from "@/components/Reviews"

const EASE = [0.16, 1, 0.3, 1] as const

export default function ProductPage() {
  const { slug }   = useParams<{ slug: string }>()
  const product    = getProductBySlug(slug)
  const [variantIdx, setVariantIdx] = useState(0)
  const [qty, setQty]               = useState(1)
  const [imgLoaded, setImgLoaded]   = useState(false)
  const { addItem } = useCart()

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: "#000000" }}>
        <div className="text-center px-4">
          <h1 className="font-display font-bold text-3xl mb-4 text-white">Product not found</h1>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 h-12 px-6 rounded-full font-bold transition-colors"
            style={{ background: "#39FF14", color: "#000" }}
          >
            Back to products
          </Link>
        </div>
      </div>
    )
  }

  const variant      = product.variants[variantIdx]
  const totalPrice   = variant.price * (variant.qty === 1 ? qty : 1)
  const isBundle     = variant.qty > 1
  const waMsg        = encodeURIComponent(
    `Hi BreakFit! I want to order ${product.name} (${variant.label}) — ₹${variant.price}`
  )

  const handleAddToCart = () => {
    addItem(product, variantIdx, variant.qty === 1 ? qty : 1)
    toast.success(`Added to cart: ${product.name} (${variant.label})`)
  }

  return (
    <div id="main-content" className="min-h-screen" style={{ background: "#000000" }}>

      {/* Breadcrumb */}
      <div style={{ background: "#0A0A0A", borderBottom: "1px solid #1A1A1A" }}>
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-3 flex items-center gap-2 text-xs flex-wrap" style={{ color: "rgba(255,255,255,0.4)" }}>
          <Link href="/" className="transition-colors" style={{ color: "rgba(255,255,255,0.4)" }} onMouseEnter={(e) => e.currentTarget.style.color = "#39FF14"} onMouseLeave={(e) => e.currentTarget.style.color = "rgba(255,255,255,0.4)"}>Home</Link>
          <ChevronRight size={12} aria-hidden="true" />
          <Link href="/products" className="transition-colors" style={{ color: "rgba(255,255,255,0.4)" }} onMouseEnter={(e) => e.currentTarget.style.color = "#39FF14"} onMouseLeave={(e) => e.currentTarget.style.color = "rgba(255,255,255,0.4)"}>Products</Link>
          <ChevronRight size={12} aria-hidden="true" />
          <span style={{ color: "rgba(255,255,255,0.7)" }} className="font-medium">{product.name}</span>
        </div>
      </div>

      {/* Product section */}
      <section className="py-10 md:py-16" style={{ background: "#000000" }}>
        <div className="max-w-[1200px] mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">

            {/* Gallery */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: EASE }}
            >
              <ProductGallery images={product.images} productName={product.name} />
            </motion.div>

            {/* Product info */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
              className="flex flex-col"
            >
              {/* Badge row */}
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span className="px-3 py-1 rounded-full text-2xs font-bold tracking-wider" style={{ background: "#39FF14", color: "#000" }}>
                  {product.badge}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-2xs font-bold tracking-wider" 
                  style={{ background: "rgba(57,255,20,0.1)", border: "1px solid rgba(57,255,20,0.2)", color: "#39FF14" }}
                  aria-label={`FSSAI Licence ${product.fssaiNo}`}>
                  <Shield size={10} aria-hidden="true" />
                  FSSAI {product.fssaiNo}
                </span>
              </div>

              {/* Name + tagline */}
              <Reveal>
                <h1 className="font-display font-extrabold text-balance leading-tight mb-2 text-white"
                  style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
                  {product.name}
                </h1>
                <p className="text-lg mb-5" style={{ color: "rgba(255,255,255,0.5)" }}>{product.tagline}</p>
              </Reveal>

              {/* Price */}
              <Reveal delay={0.05}>
                <div className="flex items-baseline gap-3 mb-6 pb-6 flex-wrap" style={{ borderBottom: "1px solid #222222" }}>
                  <span className="font-display font-extrabold" style={{ fontSize: "2.25rem", color: "#39FF14" }}>
                    ₹{variant.price}
                  </span>
                  <span className="text-sm ml-auto" style={{ color: "rgba(255,255,255,0.4)" }}>
                    / {isBundle ? `${variant.qty} packs` : `${product.weight}${product.weightUnit}`}
                  </span>
                </div>
              </Reveal>

              {/* Variant selector */}
              <Reveal delay={0.1}>
                <div className="mb-6">
                  <p className="text-xs font-bold tracking-widest uppercase mb-3" style={{ color: "rgba(255,255,255,0.4)" }}>
                    Choose your pack
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {product.variants.map((v, i) => (
                      <button
                        key={v.sku}
                        onClick={() => { setVariantIdx(i); setQty(1) }}
                        className={`flex flex-col items-center px-5 py-3 rounded-2xl border-2 text-sm font-semibold transition-all min-h-[52px] min-w-[100px] ${
                          i === variantIdx
                            ? ""
                            : ""
                        }`}
                        style={i === variantIdx 
                          ? { borderColor: "#39FF14", background: "rgba(57,255,20,0.1)", color: "#39FF14" }
                          : { borderColor: "#222222", background: "transparent", color: "rgba(255,255,255,0.6)" }
                        }
                      >
                        <span>{v.label}</span>
                        <span className="font-extrabold font-display text-base" style={{ color: i === variantIdx ? "#39FF14" : "#fff" }}>
                          ₹{v.price}
                        </span>
                        {v.savings && (
                          <span className="text-2xs font-bold" style={{ color: "#39FF14" }}>{v.savings}</span>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              </Reveal>

              {/* Qty selector — only for single pack */}
              {!isBundle && (
                <Reveal delay={0.15}>
                  <div className="flex items-center gap-4 mb-6">
                    <span className="text-xs font-bold tracking-widest uppercase" style={{ color: "rgba(255,255,255,0.4)" }}>Qty</span>
                    <div className="flex items-center gap-1 rounded-full p-1" style={{ background: "#111111", border: "1px solid #222222" }}>
                      <button
                        onClick={() => setQty(Math.max(1, qty - 1))}
                        disabled={qty <= 1}
                        className="w-11 h-11 rounded-full flex items-center justify-center transition-colors disabled:opacity-30"
                        style={{ color: "#fff" }}
                        onMouseEnter={(e) => !e.currentTarget.disabled && (e.currentTarget.style.background = "#1A1A1A")}
                        onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
                        aria-label="Decrease quantity"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="w-10 text-center font-bold text-white">{qty}</span>
                      <button
                        onClick={() => setQty(Math.min(20, qty + 1))}
                        className="w-11 h-11 rounded-full flex items-center justify-center transition-colors"
                        style={{ color: "#fff" }}
                        onMouseEnter={(e) => e.currentTarget.style.background = "#1A1A1A"}
                        onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
                        aria-label="Increase quantity"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    {qty > 1 && (
                      <span className="text-sm" style={{ color: "rgba(255,255,255,0.5)" }}>
                        Total: <strong style={{ color: "#39FF14" }}>₹{totalPrice}</strong>
                      </span>
                    )}
                  </div>
                </Reveal>
              )}

              {/* CTA buttons */}
              <Reveal delay={0.18}>
                <div className="flex flex-col gap-3 mb-6">
                  {/* Add to Cart Button */}
                  <button
                    onClick={handleAddToCart}
                    className="flex items-center justify-center gap-3 w-full h-14 rounded-2xl font-bold text-base transition-colors hover:brightness-110"
                    style={{ background: "#39FF14", color: "#000" }}
                  >
                    <ShoppingCart size={20} aria-hidden="true" />
                    Add to Cart — ₹{totalPrice}
                  </button>

                  {/* WhatsApp Button */}
                  <a
                    href={`https://wa.me/918237619015?text=${waMsg}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-3 w-full h-14 rounded-2xl font-bold text-base transition-colors"
                    style={{ background: "rgba(37,211,102,0.15)", color: "#25D366", border: "1px solid rgba(37,211,102,0.3)" }}
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                    </svg>
                    Quick Order on WhatsApp
                  </a>

                  <p className="text-center text-xs flex items-center justify-center gap-1.5" style={{ color: "rgba(255,255,255,0.4)" }}>
                    <Shield size={11} aria-hidden="true" />
                    FSSAI Certified · Made in India · Ships in 1–2 days
                  </p>
                </div>
              </Reveal>

              {/* Benefits */}
              <Reveal delay={0.2}>
                <div className="rounded-2xl p-5 mb-6" style={{ background: "rgba(57,255,20,0.05)", border: "1px solid rgba(57,255,20,0.15)" }}>
                  <p className="text-xs font-bold tracking-widest uppercase mb-3" style={{ color: "rgba(255,255,255,0.4)" }}>
                    What&apos;s inside
                  </p>
                  <ul className="space-y-2.5">
                    {product.benefits.map((b) => (
                      <li key={b} className="flex items-start gap-3">
                        <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5" style={{ background: "#39FF14" }}>
                          <Check size={11} style={{ color: "#000" }} aria-hidden="true" />
                        </div>
                        <span className="text-sm text-white">{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              {/* Trust badges */}
              <Reveal delay={0.25}>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { icon: Shield,         label: "FSSAI Certified" },
                    { icon: Check,          label: "100% Natural"    },
                    { icon: MessageCircle,  label: "WhatsApp Support" },
                  ].map((b) => (
                    <div key={b.label} className="flex flex-col items-center text-center gap-1.5 p-3 rounded-xl" style={{ background: "#111111", border: "1px solid #222222" }}>
                      <b.icon size={18} style={{ color: "#39FF14" }} aria-hidden="true" />
                      <p className="text-2xs font-semibold text-white">{b.label}</p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Description + Nutrition tabs */}
      <section className="py-12" style={{ background: "#0A0A0A", borderTop: "1px solid #1A1A1A" }}>
        <div className="max-w-[1200px] mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

            {/* Description */}
            <Reveal>
              <h2 className="font-display font-bold text-2xl mb-4 text-white">About this product</h2>
              <p className="leading-relaxed mb-4" style={{ color: "rgba(255,255,255,0.6)" }}>{product.longDescription}</p>
              <p className="text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>
                FSSAI Licence No. {product.fssaiNo} · Origin: {product.origin}
              </p>
            </Reveal>

            {/* Nutrition */}
            <Reveal delay={0.1}>
              <h2 className="font-display font-bold text-2xl mb-4 text-white">Nutrition Facts</h2>
              <table className="w-full text-sm border-collapse" aria-label={`Nutrition facts for ${product.name}`}>
                <thead>
                  <tr style={{ background: "#111111" }}>
                    <th className="text-left py-2.5 px-4 font-semibold text-xs uppercase tracking-wider" 
                      style={{ color: "rgba(255,255,255,0.5)", borderBottom: "1px solid #222222" }}>
                      Nutrient
                    </th>
                    <th className="text-right py-2.5 px-4 font-semibold text-xs uppercase tracking-wider" 
                      style={{ color: "rgba(255,255,255,0.5)", borderBottom: "1px solid #222222" }}>
                      Per 100g
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {product.nutritionFacts.map((row, i) => (
                    <tr key={row.nutrient} style={{ background: i % 2 === 0 ? "#000000" : "rgba(17,17,17,0.5)" }}>
                      <td className="py-2.5 px-4" style={{ color: "rgba(255,255,255,0.7)" }}>{row.nutrient}</td>
                      <td className="py-2.5 px-4 text-right font-semibold text-white">{row.per100g}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Lab Report QR Scanner */}
      <section className="py-12 md:py-16" style={{ background: "#000000", borderTop: "1px solid #1A1A1A" }}>
        <div className="max-w-[800px] mx-auto px-4 md:px-6">
          <Reveal className="text-center mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4"
              style={{ background: "rgba(57,255,20,0.08)", border: "1px solid rgba(57,255,20,0.2)" }}>
              <Shield size={14} style={{ color: "#39FF14" }} aria-hidden="true" />
              <span className="text-xs font-bold" style={{ color: "#39FF14" }}>
                Lab Tested · NABL Accredited · Third-party Verified
              </span>
            </div>
            <h2 className="font-display font-bold text-white mb-3" style={{ fontSize: "clamp(1.5rem,3vw,2rem)" }}>
              Quality Report
            </h2>
            <p className="text-sm max-w-lg mx-auto" style={{ color: "rgba(255,255,255,0.45)" }}>
              Scan the QR code with your phone camera to view the complete lab analysis report (PDF format)
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-3xl p-6 md:p-8" style={{ background: "#0A0A0A", border: "1px solid #1A1A1A" }}>
              <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8">
                {/* QR Code - clickable */}
                <a 
                  href={product.slug === 'breakfast-muesli' 
                    ? 'https://tracesam.varnianalyticallabs.in/RD?_=OTY2MDQ=' 
                    : 'https://tracesam.varnianalyticallabs.in/RD?_=OTY2MDU='}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-shrink-0 group"
                  aria-label={`View ${product.name} lab report`}
                >
                  <div className="p-4 rounded-2xl bg-white transition-transform group-hover:scale-105">
                    <div className="w-32 h-32 md:w-40 md:h-40 relative">
                      <Image
                        src={product.slug === 'breakfast-muesli' 
                          ? '/qr-muesli-report.png' 
                          : '/qr-beans-report.png'}
                        alt={`QR code for ${product.name} lab report`}
                        fill
                        className="object-contain"
                        sizes="160px"
                      />
                    </div>
                  </div>
                </a>

                {/* Report Details */}
                <div className="flex-1 text-center md:text-left">
                  <h3 className="font-display font-bold text-white text-lg md:text-xl mb-3">
                    {product.name}
                  </h3>
                  <div className="space-y-2 mb-4">
                    <div>
                      <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>Lab ID</p>
                      <p className="font-mono text-sm font-semibold" style={{ color: "#39FF14" }}>
                        {product.slug === 'breakfast-muesli' ? 'VAL/2607/270003' : 'VAL/2607/270004'}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>ULR Number</p>
                      <p className="font-mono text-sm font-semibold" style={{ color: "rgba(255,255,255,0.7)" }}>
                        {product.slug === 'breakfast-muesli' ? 'TC1193926000029231' : 'TC1193926000029230'}
                      </p>
                    </div>
                  </div>
                  <p className="text-xs leading-relaxed mb-4" style={{ color: "rgba(255,255,255,0.5)" }}>
                    Scan with your phone camera or click the QR code to view the complete lab report from Varni Analytical LLP. 
                    All tests conducted by NABL-accredited laboratory.
                  </p>
                  <a 
                    href={product.slug === 'breakfast-muesli' 
                      ? 'https://tracesam.varnianalyticallabs.in/RD?_=OTY2MDQ=' 
                      : 'https://tracesam.varnianalyticallabs.in/RD?_=OTY2MDU='}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 h-10 px-5 rounded-full text-xs font-bold transition-colors min-h-[44px]"
                    style={{ background: "#39FF14", color: "#000" }}
                  >
                    <FileText size={13} aria-hidden="true" /> View Lab Report
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          <p className="text-center mt-6 text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>
            FSSAI Lic. No. 21526001001336 · All products made in India
          </p>
        </div>
      </section>

      {/* ══ PRODUCT REVIEWS ══════════════════════════════════ */}
      <ReviewsSection productSlug={product.slug} />

    </div>
  )
}
