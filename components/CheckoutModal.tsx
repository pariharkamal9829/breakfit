"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, Check, Shield } from "lucide-react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { toast } from "sonner"
import type { Product } from "@/lib/supabase"
import { formatPrice } from "@/lib/utils"

const INDIAN_STATES = [
  "Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh",
  "Goa","Gujarat","Haryana","Himachal Pradesh","Jharkhand","Karnataka",
  "Kerala","Madhya Pradesh","Maharashtra","Manipur","Meghalaya","Mizoram",
  "Nagaland","Odisha","Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana",
  "Tripura","Uttar Pradesh","Uttarakhand","West Bengal",
  "Andaman and Nicobar Islands","Chandigarh","Dadra and Nagar Haveli",
  "Daman and Diu","Delhi","Jammu and Kashmir","Ladakh","Lakshadweep","Puducherry",
]

const schema = z.object({
  name:    z.string().min(2, "Enter your full name"),
  phone:   z.string().regex(/^(\+91)?[6-9]\d{9}$/, "Enter a valid Indian mobile number"),
  email:   z.string().email("Enter a valid email"),
  address: z.string().min(5, "Enter your delivery address"),
  city:    z.string().min(2, "Enter your city"),
  state:   z.string().min(2, "Select your state"),
  pincode: z.string().regex(/^\d{6}$/, "Enter a valid 6-digit pincode"),
})

type FormData = z.infer<typeof schema>

interface CheckoutModalProps {
  isOpen: boolean
  onClose: () => void
  product: Product
  quantity: number
}

export default function CheckoutModal({ isOpen, onClose, product, quantity }: CheckoutModalProps) {
  const [processing, setProcessing] = useState(false)
  const [success, setSuccess] = useState(false)

  const totalAmount = product.price * quantity

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  })

  const onSubmit = async (data: FormData) => {
    setProcessing(true)
    try {
      const orderRes = await fetch("/api/razorpay/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: totalAmount, productId: product.id, quantity }),
      })

      if (!orderRes.ok) throw new Error("Order creation failed")

      const { orderId, razorpayOrderId } = await orderRes.json()

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: totalAmount * 100,
        currency: "INR",
        name: "BreakFit",
        description: `${product.name} × ${quantity}`,
        order_id: razorpayOrderId,
        handler: async (response: { razorpay_payment_id: string; razorpay_signature: string }) => {
          const verifyRes = await fetch("/api/razorpay/verify-payment", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              orderId,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature,
              customerData: data,
            }),
          })

          if (verifyRes.ok) {
            setSuccess(true)
            setTimeout(() => { window.location.href = `/orders/${orderId}` }, 2000)
          } else {
            toast.error("Payment verification failed. Please contact support.")
          }
        },
        prefill: { name: data.name, email: data.email, contact: data.phone },
        theme: { color: "#2E7D32" },
      }

      type RazorpayConstructor = new (opts: unknown) => { open(): void; on(e: string, cb: () => void): void }
      const RazorpayClass = ((window as unknown) as Record<string, unknown>).Razorpay as RazorpayConstructor
      const razorpay = new RazorpayClass(options)
      razorpay.on("payment.failed", () => {
        toast.error("Payment failed. Please try again.")
        setProcessing(false)
      })
      razorpay.open()
    } catch (err) {
      console.error("[checkout] error:", err)
      toast.error("Something went wrong. Please try again.")
    } finally {
      setProcessing(false)
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-bf-neutral-950/50 backdrop-blur-sm z-50"
            aria-hidden="true"
          />

          {/* Panel */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Checkout"
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 pointer-events-none"
          >
            <div className="pointer-events-auto w-full sm:max-w-2xl max-h-[95vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-white shadow-2xl">

              {/* Success overlay */}
              <AnimatePresence>
                {success && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="absolute inset-0 bg-white rounded-3xl flex flex-col items-center justify-center gap-4 z-10"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.4, ease: [0.34, 1.56, 0.64, 1] }}
                      className="w-20 h-20 rounded-full bg-bf-green-800 flex items-center justify-center"
                    >
                      <Check size={36} className="text-white" aria-hidden="true" />
                    </motion.div>
                    <p className="font-syne font-bold text-2xl text-bf-neutral-950">
                      Order confirmed!
                    </p>
                    <p className="text-sm text-bf-neutral-400">Redirecting…</p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Header */}
              <div className="sticky top-0 bg-white/90 backdrop-blur-sm border-b border-bf-neutral-200 flex items-center justify-between px-6 py-4 rounded-t-3xl sm:rounded-t-3xl z-10">
                <h2 className="font-syne font-bold text-xl text-bf-neutral-950">
                  Complete your order
                </h2>
                <button
                  onClick={onClose}
                  className="w-9 h-9 rounded-full hover:bg-bf-neutral-100 flex items-center justify-center transition-colors"
                  aria-label="Close checkout"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="p-6 space-y-6">
                {/* Order summary */}
                <div className="glass-green rounded-2xl p-5">
                  <div className="flex justify-between items-center mb-3">
                    <div>
                      <p className="font-semibold text-bf-neutral-950">{product.name}</p>
                      <p className="text-sm text-bf-neutral-400">
                        {product.weight} · Qty: {quantity}
                      </p>
                    </div>
                    <span className="font-bold text-lg text-bf-green-800">
                      {formatPrice(totalAmount)}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm text-bf-neutral-400 pt-3 border-t border-bf-green-100">
                    <span>Shipping</span>
                    <span className="text-bf-green-800 font-medium">Free</span>
                  </div>
                  <div className="flex justify-between font-bold pt-3 border-t border-bf-green-100 mt-2">
                    <span className="text-bf-neutral-950">Total</span>
                    <span className="text-bf-green-800 text-xl">{formatPrice(totalAmount)}</span>
                  </div>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div className="sm:col-span-2">
                      <label htmlFor="name" className="block text-sm font-medium text-bf-neutral-700 mb-1.5">
                        Full name
                      </label>
                      <input
                        id="name"
                        type="text"
                        autoComplete="name"
                        {...register("name")}
                        className={`w-full h-11 px-4 rounded-xl border text-sm bg-white text-bf-neutral-950 placeholder:text-bf-neutral-400 focus:outline-none focus:ring-2 focus:ring-bf-green-800 focus:border-transparent transition-all ${
                          errors.name ? "border-red-400 ring-1 ring-red-100" : "border-bf-neutral-200"
                        }`}
                        placeholder="Ravi Kumar"
                      />
                      {errors.name && (
                        <p role="alert" aria-live="polite" className="text-xs text-red-500 mt-1">
                          {errors.name.message}
                        </p>
                      )}
                    </div>

                    {/* Phone */}
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-bf-neutral-700 mb-1.5">
                        Phone
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        autoComplete="tel"
                        {...register("phone")}
                        className={`w-full h-11 px-4 rounded-xl border text-sm bg-white text-bf-neutral-950 placeholder:text-bf-neutral-400 focus:outline-none focus:ring-2 focus:ring-bf-green-800 focus:border-transparent transition-all ${
                          errors.phone ? "border-red-400 ring-1 ring-red-100" : "border-bf-neutral-200"
                        }`}
                        placeholder="98765 43210"
                      />
                      {errors.phone && (
                        <p role="alert" aria-live="polite" className="text-xs text-red-500 mt-1">
                          {errors.phone.message}
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-bf-neutral-700 mb-1.5">
                        Email
                      </label>
                      <input
                        id="email"
                        type="email"
                        autoComplete="email"
                        {...register("email")}
                        className={`w-full h-11 px-4 rounded-xl border text-sm bg-white text-bf-neutral-950 placeholder:text-bf-neutral-400 focus:outline-none focus:ring-2 focus:ring-bf-green-800 focus:border-transparent transition-all ${
                          errors.email ? "border-red-400 ring-1 ring-red-100" : "border-bf-neutral-200"
                        }`}
                        placeholder="ravi@email.com"
                      />
                      {errors.email && (
                        <p role="alert" aria-live="polite" className="text-xs text-red-500 mt-1">
                          {errors.email.message}
                        </p>
                      )}
                    </div>

                    {/* Address */}
                    <div className="sm:col-span-2">
                      <label htmlFor="address" className="block text-sm font-medium text-bf-neutral-700 mb-1.5">
                        Delivery address
                      </label>
                      <input
                        id="address"
                        type="text"
                        autoComplete="street-address"
                        {...register("address")}
                        className={`w-full h-11 px-4 rounded-xl border text-sm bg-white text-bf-neutral-950 placeholder:text-bf-neutral-400 focus:outline-none focus:ring-2 focus:ring-bf-green-800 focus:border-transparent transition-all ${
                          errors.address ? "border-red-400 ring-1 ring-red-100" : "border-bf-neutral-200"
                        }`}
                        placeholder="Flat 4B, Shanti Nagar, MG Road"
                      />
                      {errors.address && (
                        <p role="alert" aria-live="polite" className="text-xs text-red-500 mt-1">
                          {errors.address.message}
                        </p>
                      )}
                    </div>

                    {/* City */}
                    <div>
                      <label htmlFor="city" className="block text-sm font-medium text-bf-neutral-700 mb-1.5">
                        City
                      </label>
                      <input
                        id="city"
                        type="text"
                        autoComplete="address-level2"
                        {...register("city")}
                        className={`w-full h-11 px-4 rounded-xl border text-sm bg-white text-bf-neutral-950 placeholder:text-bf-neutral-400 focus:outline-none focus:ring-2 focus:ring-bf-green-800 focus:border-transparent transition-all ${
                          errors.city ? "border-red-400 ring-1 ring-red-100" : "border-bf-neutral-200"
                        }`}
                        placeholder="Jodhpur"
                      />
                      {errors.city && (
                        <p role="alert" aria-live="polite" className="text-xs text-red-500 mt-1">
                          {errors.city.message}
                        </p>
                      )}
                    </div>

                    {/* State */}
                    <div>
                      <label htmlFor="state" className="block text-sm font-medium text-bf-neutral-700 mb-1.5">
                        State
                      </label>
                      <select
                        id="state"
                        autoComplete="address-level1"
                        {...register("state")}
                        className={`w-full h-11 px-4 rounded-xl border text-sm bg-white text-bf-neutral-950 focus:outline-none focus:ring-2 focus:ring-bf-green-800 focus:border-transparent transition-all ${
                          errors.state ? "border-red-400 ring-1 ring-red-100" : "border-bf-neutral-200"
                        }`}
                      >
                        <option value="">Select state</option>
                        {INDIAN_STATES.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                      {errors.state && (
                        <p role="alert" aria-live="polite" className="text-xs text-red-500 mt-1">
                          {errors.state.message}
                        </p>
                      )}
                    </div>

                    {/* Pincode */}
                    <div>
                      <label htmlFor="pincode" className="block text-sm font-medium text-bf-neutral-700 mb-1.5">
                        Pincode
                      </label>
                      <input
                        id="pincode"
                        type="text"
                        inputMode="numeric"
                        maxLength={6}
                        autoComplete="postal-code"
                        {...register("pincode")}
                        className={`w-full h-11 px-4 rounded-xl border text-sm bg-white text-bf-neutral-950 placeholder:text-bf-neutral-400 focus:outline-none focus:ring-2 focus:ring-bf-green-800 focus:border-transparent transition-all ${
                          errors.pincode ? "border-red-400 ring-1 ring-red-100" : "border-bf-neutral-200"
                        }`}
                        placeholder="342001"
                      />
                      {errors.pincode && (
                        <p role="alert" aria-live="polite" className="text-xs text-red-500 mt-1">
                          {errors.pincode.message}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Submit */}
                  <motion.button
                    type="submit"
                    disabled={processing}
                    whileHover={{ scale: 1.012 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ duration: 0.15, ease: [0.4, 0, 0.2, 1] }}
                    className="w-full h-14 rounded-2xl bg-bf-green-800 text-white font-bold text-base hover:bg-bf-green-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
                  >
                    {processing ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" aria-hidden="true" />
                        Processing…
                      </>
                    ) : (
                      <>Pay {formatPrice(totalAmount)}</>
                    )}
                  </motion.button>

                  <div className="flex items-center justify-center gap-2 text-xs text-bf-neutral-400">
                    <Shield size={12} className="text-bf-green-800" aria-hidden="true" />
                    Secured by Razorpay · 256-bit SSL · Delivered in 3–7 business days
                  </div>
                </form>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
