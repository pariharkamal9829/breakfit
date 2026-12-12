import Link from "next/link"
import Image from "next/image"

const PRODUCTS_LIST = [
  { href: "/products/breakfast-muesli", label: "Breakfast Muesli",     price: "₹70"  },
  { href: "/products/protein-beans",    label: "Protein Beans",         price: "₹50"  },
  { href: "/products/raw-honey",        label: "Honey with Dry Fruits", price: "₹499" },
]
const QUICK = [
  { href: "/",           label: "Home"        },
  { href: "/products",   label: "Shop All"    },
  { href: "/about",      label: "About Us"    },
  { href: "/track-order",label: "Track Order" },
]
const POLICIES = [
  { href: "/privacy",   label: "Privacy Policy"  },
  { href: "/shipping",  label: "Shipping Policy" },
  { href: "/returns",   label: "Return & Refund" },
  { href: "/terms",     label: "Terms"           },
]

const WA_PATH = "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"

export default function Footer() {
  return (
    <footer style={{ background: "#000000", color: "rgba(255,255,255,0.45)" }} className="font-sans">

      {/* WhatsApp order banner — neon green */}
      <div style={{ background: "#39FF14" }}>
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-sm font-bold text-black text-center sm:text-left">
            Order on WhatsApp — pan-India delivery, instant confirmation
          </p>
          <a
            href={`https://wa.me/918237619015?text=${encodeURIComponent("Hi BreakFit! I want to place an order")}`}
            target="_blank" rel="noopener noreferrer"
            className="flex-shrink-0 inline-flex items-center gap-2 bg-black text-white font-bold text-sm px-5 h-11 rounded-full hover:bg-black/80 transition-colors min-h-[44px]"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d={WA_PATH} /></svg>
            +91 82376 19015
          </a>
        </div>
      </div>

      {/* Main grid */}
      <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-12 md:py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">

          {/* Brand column */}
          <div className="sm:col-span-2 lg:col-span-1">
            {/* Logo - proper height to show full grams text */}
            <Link href="/" className="inline-block mb-5 min-h-[44px]" aria-label="BreakFit home">
              <div className="relative w-[300px] h-[56px] sm:w-[320px] sm:h-[60px] lg:w-[360px] lg:h-[68px]">
                <Image
                  src="/images/break-fit-logo.png"
                  alt="BreakFit"
                  fill
                  className="object-contain object-left"
                  style={{ 
                    mixBlendMode: "screen", 
                    filter: "brightness(2.5) contrast(1.4) drop-shadow(0 0 8px rgba(57,255,20,0.3))"
                  }}
                  sizes="(max-width: 640px) 300px, (max-width: 1024px) 320px, 360px"
                />
              </div>
            </Link>
            <p className="text-sm leading-relaxed mb-5 max-w-[280px]" style={{ color: "rgba(255,255,255,0.65)" }}>
              Handcrafted healthy snacks. No preservatives, no junk.
              Shipped pan-India from Mumbai, Maharashtra.
            </p>
            {/* FSSAI logo - mobile optimized */}
            <div className="inline-flex items-center px-2.5 py-2 sm:px-3 sm:py-2.5 rounded-xl"
              style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
              <Image
                src="/images/fssai-logo.png"
                alt="FSSAI Certified — Lic. No. 21526001001336"
                width={120}
                height={60}
                className="w-[100px] h-[50px] sm:w-[130px] sm:h-[65px] lg:w-[150px] lg:h-[76px] object-contain"
                style={{ filter: "brightness(1.5)" }}
              />
            </div>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-2xs font-bold tracking-[0.15em] uppercase mb-5" style={{ color: "rgba(255,255,255,0.5)" }}>Products</h3>
            <ul className="space-y-3">
              {PRODUCTS_LIST.map((p) => (
                <li key={p.href}>
                  <Link href={p.href} className="group flex items-center justify-between text-sm min-h-[36px] transition-colors">
                    <span className="group-hover:text-white transition-colors" style={{ color: "rgba(255,255,255,0.72)" }}>{p.label}</span>
                    <span className="text-xs font-bold" style={{ color: "#39FF14" }}>{p.price}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigate */}
          <div>
            <h3 className="text-2xs font-bold tracking-[0.15em] uppercase mb-5" style={{ color: "rgba(255,255,255,0.5)" }}>Navigate</h3>
            <ul className="space-y-3">
              {QUICK.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm min-h-[36px] flex items-center hover:text-white transition-colors" style={{ color: "rgba(255,255,255,0.72)" }}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + Legal */}
          <div>
            <h3 className="text-2xs font-bold tracking-[0.15em] uppercase mb-5" style={{ color: "rgba(255,255,255,0.5)" }}>Contact</h3>
            <ul className="space-y-3 mb-7">
              <li>
                <a href="https://wa.me/918237619015" target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm min-h-[36px] hover:text-white transition-colors"
                  style={{ color: "#39FF14" }}>
                  <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d={WA_PATH} /></svg>
                  +91 82376 19015
                </a>
              </li>
              <li>
                <a href="mailto:breakfit0@gmail.com" className="text-sm min-h-[36px] flex items-center hover:text-white transition-colors" style={{ color: "rgba(255,255,255,0.72)" }}>
                  breakfit0@gmail.com
                </a>
              </li>
              <li>
                <span className="text-sm flex items-center min-h-[36px]" style={{ color: "rgba(255,255,255,0.55)" }}>
                  Mumbai, Maharashtra, India
                </span>
              </li>
            </ul>
            <h3 className="text-2xs font-bold tracking-[0.15em] uppercase mb-4" style={{ color: "rgba(255,255,255,0.5)" }}>Legal</h3>
            <ul className="space-y-2">
              {POLICIES.map((p) => (
                <li key={p.href}>
                  <Link href={p.href} className="text-sm min-h-[36px] flex items-center hover:text-white transition-colors" style={{ color: "rgba(255,255,255,0.65)" }}>
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs" style={{ color: "rgba(255,255,255,0.2)" }}>
          <p>&copy; {new Date().getFullYear()} BreakFit. All rights reserved.</p>
          <p className="font-mono text-center sm:text-right">FSSAI Lic. 21526001001336 &middot; Made in India</p>
        </div>
      </div>

    </footer>
  )
}
