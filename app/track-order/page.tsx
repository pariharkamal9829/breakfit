"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Search, Package, Truck, CheckCircle, Clock, AlertCircle, MessageCircle } from "lucide-react"
import { toast } from "sonner"
import { Reveal } from "@/components/motion/Reveal"

interface TrackingEvent {
  status: string
  location: string
  date: string
}

interface TrackingData {
  awb_code: string
  current_status: string
  courier_name: string
  edd?: string
  shipment_track?: TrackingEvent[]
}

export default function TrackOrderPage() {
  const [awb, setAwb] = useState("")
  const [tracking, setTracking] = useState<TrackingData | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!awb.trim()) return
    setLoading(true)
    setError(null)
    setTracking(null)

    try {
      const res = await fetch(`/api/shiprocket/track?awb=${encodeURIComponent(awb.trim())}`)
      const data = await res.json()

      if (!res.ok || !data.tracking_data) {
        setError("No tracking found. Check your SMS for the AWB code.")
      } else {
        setTracking(data.tracking_data)
      }
    } catch {
      setError("Unable to fetch tracking. Try again or WhatsApp us.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div id="main-content" className="bg-bf-neutral-50 min-h-screen">

      {/* Header */}
      <section className="relative bg-bf-neutral-100 border-b border-bf-neutral-200 py-16 md:py-24 overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-hero-radial opacity-50" aria-hidden="true" />
        <div className="container max-w-content mx-auto px-6 relative z-10">
          <Reveal className="max-w-xl">
            <span className="text-xs font-semibold tracking-[0.1em] uppercase text-bf-green-800 mb-3 block">
              Shipping
            </span>
            <h1 className="text-h1 text-balance mb-4 text-bf-neutral-950">Track your order</h1>
            <p className="text-lg text-bf-neutral-600 leading-relaxed">
              Enter the AWB code from your shipping confirmation SMS or email.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Search */}
      <section className="section-py">
        <div className="container max-w-content mx-auto px-6">
          <div className="max-w-2xl mx-auto">

            {/* Form */}
            <Reveal>
              <form onSubmit={handleTrack} className="glass rounded-2xl p-6 shadow-glass mb-8">
                <label htmlFor="awb-input" className="block text-sm font-medium text-bf-neutral-700 mb-2">
                  AWB tracking number
                </label>
                <div className="flex gap-3">
                  <input
                    id="awb-input"
                    type="text"
                    value={awb}
                    onChange={(e) => setAwb(e.target.value)}
                    placeholder="e.g. 1234567890"
                    required
                    className="flex-1 h-12 px-4 rounded-xl border border-bf-neutral-200 bg-white text-bf-neutral-950 placeholder:text-bf-neutral-400 text-sm focus:outline-none focus:ring-2 focus:ring-bf-green-800 focus:border-transparent transition-all"
                    aria-required="true"
                  />
                  <motion.button
                    type="submit"
                    disabled={loading}
                    whileHover={{ scale: 1.015 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ duration: 0.15 }}
                    className="flex items-center gap-2 h-12 px-6 rounded-xl bg-bf-green-800 text-white text-sm font-semibold hover:bg-bf-green-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    {loading ? (
                      <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" aria-hidden="true" />
                    ) : (
                      <Search size={16} aria-hidden="true" />
                    )}
                    {loading ? "Tracking…" : "Track order"}
                  </motion.button>
                </div>
              </form>
            </Reveal>

            {/* Error state */}
            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="glass rounded-2xl p-6 mb-6 border border-red-100"
                  role="alert"
                  aria-live="polite"
                >
                  <div className="flex items-start gap-3">
                    <AlertCircle size={20} className="text-red-500 flex-shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-medium text-bf-neutral-950 mb-1">{error}</p>
                      <a
                        href={`https://wa.me/918237619015?text=${encodeURIComponent("Hi, I need help tracking my BreakFit order. AWB: " + awb)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm text-bf-green-800 font-medium hover:underline"
                      >
                        <MessageCircle size={14} /> WhatsApp support
                      </a>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Results */}
            <AnimatePresence>
              {tracking && (
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-4"
                >
                  {/* Summary card */}
                  <div className="glass rounded-2xl p-6 shadow-glass">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-10 h-10 rounded-full bg-bf-green-800 flex items-center justify-center">
                        <Package size={18} className="text-white" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-xs text-bf-neutral-400 font-medium">AWB Code</p>
                        <p className="font-semibold text-bf-neutral-950 font-mono">{tracking.awb_code}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {[
                        { label: "Status",           value: tracking.current_status },
                        { label: "Courier",          value: tracking.courier_name },
                        { label: "Expected by",      value: tracking.edd ?? "Calculating…" },
                      ].map((item) => (
                        <div key={item.label} className="bg-bf-neutral-50 rounded-xl p-3">
                          <p className="text-xs text-bf-neutral-400 mb-1">{item.label}</p>
                          <p className="text-sm font-semibold text-bf-neutral-950 capitalize">{item.value}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Timeline */}
                  {tracking.shipment_track && tracking.shipment_track.length > 0 && (
                    <div className="glass rounded-2xl p-6 shadow-glass">
                      <h2 className="font-syne font-bold text-lg text-bf-neutral-950 mb-6">
                        Shipment journey
                      </h2>
                      <ol className="space-y-0">
                        {tracking.shipment_track.map((event, i) => (
                          <motion.li
                            key={i}
                            initial={{ opacity: 0, x: -12 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.08, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                            className="flex gap-4"
                          >
                            <div className="flex flex-col items-center">
                              <div className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 ${
                                i === 0
                                  ? "bg-bf-green-800"
                                  : "bg-bf-neutral-100 border border-bf-neutral-200"
                              }`}>
                                {i === 0
                                  ? <CheckCircle size={16} className="text-white" aria-hidden="true" />
                                  : <Clock size={14} className="text-bf-neutral-400" aria-hidden="true" />
                                }
                              </div>
                              {i < tracking.shipment_track!.length - 1 && (
                                <div className="w-px flex-1 bg-bf-neutral-200 my-1" aria-hidden="true" />
                              )}
                            </div>
                            <div className={`pb-6 flex-1 ${i === tracking.shipment_track!.length - 1 ? "pb-0" : ""}`}>
                              <p className={`text-sm font-semibold mb-0.5 ${i === 0 ? "text-bf-green-800" : "text-bf-neutral-950"}`}>
                                {event.status}
                              </p>
                              <p className="text-xs text-bf-neutral-400">{event.location}</p>
                              <p className="text-xs text-bf-neutral-400 mt-0.5">
                                {new Date(event.date).toLocaleString("en-IN", {
                                  day: "numeric", month: "short", hour: "2-digit", minute: "2-digit",
                                })}
                              </p>
                            </div>
                          </motion.li>
                        ))}
                      </ol>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Help footer */}
            {!tracking && !error && !loading && (
              <Reveal delay={0.1}>
                <div className="text-center pt-4">
                  <p className="text-sm text-bf-neutral-400 mb-3">
                    Can&apos;t find your AWB? Check the SMS or email from your courier.
                  </p>
                  <a
                    href={`https://wa.me/918237619015?text=${encodeURIComponent("Hi, I need help tracking my BreakFit order")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-bf-green-800 hover:underline"
                  >
                    <MessageCircle size={14} />
                    Contact support on WhatsApp
                  </a>
                </div>
              </Reveal>
            )}

          </div>
        </div>
      </section>
    </div>
  )
}
