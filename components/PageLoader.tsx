"use client"

import { useEffect, useState } from "react"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"

export function PageLoader() {
  const pathname = usePathname()
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    setLoading(true)
    const timer = setTimeout(() => setLoading(false), 800)
    return () => clearTimeout(timer)
  }, [pathname])

  return (
    <AnimatePresence mode="wait">
      {loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="fixed inset-0 z-[100] flex items-center justify-center"
          style={{ background: "#000000" }}
        >
          <div className="relative flex items-center justify-center">
            
            {/* Simple rotating circle around leaf */}
            <motion.svg
              width="80"
              height="80"
              className="absolute"
            >
              <motion.circle
                cx="40"
                cy="40"
                r="35"
                fill="none"
                stroke="#39FF14"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray="220"
                strokeDashoffset="220"
                animate={{
                  strokeDashoffset: [220, 0],
                  rotate: 360
                }}
                transition={{
                  strokeDashoffset: { duration: 0.8, ease: "easeOut" },
                  rotate: { duration: 1.2, repeat: Infinity, ease: "linear" }
                }}
                style={{ 
                  transformOrigin: "40px 40px",
                  filter: "drop-shadow(0 0 4px rgba(57,255,20,0.6))"
                }}
              />
            </motion.svg>

            {/* BreakFit leaf logo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
              style={{ width: "48px", height: "48px" }}
            >
              <Image
                src="/images/break-fit-leaf.png"
                alt="BreakFit"
                fill
                className="object-contain"
                style={{ 
                  filter: "brightness(1.2) drop-shadow(0 0 8px rgba(57,255,20,0.4))"
                }}
                sizes="48px"
                priority
              />
            </motion.div>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
