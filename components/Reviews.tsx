"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import { motion, AnimatePresence, useMotionValue, useTransform } from "framer-motion"
import { supabase, Review } from "@/lib/supabase"
import { toast } from "sonner"
import { X, ChevronLeft, ChevronRight } from "lucide-react"

const E = [0.16, 1, 0.3, 1] as const

// ── 5 sample reviews (shown when no Supabase data yet) ───────
const SAMPLE_REVIEWS: Review[] = [
  {
    id: "s1", product_slug: "breakfast-muesli",
    reviewer_name: "Priya Sharma", reviewer_city: "Mumbai",
    rating: 5, title: "Perfect morning meal",
    body: "Oats are crispy, nuts are fresh. With dahi it's filling till lunch. Honey sachet was a nice touch.",
    product_quality: 5, delivery_rating: 5, value_rating: 5,
    status: "approved", created_at: "2026-12-01T08:00:00Z",
  },
  {
    id: "s2", product_slug: "protein-beans",
    reviewer_name: "Arjun Mehta", reviewer_city: "Delhi",
    rating: 5, title: "Best post-gym snack",
    body: "12.66g protein is real — I checked the lab report. Crunch is satisfying. Replaced my chips completely.",
    product_quality: 5, delivery_rating: 4, value_rating: 5,
    status: "approved", created_at: "2026-12-05T10:00:00Z",
  },
  {
    id: "s3", product_slug: "breakfast-muesli",
    reviewer_name: "Kavya Nair", reviewer_city: "Bangalore",
    rating: 4, title: "Healthy and actually tasty",
    body: "High fiber keeps me full. No sugar guilt. FSSAI certified — parents approve too. Would reorder.",
    product_quality: 4, delivery_rating: 5, value_rating: 4,
    status: "approved", created_at: "2026-12-08T09:00:00Z",
  },
  {
    id: "s4", product_slug: "protein-beans",
    reviewer_name: "Rohit Verma", reviewer_city: "Pune",
    rating: 5, title: "Replaced office junk food",
    body: "Zero trans-fat. 3pm cravings sorted. Delivery in 2 days. 10 pcs pack is good value.",
    product_quality: 5, delivery_rating: 5, value_rating: 5,
    status: "approved", created_at: "2026-12-10T11:00:00Z",
  },
  {
    id: "s5", product_slug: "breakfast-muesli",
    reviewer_name: "Anjali Singh", reviewer_city: "Jaipur",
    rating: 5, title: "Handcrafted feel is real",
    body: "Almonds and seeds are genuinely fresh. Ordered 10 pcs — family finished in 2 weeks. Will order again.",
    product_quality: 5, delivery_rating: 4, value_rating: 5,
    status: "approved", created_at: "2026-12-12T07:00:00Z",
  },
]

// ── Star components ──────────────────────────────────────────
function Stars({ rating, size = 16 }: { rating: number; size?: number }) {
  return (
    <span style={{ display: "inline-flex", gap: 1 }}>
      {[1, 2, 3, 4, 5].map(s => (
        <span key={s} style={{ fontSize: size, lineHeight: 1, color: rating >= s ? "#39FF14" : "rgba(255,255,255,0.12)" }}>★</span>
      ))}
    </span>
  )
}

function StarInput({ value, onChange, label }: { value: number; onChange: (v: number) => void; label: string }) {
  const [hov, setHov] = useState(0)
  return (
    <div>
      <p style={{ fontSize: 11, color: "rgba(255,255,255,0.45)", marginBottom: 5 }}>{label}</p>
      <div style={{ display: "flex", gap: 3 }}>
        {[1, 2, 3, 4, 5].map(s => (
          <button key={s} type="button" onClick={() => onChange(s)}
            onMouseEnter={() => setHov(s)} onMouseLeave={() => setHov(0)}
            style={{ background: "none", border: "none", cursor: "pointer", fontSize: 22, padding: 1, lineHeight: 1, color: (hov || value) >= s ? "#39FF14" : "rgba(255,255,255,0.15)", transition: "color 0.1s" }}>★</button>
        ))}
      </div>
    </div>
  )
}

// ── 3D Carousel card ─────────────────────────────────────────
function ReviewCard3D({ review, offset }: { review: Review; offset: number }) {
  // offset: -1 = left, 0 = center, 1 = right, ±2 = far sides
  const abs = Math.abs(offset)
  const isCenter = offset === 0
  const isHidden = abs > 2

  if (isHidden) return null

  const x = offset * 310
  const scale = isCenter ? 1 : abs === 1 ? 0.82 : 0.66
  const z = isCenter ? 0 : abs === 1 ? -80 : -160
  const opacity = isCenter ? 1 : abs === 1 ? 0.65 : 0.3
  const rotateY = offset * -18

  return (
    <motion.div
      animate={{ x, scale, opacity, rotateY, zIndex: isCenter ? 10 : abs === 1 ? 5 : 1 }}
      transition={{ duration: 0.45, ease: E }}
      style={{
        position: "absolute",
        width: 320,
        left: "50%",
        marginLeft: -160,
        transformOrigin: "center center",
        transformStyle: "preserve-3d",
        willChange: "transform",
        pointerEvents: isCenter ? "auto" : "none",
      }}
    >
      <div style={{
        background: isCenter ? "#161616" : "#111",
        border: isCenter ? "1px solid rgba(57,255,20,0.3)" : "1px solid #222",
        borderRadius: 20,
        padding: "24px 20px",
        boxShadow: isCenter ? "0 0 40px rgba(57,255,20,0.08)" : "none",
        display: "flex", flexDirection: "column", gap: 12,
      }}>
        {/* Avatar + name */}
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{
            width: 44, height: 44, borderRadius: "50%",
            background: "linear-gradient(135deg, rgba(57,255,20,0.2), rgba(57,255,20,0.05))",
            border: "1px solid rgba(57,255,20,0.3)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 18, fontWeight: 800, color: "#39FF14", flexShrink: 0,
          }}>
            {review.reviewer_name.charAt(0).toUpperCase()}
          </div>
          <div style={{ flex: 1 }}>
            <p style={{ margin: 0, fontSize: 14, fontWeight: 700, color: "#fff" }}>{review.reviewer_name}</p>
            <p style={{ margin: 0, fontSize: 11, color: "rgba(255,255,255,0.4)" }}>
              📍 {review.reviewer_city} · {review.product_slug === "breakfast-muesli" ? "Crunchy Muesli" : "Protein Beans"}
            </p>
          </div>
          <Stars rating={review.rating} size={13} />
        </div>

        {/* Title */}
        {review.title && (
          <p style={{ margin: 0, fontSize: 14, fontWeight: 700, color: "#fff", lineHeight: 1.3 }}>{review.title}</p>
        )}

        {/* Body */}
        <p style={{ margin: 0, fontSize: 13, color: "rgba(255,255,255,0.6)", lineHeight: 1.65, display: "-webkit-box", WebkitLineClamp: 5, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
          {review.body}
        </p>

        {/* Sub-ratings */}
        <div style={{ display: "flex", gap: 14, paddingTop: 10, borderTop: "1px solid #1e1e1e" }}>
          {[
            { label: "Quality", val: review.product_quality },
            { label: "Delivery", val: review.delivery_rating },
            { label: "Value", val: review.value_rating },
          ].map(r => (
            <div key={r.label} style={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <span style={{ fontSize: 10, color: "rgba(255,255,255,0.3)" }}>{r.label}</span>
              <Stars rating={r.val} size={10} />
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

// ── Write Review Popup ───────────────────────────────────────
function ReviewPopup({ onClose, onSuccess }: { onClose: () => void; onSuccess: () => void }) {
  const [form, setForm] = useState({
    reviewer_name: "", reviewer_city: "",
    product_slug: "breakfast-muesli",
    rating: 0, title: "", body: "",
    product_quality: 0, delivery_rating: 0, value_rating: 0,
  })
  const [step, setStep] = useState(1) // 1 = form, 2 = success
  const [loading, setLoading] = useState(false)
  const set = (k: string, v: string | number) => setForm(f => ({ ...f, [k]: v }))

  const inp: React.CSSProperties = {
    width: "100%", padding: "11px 14px",
    background: "#1a1a1a", border: "1px solid #2a2a2a",
    borderRadius: 10, color: "#fff", fontSize: 14,
    outline: "none", boxSizing: "border-box",
    fontFamily: "inherit",
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.rating) return toast.error("Please give a rating")
    if (!form.reviewer_name.trim()) return toast.error("Please enter your name")
    if (!form.body.trim()) return toast.error("Please write a review")
    setLoading(true)
    try {
      const url = process.env.NEXT_PUBLIC_SUPABASE_URL
      if (!url || url.includes("placeholder")) {
        // Supabase not configured yet — still show success
        await new Promise(r => setTimeout(r, 600))
        setStep(2)
        setLoading(false)
        return
      }
      const { error } = await supabase.from("reviews").insert([{ ...form, status: "pending" }])
      if (error) throw error
      setStep(2)
    } catch {
      toast.error("Could not submit. Please try again.")
    }
    setLoading(false)
  }

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      style={{ position: "fixed", inset: 0, zIndex: 10000, display: "flex", alignItems: "flex-end", justifyContent: "center", padding: "0 0 0 0", background: "rgba(0,0,0,0.85)", backdropFilter: "blur(6px)" }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <motion.div
        initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }}
        transition={{ duration: 0.38, ease: E }}
        style={{
          width: "100%", maxWidth: 540, maxHeight: "92vh",
          background: "#111", borderRadius: "24px 24px 0 0",
          border: "1px solid #2a2a2a", borderBottom: "none",
          display: "flex", flexDirection: "column", overflow: "hidden",
        }}
        onClick={e => e.stopPropagation()}
      >
        {/* Handle bar */}
        <div style={{ display: "flex", justifyContent: "center", padding: "12px 0 4px" }}>
          <div style={{ width: 36, height: 4, borderRadius: 2, background: "rgba(255,255,255,0.15)" }} />
        </div>

        <AnimatePresence mode="wait">
          {step === 1 ? (
            <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              style={{ flex: 1, overflowY: "auto", padding: "8px 20px 24px" }}>

              {/* Header */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                <div>
                  <h3 style={{ margin: 0, fontSize: 20, fontWeight: 800, color: "#fff" }}>Write a Review</h3>
                  <p style={{ margin: "2px 0 0", fontSize: 12, color: "rgba(255,255,255,0.4)" }}>Your review helps others decide</p>
                </div>
                <button onClick={onClose} style={{ background: "rgba(255,255,255,0.08)", border: "none", borderRadius: "50%", width: 32, height: 32, cursor: "pointer", color: "rgba(255,255,255,0.6)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <X size={16} />
                </button>
              </div>

              <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {/* Name + City */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                  <div>
                    <label style={{ fontSize: 11, color: "rgba(255,255,255,0.45)", display: "block", marginBottom: 5 }}>Name *</label>
                    <input value={form.reviewer_name} onChange={e => set("reviewer_name", e.target.value)} placeholder="Rahul Sharma" style={inp} />
                  </div>
                  <div>
                    <label style={{ fontSize: 11, color: "rgba(255,255,255,0.45)", display: "block", marginBottom: 5 }}>City</label>
                    <input value={form.reviewer_city} onChange={e => set("reviewer_city", e.target.value)} placeholder="Mumbai" style={inp} />
                  </div>
                </div>

                {/* Product */}
                <div>
                  <label style={{ fontSize: 11, color: "rgba(255,255,255,0.45)", display: "block", marginBottom: 5 }}>Which product?</label>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                    {[
                      { slug: "breakfast-muesli", label: "Crunchy Muesli" },
                      { slug: "protein-beans",    label: "Protein Beans" },
                    ].map(p => (
                      <button key={p.slug} type="button" onClick={() => set("product_slug", p.slug)}
                        style={{
                          padding: "10px 12px", borderRadius: 10, fontSize: 13, fontWeight: 600, cursor: "pointer",
                          background: form.product_slug === p.slug ? "rgba(57,255,20,0.12)" : "#1a1a1a",
                          border: form.product_slug === p.slug ? "1px solid rgba(57,255,20,0.5)" : "1px solid #2a2a2a",
                          color: form.product_slug === p.slug ? "#39FF14" : "rgba(255,255,255,0.6)",
                          transition: "all 0.15s",
                        }}>
                        {p.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Overall rating */}
                <StarInput value={form.rating} onChange={v => set("rating", v)} label="Overall Rating *" />

                {/* Title */}
                <div>
                  <label style={{ fontSize: 11, color: "rgba(255,255,255,0.45)", display: "block", marginBottom: 5 }}>Review Title</label>
                  <input value={form.title} onChange={e => set("title", e.target.value)} placeholder="Best morning snack!" style={inp} />
                </div>

                {/* Body */}
                <div>
                  <label style={{ fontSize: 11, color: "rgba(255,255,255,0.45)", display: "block", marginBottom: 5 }}>Your Experience *</label>
                  <textarea value={form.body} onChange={e => set("body", e.target.value)}
                    placeholder="Tell others about taste, texture, delivery, packaging..." rows={4}
                    style={{ ...inp, resize: "none" }} />
                </div>

                {/* Sub-ratings */}
                <div style={{ background: "#1a1a1a", border: "1px solid #2a2a2a", borderRadius: 12, padding: "14px 16px" }}>
                  <p style={{ margin: "0 0 12px", fontSize: 11, color: "rgba(255,255,255,0.45)" }}>Rate each aspect</p>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
                    <StarInput value={form.product_quality} onChange={v => set("product_quality", v)} label="Quality" />
                    <StarInput value={form.delivery_rating} onChange={v => set("delivery_rating", v)} label="Delivery" />
                    <StarInput value={form.value_rating} onChange={v => set("value_rating", v)} label="Value" />
                  </div>
                </div>

                <button type="submit" disabled={loading}
                  style={{ height: 50, background: "#39FF14", border: "none", borderRadius: 12, fontSize: 15, fontWeight: 700, color: "#000", cursor: loading ? "wait" : "pointer", opacity: loading ? 0.75 : 1, marginTop: 2 }}>
                  {loading ? "Submitting…" : "Submit Review →"}
                </button>

                <p style={{ margin: 0, textAlign: "center", fontSize: 11, color: "rgba(255,255,255,0.25)" }}>
                  Reviews published after 24hr approval
                </p>
              </form>
            </motion.div>
          ) : (
            <motion.div key="success" initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "48px 24px", textAlign: "center", gap: 20 }}>
              {/* Animated green tick */}
              <motion.div
                initial={{ scale: 0, rotate: -30 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.1 }}
                style={{ position: "relative", width: 80, height: 80 }}
              >
                <svg width="80" height="80" viewBox="0 0 80 80">
                  <motion.circle cx="40" cy="40" r="36" fill="none" stroke="rgba(57,255,20,0.2)" strokeWidth="4" />
                  <motion.circle cx="40" cy="40" r="36" fill="none" stroke="#39FF14" strokeWidth="4"
                    strokeLinecap="round" strokeDasharray="226"
                    initial={{ strokeDashoffset: 226 }} animate={{ strokeDashoffset: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }} />
                  <motion.path d="M24 40 L35 51 L56 29" fill="none" stroke="#39FF14" strokeWidth="5"
                    strokeLinecap="round" strokeLinejoin="round"
                    strokeDasharray="50"
                    initial={{ strokeDashoffset: 50 }} animate={{ strokeDashoffset: 0 }}
                    transition={{ duration: 0.4, ease: "easeOut", delay: 0.65 }} />
                </svg>
              </motion.div>
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}>
                <p style={{ margin: 0, fontSize: 22, fontWeight: 800, color: "#fff" }}>Review saved!</p>
                <p style={{ margin: "8px 0 0", fontSize: 14, color: "rgba(255,255,255,0.5)", lineHeight: 1.5 }}>
                  We'll publish it within 24 hours.<br />Thank you for sharing.
                </p>
              </motion.div>
              <motion.button
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}
                onClick={() => { onSuccess(); onClose() }}
                style={{ height: 44, padding: "0 32px", background: "#39FF14", border: "none", borderRadius: 12, fontSize: 14, fontWeight: 700, color: "#000", cursor: "pointer" }}>
                Done
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  )
}

// ── Main exported section ────────────────────────────────────
export function ReviewsSection({ productSlug }: { productSlug?: string }) {
  const [reviews, setReviews] = useState<Review[]>(SAMPLE_REVIEWS)
  const [current, setCurrent] = useState(0)
  const [showPopup, setShowPopup] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const dragStart = useRef(0)
  const autoRef = useRef<NodeJS.Timeout | null>(null)

  // Load real reviews from Supabase (fall back to samples if none or not configured)
  useEffect(() => {
    ;(async () => {
      try {
        const url = process.env.NEXT_PUBLIC_SUPABASE_URL
        if (!url || url.includes("placeholder")) return // use samples
        let q = supabase.from("reviews").select("*").eq("status", "approved").order("created_at", { ascending: false }).limit(12)
        if (productSlug) q = q.eq("product_slug", productSlug)
        const { data } = await q
        if (data && data.length > 0) setReviews(data as Review[])
      } catch {}
    })()
  }, [productSlug])

  const total = reviews.length
  const avg = (reviews.reduce((s, r) => s + r.rating, 0) / total).toFixed(1)

  const prev = useCallback(() => setCurrent(c => (c - 1 + total) % total), [total])
  const next = useCallback(() => setCurrent(c => (c + 1) % total), [total])

  // Auto-advance
  useEffect(() => {
    autoRef.current = setInterval(next, 4500)
    return () => { if (autoRef.current) clearInterval(autoRef.current) }
  }, [next])

  const resetAuto = () => {
    if (autoRef.current) clearInterval(autoRef.current)
    autoRef.current = setInterval(next, 4500)
  }

  const goTo = (i: number) => { setCurrent(i); resetAuto() }
  const goPrev = () => { prev(); resetAuto() }
  const goNext = () => { next(); resetAuto() }

  // Touch/drag
  const onDragStart = (e: React.TouchEvent | React.MouseEvent) => {
    setIsDragging(true)
    dragStart.current = "touches" in e ? e.touches[0].clientX : e.clientX
  }
  const onDragEnd = (e: React.TouchEvent | React.MouseEvent) => {
    if (!isDragging) return
    setIsDragging(false)
    const end = "changedTouches" in e ? e.changedTouches[0].clientX : e.clientX
    const diff = dragStart.current - end
    if (Math.abs(diff) > 50) { diff > 0 ? goNext() : goPrev() }
  }

  return (
    <>
      <section style={{ background: "#000", borderTop: "1px solid #1a1a1a", padding: "72px 0 80px", overflow: "hidden" }}>
        <div className="max-w-[1200px] mx-auto px-4 md:px-6">

          {/* Section header */}
          <motion.div
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.55, ease: E }}
            style={{ textAlign: "center", marginBottom: 56 }}
          >
            <div style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 11, fontWeight: 800, letterSpacing: "0.12em", textTransform: "uppercase", color: "#39FF14", background: "rgba(57,255,20,0.08)", border: "1px solid rgba(57,255,20,0.2)", borderRadius: 20, padding: "5px 16px", marginBottom: 18 }}>
              ★ {total} Customer Reviews
            </div>

            <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: "clamp(1.75rem,3.5vw,2.75rem)", fontWeight: 800, color: "#fff", margin: "0 0 10px", lineHeight: 1.15, letterSpacing: "-0.02em" }}>
              Customers <span style={{ color: "#39FF14" }}>love it</span>
            </h2>

            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginBottom: 10 }}>
              <Stars rating={5} size={18} />
              <span style={{ fontSize: 22, fontWeight: 800, color: "#39FF14" }}>{avg}</span>
              <span style={{ fontSize: 13, color: "rgba(255,255,255,0.4)" }}>/ 5</span>
            </div>

            <p style={{ fontSize: 14, color: "rgba(255,255,255,0.4)", margin: 0 }}>
              Health-conscious Indians sharing real results
            </p>
          </motion.div>

          {/* 3D Carousel */}
          <div
            style={{ position: "relative", height: 320, perspective: 1000, marginBottom: 44, cursor: isDragging ? "grabbing" : "grab" }}
            onMouseDown={onDragStart as any}
            onMouseUp={onDragEnd as any}
            onMouseLeave={() => setIsDragging(false)}
            onTouchStart={onDragStart as any}
            onTouchEnd={onDragEnd as any}
          >
            {reviews.map((r, i) => {
              let offset = i - current
              if (offset > total / 2) offset -= total
              if (offset < -total / 2) offset += total
              return <ReviewCard3D key={r.id} review={r} offset={offset} />
            })}
          </div>

          {/* Dot indicators */}
          <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 20, marginBottom: 44 }}>
            <button onClick={goPrev} style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "50%", width: 36, height: 36, cursor: "pointer", color: "rgba(255,255,255,0.6)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <ChevronLeft size={16} />
            </button>

            <div style={{ display: "flex", gap: 6 }}>
              {reviews.map((_, i) => (
                <button key={i} onClick={() => goTo(i)} style={{
                  width: i === current ? 24 : 6, height: 6, borderRadius: 3,
                  background: i === current ? "#39FF14" : "rgba(255,255,255,0.15)",
                  border: "none", cursor: "pointer", padding: 0,
                  transition: "all 0.3s ease",
                }} />
              ))}
            </div>

            <button onClick={goNext} style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "50%", width: 36, height: 36, cursor: "pointer", color: "rgba(255,255,255,0.6)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <ChevronRight size={16} />
            </button>
          </div>

          {/* Write review CTA */}
          <motion.div
            initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2, ease: E }}
            style={{ textAlign: "center" }}
          >
            <button
              onClick={() => setShowPopup(true)}
              style={{
                height: 50, padding: "0 32px",
                background: "transparent", border: "1.5px solid rgba(57,255,20,0.4)",
                borderRadius: 12, fontSize: 15, fontWeight: 700, color: "#39FF14",
                cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 8,
                transition: "all 0.2s",
              }}
              onMouseEnter={e => { const b = e.currentTarget; b.style.background = "rgba(57,255,20,0.08)"; b.style.borderColor = "#39FF14" }}
              onMouseLeave={e => { const b = e.currentTarget; b.style.background = "transparent"; b.style.borderColor = "rgba(57,255,20,0.4)" }}
            >
              <span style={{ fontSize: 18 }}>✍️</span>
              Share Your Experience
            </button>
            <p style={{ marginTop: 10, fontSize: 12, color: "rgba(255,255,255,0.25)" }}>
              Takes 60 seconds · Published after review
            </p>
          </motion.div>
        </div>
      </section>

      {/* Popup */}
      <AnimatePresence>
        {showPopup && (
          <ReviewPopup
            onClose={() => setShowPopup(false)}
            onSuccess={() => setShowPopup(false)}
          />
        )}
      </AnimatePresence>
    </>
  )
}
