"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"

const E = [0.16, 1, 0.3, 1] as const

export function WAFloat() {
  const [visible, setVisible] = useState(false)
  const [labelShown, setLabelShown] = useState(false)

  // Appear after 2 seconds
  useEffect(() => {
    const t1 = setTimeout(() => setVisible(true), 2000)
    const t2 = setTimeout(() => setLabelShown(true), 2800)
    const t3 = setTimeout(() => setLabelShown(false), 6000)
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3) }
  }, [])

  const msg = encodeURIComponent("Hi BreakFit! I want to order")

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.5, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5 }}
          transition={{ duration: 0.5, ease: E }}
          className="fixed bottom-5 right-4 md:bottom-6 md:right-5 z-50 flex items-center gap-2 md:gap-3"
          role="complementary"
          aria-label="WhatsApp order button"
        >
          {/* Slide-in label - hide on mobile */}
          <AnimatePresence>
            {labelShown && (
              <motion.div
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 12 }}
                transition={{ duration: 0.3, ease: E }}
                className="hidden sm:block text-xs font-bold px-3 py-2 rounded-xl whitespace-nowrap"
                style={{ background: "#111111", color: "#39FF14", border: "1px solid rgba(57,255,20,0.3)" }}
              >
                Order on WhatsApp
              </motion.div>
            )}
          </AnimatePresence>

          {/* Button - proper touch target size on mobile */}
          <a
            href={`https://wa.me/918237619015?text=${msg}`}
            target="_blank"
            rel="noopener noreferrer"
            className="relative flex items-center justify-center transition-transform hover:scale-110 active:scale-95 min-w-[56px] min-h-[56px] w-14 h-14 md:w-16 md:h-16 rounded-full"
            style={{ background: "#25D366", boxShadow: "0 4px 12px rgba(0,0,0,0.3)" }}
            aria-label="Order on WhatsApp — +91 82376 19015"
            onClick={() => setLabelShown(false)}
          >
            {/* Online dot */}
            <span
              className="absolute top-0.5 right-0.5 w-3 h-3 md:w-3.5 md:h-3.5 rounded-full border-2"
              style={{ background: "#39FF14", borderColor: "#000" }}
              aria-hidden="true"
            />
            <svg className="w-7 h-7 md:w-8 md:h-8" fill="white" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
            </svg>
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
