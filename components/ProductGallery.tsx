"use client"

import { useState, useCallback } from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight } from "lucide-react"

interface ProductGalleryProps {
  images: string[]
  productName: string
}

export function ProductGallery({ images, productName }: ProductGalleryProps) {
  const [active, setActive] = useState(0)
  const [direction, setDirection] = useState(0)

  const goTo = useCallback(
    (idx: number) => {
      setDirection(idx > active ? 1 : -1)
      setActive(idx)
    },
    [active]
  )

  const prev = useCallback(() => goTo((active - 1 + images.length) % images.length), [active, goTo, images.length])
  const next = useCallback(() => goTo((active + 1) % images.length), [active, goTo, images.length])

  const variants = {
    enter:  (d: number) => ({ opacity: 0, x: d > 0 ? 40 : -40 }),
    center: { opacity: 1, x: 0 },
    exit:   (d: number) => ({ opacity: 0, x: d > 0 ? -40 : 40 }),
  }

  return (
    <div className="flex flex-col gap-3 lg:sticky lg:top-24">
      {/* Main image */}
      <div
        className="relative aspect-square rounded-3xl overflow-hidden"
        style={{ background: "transparent" }}
        role="img"
        aria-label={`${productName} — image ${active + 1} of ${images.length}`}
      >
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={active}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0"
          >
            <Image
              src={images[active]}
              alt={`${productName} — view ${active + 1}`}
              fill
              className="object-contain p-6"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority={active === 0}
            />
          </motion.div>
        </AnimatePresence>

        {/* Prev / Next arrows — only show if >1 image */}
        {images.length > 1 && (
          <>
            <button
              onClick={prev}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full backdrop-blur-sm shadow-sm flex items-center justify-center transition-colors"
              style={{ background: "rgba(255,255,255,0.9)", color: "#000" }}
              onMouseEnter={(e) => e.currentTarget.style.background = "rgba(255,255,255,1)"}
              onMouseLeave={(e) => e.currentTarget.style.background = "rgba(255,255,255,0.9)"}
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={next}
              aria-label="Next image"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full backdrop-blur-sm shadow-sm flex items-center justify-center transition-colors"
              style={{ background: "rgba(255,255,255,0.9)", color: "#000" }}
              onMouseEnter={(e) => e.currentTarget.style.background = "rgba(255,255,255,1)"}
              onMouseLeave={(e) => e.currentTarget.style.background = "rgba(255,255,255,0.9)"}
            >
              <ChevronRight size={18} />
            </button>
          </>
        )}

        {/* Dot indicator */}
        {images.length > 1 && (
          <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5" aria-hidden="true">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                aria-label={`Go to image ${i + 1}`}
                className="rounded-full transition-all duration-200"
                style={{
                  width: i === active ? "16px" : "6px",
                  height: "6px",
                  background: i === active ? "#39FF14" : "rgba(255,255,255,0.3)"
                }}
              />
            ))}
          </div>
        )}
      </div>

      {/* Thumbnails — show up to 6 */}
      {images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
          {images.slice(0, 6).map((src, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-label={`View image ${i + 1}`}
              aria-pressed={i === active}
              className="flex-shrink-0 w-16 h-16 rounded-xl overflow-hidden border-2 transition-all"
              style={{
                borderColor: i === active ? "#39FF14" : "transparent",
                background: "transparent"
              }}
              onMouseEnter={(e) => i !== active && (e.currentTarget.style.borderColor = "#222222")}
              onMouseLeave={(e) => i !== active && (e.currentTarget.style.borderColor = "transparent")}
            >
              <div className="relative w-full h-full" style={{ background: "transparent" }}>
                <Image
                  src={src}
                  alt={`${productName} thumbnail ${i + 1}`}
                  fill
                  className="object-contain p-1"
                  sizes="64px"
                />
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
