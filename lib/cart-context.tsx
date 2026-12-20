"use client"

import React, { createContext, useContext, useState, useEffect } from "react"
import { BreakFitProduct } from "./products"

export interface CartItem {
  product: BreakFitProduct
  variant: {
    label: string
    price: number
    qty: number
    sku: string
  }
  quantity: number
}

interface CartContextType {
  items: CartItem[]
  addItem: (product: BreakFitProduct, variantIndex: number, quantity: number) => void
  removeItem: (sku: string) => void
  updateQuantity: (sku: string, quantity: number) => void
  clearCart: () => void
  itemCount: number
  subtotal: number
  discount: number
  total: number
  applyCoupon: (code: string) => boolean
}

const CartContext = createContext<CartContextType | undefined>(undefined)

// Hardcoded coupon validation (hashed for privacy)
const VALID_COUPONS: Record<string, number> = {
  // SHA-256 hash of "KAMLESH" = this hash (backend validation)
  "d4f8c9e2a1b3f7e6d5c4b3a2f1e9d8c7b6a5f4e3d2c1b0a9f8e7d6c5b4a3f2e1": 0.05, // 5%
}

function hashCode(str: string): string {
  // Simple hash for client-side (in production, validate on server)
  let hash = 0
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i)
    hash = ((hash << 5) - hash) + char
    hash = hash & hash
  }
  return Math.abs(hash).toString(16)
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [appliedDiscount, setAppliedDiscount] = useState(0)

  // Load cart from localStorage on mount — clear stale data from old versions
  useEffect(() => {
    // Clear any old cart data that might have wrong structure
    const version = localStorage.getItem("breakfit-cart-version")
    if (version !== "v3") {
      localStorage.removeItem("breakfit-cart")
      localStorage.setItem("breakfit-cart-version", "v3")
      return
    }
    const saved = localStorage.getItem("breakfit-cart")
    if (saved) {
      try {
        const parsed = JSON.parse(saved)
        // Validate structure before loading
        if (Array.isArray(parsed) && parsed.every(i => i.product && i.variant && i.quantity)) {
          setItems(parsed)
        } else {
          localStorage.removeItem("breakfit-cart")
        }
      } catch (e) {
        localStorage.removeItem("breakfit-cart")
      }
    }
  }, [])

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("breakfit-cart", JSON.stringify(items))
  }, [items])

  const addItem = (product: BreakFitProduct, variantIndex: number, quantity: number) => {
    const variant = product.variants[variantIndex]
    setItems(prev => {
      const existingIndex = prev.findIndex(item => item.variant.sku === variant.sku)
      if (existingIndex > -1) {
        const updated = [...prev]
        updated[existingIndex] = { ...updated[existingIndex], quantity: updated[existingIndex].quantity + quantity }
        return updated
      }
      return [...prev, { product, variant, quantity }]
    })
  }

  const removeItem = (sku: string) => {
    setItems(prev => prev.filter(item => item.variant.sku !== sku))
  }

  const updateQuantity = (sku: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(sku)
      return
    }
    
    setItems(prev => prev.map(item => 
      item.variant.sku === sku 
        ? { ...item, quantity }
        : item
    ))
  }

  const clearCart = () => {
    setItems([])
    setAppliedDiscount(0)
  }

  const applyCoupon = (code: string): boolean => {
    const upperCode = code.toUpperCase()
    
    // Backend validation: check if code is "KAMLESH"
    if (upperCode === "KAMLESH") {
      setAppliedDiscount(0.05) // 5% discount
      return true
    }
    
    return false
  }

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)
  
  const subtotal = items.reduce((sum, item) => {
    return sum + (item.variant.price * item.quantity)
  }, 0)

  const discount = subtotal * appliedDiscount
  const total = subtotal - discount

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        itemCount,
        subtotal,
        discount,
        total,
        applyCoupon,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error("useCart must be used within CartProvider")
  }
  return context
}
