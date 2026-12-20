"use client"

import Image from "next/image"
import Link from "next/link"
import { Check, Shield, ShoppingCart } from "lucide-react"
import { PRODUCTS } from "@/lib/products"
import { Reveal } from "@/components/motion/Reveal"
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup"
import { useCart } from "@/lib/cart-context"
import { toast } from "sonner"

const LAB_REFS = [
  { 
    product: "Breakfast Muesli", 
    labId: "VAL/2607/270003", 
    ulr: "TC1193926000029231", 
    reportUrl: "https://tracesam.varnianalyticallabs.in/RD?_=OTY2MDQ="
  },
  { 
    product: "Protein Beans", 
    labId: "VAL/2607/270004", 
    ulr: "TC1193926000029230", 
    reportUrl: "https://tracesam.varnianalyticallabs.in/RD?_=OTY2MDU="
  },
]

export default function ProductsPage() {
  const { addItem } = useCart()

  const handleAddToCart = (productIndex: number) => {
    const product = PRODUCTS[productIndex]
    addItem(product, 0, 1) // Add first variant (single pack) with quantity 1
    toast.success(`Added ${product.name} to cart!`)
  }

  return (
    <div id="main-content" style={{ background: "#000000" }} className="min-h-screen">

      {/* Page hero */}
      <section style={{ background: "#000000", borderBottom: "1px solid #1A1A1A" }}>
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-16 md:py-20 text-center">
          <Reveal>
            <span className="eyebrow justify-center mb-3">What we make</span>
            <h1 className="font-display font-extrabold text-white text-balance mb-4"
              style={{ fontSize: "clamp(2.25rem,5vw,3.5rem)" }}>
              Two products.<br className="sm:hidden" /> Both done properly.
            </h1>
            <p className="text-lg max-w-xl mx-auto" style={{ color: "rgba(255,255,255,0.45)" }}>
              Handcrafted, FSSAI certified, lab tested. No added sugar. No trans-fat. No shortcuts.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Products — always 2 columns, equal aspect */}
      <section className="py-14 md:py-20" style={{ background: "#000000" }}>
        <div className="max-w-[800px] mx-auto px-4 md:px-6">
          <StaggerGroup className="grid grid-cols-2 gap-5 md:gap-8">
            {PRODUCTS.map((product) => (
              <StaggerItem key={product.id}>
                <article className="group flex flex-col h-full rounded-3xl overflow-hidden transition-all duration-300 hover:-translate-y-1.5"
                  style={{ background: "#111111", border: "1px solid #222222" }}>

                  {/* Image — consistent 1:1 aspect, transparent background */}
                  <Link href={`/products/${product.slug}`} className="relative overflow-hidden block"
                    aria-label={`View ${product.name}`} style={{ aspectRatio: "1 / 1", background: "transparent" }}>
                    {/* Primary image */}
                    <Image
                      src={product.images[0]}
                      alt={product.name}
                      fill
                      sizes="(max-width:800px) 50vw, 400px"
                      className="object-contain p-4 md:p-8 transition-opacity duration-500 group-hover:opacity-0"
                    />
                    {/* Back image slides up on hover */}
                    {product.images[1] && (
                      <Image
                        src={product.images[1]}
                        alt={`${product.name} — back view`}
                        fill
                        sizes="(max-width:800px) 50vw, 400px"
                        className="object-contain p-4 md:p-8 absolute inset-0 translate-y-full opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100"
                      />
                    )}
                    {/* Badge */}
                    <div className="absolute top-2 left-2 md:top-3 md:left-3 px-2 md:px-3 py-0.5 rounded-full text-2xs font-bold tracking-wider z-10"
                      style={{ background: "#39FF14", color: "#000" }}>
                      {product.badge}
                    </div>
                    {/* Free gift tag */}
                    {product.freeGift && (
                      <div className="absolute bottom-2 left-2 right-2 py-1 px-2 rounded-full text-2xs font-semibold text-center z-10"
                        style={{ background: "rgba(57,255,20,0.12)", border: "1px solid rgba(57,255,20,0.3)", color: "#39FF14" }}>
                        🍯 {product.freeGift.label}
                      </div>
                    )}
                  </Link>

                  {/* Body */}
                  <div className="flex flex-col flex-1 p-3 md:p-5 gap-2 md:gap-3">
                    <div>
                      <Link href={`/products/${product.slug}`}>
                        <h2 className="font-display font-bold text-sm md:text-xl text-white leading-tight mb-0.5 hover:text-neon transition-colors line-clamp-2">
                          {product.name}
                        </h2>
                      </Link>
                      <p className="text-xs md:text-sm line-clamp-1" style={{ color: "rgba(255,255,255,0.4)" }}>
                        {product.tagline}
                      </p>
                    </div>

                    <ul className="hidden md:block space-y-1.5">
                      {product.benefits.slice(0, 3).map((b) => (
                        <li key={b} className="flex items-center gap-2 text-xs" style={{ color: "rgba(255,255,255,0.55)" }}>
                          <Check size={10} style={{ color: "#39FF14" }} className="flex-shrink-0" aria-hidden="true" />{b}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto pt-2 md:pt-3" style={{ borderTop: "1px solid #222222" }}>
                      <div className="flex items-baseline gap-1.5 mb-1">
                        <span className="font-display font-extrabold text-lg md:text-2xl" style={{ color: "#39FF14" }}>₹{product.price}</span>
                        <span className="text-xs md:text-sm line-through" style={{ color: "rgba(255,255,255,0.3)" }}>₹{product.originalPrice}</span>
                      </div>
                      {product.bundlePrice && (
                        <p className="text-2xs mb-2 hidden md:block" style={{ color: "rgba(255,255,255,0.35)" }}>
                          {product.bundleQty}-pack: <strong style={{ color: "#39FF14" }}>₹{product.bundlePrice}</strong>
                        </p>
                      )}
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleAddToCart(PRODUCTS.indexOf(product))}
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
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Lab certificates — QR Scanner */}
      <section className="py-12" style={{ background: "#0A0A0A", borderTop: "1px solid #1A1A1A" }}>
        <div className="max-w-[800px] mx-auto px-4 md:px-6">
          <Reveal className="mb-8 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4"
              style={{ background: "rgba(57,255,20,0.08)", border: "1px solid rgba(57,255,20,0.2)" }}>
              <Shield size={14} style={{ color: "#39FF14" }} aria-hidden="true" />
              <span className="text-xs font-bold" style={{ color: "#39FF14" }}>Lab Tested · Varni Analytical LLP · NABL Accredited</span>
            </div>
            <h2 className="font-display font-bold text-white" style={{ fontSize: "clamp(1.25rem,3vw,1.75rem)" }}>
              Third-party quality verified
            </h2>
            <p className="text-xs mt-2" style={{ color: "rgba(255,255,255,0.4)" }}>
              Scan QR codes to view complete lab reports
            </p>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {LAB_REFS.map((r) => (
              <div key={r.labId} className="flex flex-col items-center gap-4 p-5 rounded-2xl"
                style={{ background: "#111111", border: "1px solid #222222" }}>
                {/* QR Code - clickable */}
                <a
                  href={r.reportUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group"
                  aria-label={`View ${r.product} lab report`}
                >
                  <div className="p-3 rounded-xl bg-white transition-transform group-hover:scale-105">
                    <div className="w-28 h-28 relative">
                      <Image
                        src={r.product === "Breakfast Muesli" ? "/qr-muesli-report.png" : "/qr-beans-report.png"}
                        alt={`QR code for ${r.product} lab report`}
                        fill
                        className="object-contain"
                        sizes="112px"
                      />
                    </div>
                  </div>
                </a>
                {/* Details */}
                <div className="text-center">
                  <p className="text-sm font-semibold text-white mb-1">{r.product}</p>
                  <p className="text-2xs font-mono mb-0.5" style={{ color: "#39FF14" }}>{r.labId}</p>
                  <p className="text-2xs font-mono" style={{ color: "rgba(255,255,255,0.3)" }}>ULR: {r.ulr}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="text-center mt-5 text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>
            FSSAI Lic. No. 21526001001336 · All products made in India
          </p>
        </div>
      </section>

    </div>
  )
}
