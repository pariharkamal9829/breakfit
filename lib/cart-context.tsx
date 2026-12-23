"use client"

import React, { createContext, useContext, useState, useRef, useEffect } from "react"
import { BreakFitProduct } from "./products"

export interface CartItem {
  product: BreakFitProduct
  variant: { label: string; price: number; qty: number; sku: string }
  quantity: number
}

interface CartContextType {
  items: CartItem[]
  addItem: (product: BreakFitProduct, variantIdx: number, qty: number) => void
  removeItem: (sku: string) => void
  updateQuantity: (sku: string, qty: number) => void
  clearCart: () => void
  itemCount: number
  subtotal: number
  discount: number
  total: number
  capturedPhone: string
  setPhone: (p: string) => void
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems]           = useState<CartItem[]>([])
  const [capturedPhone, setCaptured] = useState("")
  const sessionId = useRef(`bf_${Date.now()}_${Math.random().toString(36).slice(2)}`)
  const abandonRef = useRef<NodeJS.Timeout | null>(null)

  // ── Abandonment save (only runs if Supabase keys are real) ──
  const trySaveAbandoned = (cartItems: CartItem[], phone: string) => {
    if (cartItems.length === 0) return
    if (abandonRef.current) clearTimeout(abandonRef.current)
    abandonRef.current = setTimeout(async () => {
      try {
        const url  = process.env.NEXT_PUBLIC_SUPABASE_URL
        const key  = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
        if (!url || url.includes("placeholder")) return   // skip if not configured
        await fetch(`${url}/rest/v1/abandoned_carts`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "apikey": key!,
            "Authorization": `Bearer ${key}`,
            "Prefer": "resolution=merge-duplicates",
          },
          body: JSON.stringify({
            session_id: sessionId.current,
            phone: phone || null,
            items: cartItems.map(i => ({
              name: i.product.name, variant: i.variant.label,
              qty: i.quantity, price: i.variant.price,
            })),
            total: cartItems.reduce((s, i) => s + i.variant.price * i.quantity, 0),
            status: "abandoned",
          }),
        })
      } catch { /* silent — never break cart */ }
    }, 15 * 60 * 1000) // 15 min
  }

  useEffect(() => () => { if (abandonRef.current) clearTimeout(abandonRef.current) }, [])

  // ── Actions ──────────────────────────────────────────────
  const addItem = (product: BreakFitProduct, variantIdx: number, qty: number) => {
    const variant = product.variants[variantIdx]
    setItems(prev => {
      const idx = prev.findIndex(i => i.variant.sku === variant.sku)
      const next = idx > -1
        ? prev.map((i, n) => n === idx ? { ...i, quantity: i.quantity + qty } : i)
        : [...prev, { product, variant, quantity: qty }]
      trySaveAbandoned(next, capturedPhone)
      return next
    })
  }

  const removeItem = (sku: string) =>
    setItems(prev => { const n = prev.filter(i => i.variant.sku !== sku); trySaveAbandoned(n, capturedPhone); return n })

  const updateQuantity = (sku: string, qty: number) => {
    if (qty <= 0) { removeItem(sku); return }
    setItems(prev => { const n = prev.map(i => i.variant.sku === sku ? { ...i, quantity: qty } : i); trySaveAbandoned(n, capturedPhone); return n })
  }

  const clearCart = () => {
    setItems([])
    if (abandonRef.current) clearTimeout(abandonRef.current)
  }

  const setPhone = (p: string) => { setCaptured(p); trySaveAbandoned(items, p) }

  const itemCount = items.reduce((s, i) => s + i.quantity, 0)
  const subtotal  = items.reduce((s, i) => s + i.variant.price * i.quantity, 0)
  const discount  = 0   // Applied externally via coupon
  const total     = subtotal - discount

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, updateQuantity, clearCart, itemCount, subtotal, discount, total, capturedPhone, setPhone }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error("useCart must be used within CartProvider")
  return ctx
}
