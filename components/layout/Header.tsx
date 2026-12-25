"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, ShoppingBag } from "lucide-react"
import { Cart } from "@/components/Cart"

const NAV = [
  { href: "/",           label: "Home"       },
  { href: "/products",   label: "Shop"       },
  { href: "/about",      label: "About"      },
  { href: "/track-order",label: "Track Order"},
]

const POLICIES = [
  { href: "/privacy",   label: "Privacy Policy"  },
  { href: "/shipping",  label: "Shipping Policy" },
  { href: "/returns",   label: "Return Policy"   },
  { href: "/terms",     label: "Terms"           },
]

const E = [0.16, 1, 0.3, 1] as const

export default function Header() {
  const [open, setOpen]         = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname                = usePathname()

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", fn, { passive: true })
    return () => window.removeEventListener("scroll", fn)
  }, [])

  useEffect(() => { setOpen(false) }, [pathname])

  const MSGS = [
    "🚚 Free delivery on orders ₹500+",
    "✅ FSSAI Certified · Lic. 21526001001336",
    "📦 COD available pan-India",
    "🌿 100% natural · No preservatives",
    "⚡ Ships in 1–2 days from Mumbai",
  ]
  const bar = [...MSGS, ...MSGS]

  return (
    <>
      {/* Announcement bar */}
      <div className="announcement-bar" role="marquee" aria-label="Store announcements">
        <span className="announcement-track">
          {bar.map((m, i) => <span key={i}>{m}&nbsp;&nbsp;·&nbsp;&nbsp;</span>)}
        </span>
      </div>

      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          scrolled
            ? "bg-black/90 backdrop-blur-xl border-b border-white/5"
            : "bg-black/70 backdrop-blur-md border-b border-white/5"
        }`}
      >
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 flex h-16 md:h-20 items-center justify-between gap-3">

          {/* Logo - responsive sizes with proper padding to prevent cut-off */}
          <Link href="/" className="flex items-center flex-shrink-0 min-h-[44px] py-2" aria-label="BreakFit home">
            <div className="relative flex-shrink-0 w-[270px] h-[50px] sm:w-[300px] sm:h-[56px] md:w-[320px] md:h-[60px] lg:w-[380px] lg:h-[66px]">
              <Image
                src="/images/break-fit-logo.png"
                alt="BreakFit"
                fill
                className="object-contain object-left"
                style={{ 
                  mixBlendMode: "screen", 
                  filter: "brightness(2.5) contrast(1.4) drop-shadow(0 0 8px rgba(57,255,20,0.4))"
                }}
                sizes="(max-width: 640px) 270px, (max-width: 768px) 300px, (max-width: 1024px) 320px, 380px"
                priority
              />
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
            {NAV.map((link) => {
              const active = pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative px-4 py-2 text-sm font-medium min-h-[44px] flex items-center transition-all duration-200 rounded-lg ${
                    active
                      ? "text-white"
                      : "text-white/70 hover:text-white"
                  }`}
                >
                  {link.label}
                  {active && (
                    <motion.span
                      layoutId="nav-indicator"
                      className="absolute bottom-0.5 left-4 right-4 h-0.5 rounded-full"
                      style={{ background: "#39FF14" }}
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                </Link>
              )
            })}
          </nav>

          {/* Desktop CTA + Cart */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href={`https://wa.me/918237619015?text=${encodeURIComponent("Hi BreakFit! I want to order")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-2 h-9 px-4 rounded-full text-xs font-bold transition-all duration-200"
              style={{ background: "rgba(37,211,102,0.12)", color: "#25D366", border: "1px solid rgba(37,211,102,0.25)" }}
              aria-label="Order on WhatsApp"
            >
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
              </svg>
              WhatsApp
            </a>
            <Cart />
            <Link href="/products" className="btn-neon text-sm gap-2">
              <ShoppingBag size={14} aria-hidden="true" />
              Order Now
            </Link>
          </div>

          {/* Mobile: Cart + Hamburger */}
          <div className="flex md:hidden items-center gap-1">
            <Cart />
            <button
              onClick={() => setOpen(!open)}
              className="w-10 h-10 sm:w-11 sm:h-11 flex-shrink-0 flex items-center justify-center rounded-xl hover:bg-white/8 transition-colors text-white"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={open ? "x" : "menu"}
                initial={{ opacity: 0, rotate: -90 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: 90 }}
                transition={{ duration: 0.15 }}
              >
                {open ? <X size={20} /> : <Menu size={20} />}
              </motion.span>
            </AnimatePresence>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm md:hidden"
              aria-hidden="true"
            />
            <motion.nav
              id="mobile-menu"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.32, ease: E }}
              className="fixed inset-y-0 left-0 z-50 w-[min(300px,85vw)] flex flex-col md:hidden"
              style={{ background: "#0A0A0A", borderRight: "1px solid #222222" }}
              aria-label="Mobile navigation"
            >
              {/* Drawer header */}
              <div className="flex items-center justify-between px-4 py-4 border-b border-white/8">
                <Link href="/" className="flex items-center gap-2" aria-label="BreakFit home" onClick={() => setOpen(false)}>
                  <div className="relative w-44 h-11 flex-shrink-0">
                    <Image src="/images/break-fit-logo.png" alt="BreakFit" fill
                      className="object-contain object-left" 
                      style={{ 
                        mixBlendMode: "screen", 
                        filter: "brightness(2.5) contrast(1.4) drop-shadow(0 0 6px rgba(57,255,20,0.3))"
                      }} 
                      sizes="176px" />
                  </div>
                </Link>
                <button onClick={() => setOpen(false)} className="w-9 h-9 flex-shrink-0 flex items-center justify-center rounded-full hover:bg-white/8 transition-colors text-white/60" aria-label="Close menu">
                  <X size={18} />
                </button>
              </div>

              {/* Links */}
              <div className="flex-1 overflow-y-auto px-3 py-3">
                <ul className="space-y-0.5">
                  {NAV.map((link, i) => (
                    <motion.li
                      key={link.href}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05, duration: 0.25, ease: E }}
                    >
                      <Link
                        href={link.href}
                        className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold min-h-[48px] transition-colors ${
                          pathname === link.href
                            ? "text-white bg-white/8"
                            : "text-white/50 hover:text-white hover:bg-white/5"
                        }`}
                      >
                        {link.label}
                        {pathname === link.href && (
                          <span className="ml-auto w-1.5 h-1.5 rounded-full" style={{ background: "#39FF14" }} />
                        )}
                      </Link>
                    </motion.li>
                  ))}
                </ul>

                <div className="mt-4 pt-4 border-t border-white/8">
                  <p className="px-4 pb-2 text-2xs font-bold tracking-widest uppercase text-white/20">Legal</p>
                  <ul className="space-y-0.5">
                    {POLICIES.map((link) => (
                      <li key={link.href}>
                        <Link href={link.href} className="flex items-center px-4 py-2.5 rounded-xl text-sm text-white/30 hover:text-white/70 hover:bg-white/5 min-h-[44px] transition-colors">
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* CTA */}
              <div className="p-4 border-t border-white/8 space-y-3">
                <Link href="/products" className="btn-neon w-full justify-center text-sm">
                  <ShoppingBag size={15} aria-hidden="true" /> Order Now
                </Link>
                <a
                  href={`https://wa.me/918237619015?text=${encodeURIComponent("Hi BreakFit! I want to order")}`}
                  target="_blank" rel="noopener noreferrer"
                  className="btn-ghost w-full justify-center text-sm"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                  </svg>
                  WhatsApp
                </a>
              </div>

              {/* FSSAI */}
              <div className="px-5 pb-5">
                <div className="flex items-center gap-2 px-3 py-2 rounded-lg border border-white/8">
                  <Image src="/images/fssai-logo.png" alt="FSSAI" width={32} height={16} className="object-contain" />
                  <span className="text-2xs font-mono text-white/30 tracking-wider">21526001001336</span>
                </div>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
