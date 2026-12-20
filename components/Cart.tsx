"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { X, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react"
import { useCart } from "@/lib/cart-context"
import { toast } from "sonner"

export function Cart() {
  const [isOpen, setIsOpen] = useState(false)
  const { items, removeItem, updateQuantity, clearCart, itemCount, subtotal, discount, total } = useCart()

  // Auto-open when item added
  const [prevCount, setPrevCount] = useState(0)
  useEffect(() => {
    if (itemCount > prevCount) setIsOpen(true)
    setPrevCount(itemCount)
  }, [itemCount]) // eslint-disable-line

  const handleOrder = () => {
    if (!items.length) return toast.error("Cart is empty")
    let msg = "Hi BreakFit! I want to order:\n\n"
    items.forEach((it, i) => {
      msg += `${i + 1}. ${it.product.name} (${it.variant.label})`
      if (it.quantity > 1) msg += ` x${it.quantity}`
      msg += ` - Rs.${it.variant.price * it.quantity}\n`
    })
    msg += `\nTotal: Rs.${total.toFixed(2)}`
    window.open(`https://wa.me/918237619015?text=${encodeURIComponent(msg)}`, "_blank")
    clearCart()
    setIsOpen(false)
    toast.success("Opening WhatsApp...")
  }

  return (
    <>
      {/* Cart icon button */}
      <button
        onClick={() => setIsOpen(true)}
        style={{
          position: "relative",
          width: 40, height: 40,
          background: "none", border: "none",
          cursor: "pointer", color: "#fff",
          display: "flex", alignItems: "center", justifyContent: "center",
          borderRadius: "50%",
        }}
      >
        <ShoppingBag size={20} />
        {itemCount > 0 && (
          <span style={{
            position: "absolute", top: -4, right: -4,
            width: 20, height: 20, borderRadius: "50%",
            background: "#39FF14", color: "#000",
            fontSize: 10, fontWeight: 800,
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            {itemCount}
          </span>
        )}
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.75)", zIndex: 9998 }}
            />

            {/* Cart drawer */}
            <motion.div
              initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              style={{
                position: "fixed",
                top: 0, right: 0, bottom: 0,
                width: "420px",
                maxWidth: "100vw",
                zIndex: 9999,
                background: "#111111",
                borderLeft: "1px solid #2a2a2a",
                display: "flex",
                flexDirection: "column",
              }}
            >
              {/* Header */}
              <div style={{
                padding: "20px 24px",
                borderBottom: "1px solid #222",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexShrink: 0,
                background: "#111111",
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: "50%",
                    background: "rgba(57,255,20,0.12)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    <ShoppingBag size={18} color="#39FF14" />
                  </div>
                  <div>
                    <p style={{ margin: 0, fontSize: 18, fontWeight: 700, color: "#ffffff" }}>Your Cart</p>
                    <p style={{ margin: 0, fontSize: 12, color: "rgba(255,255,255,0.45)" }}>
                      {itemCount} {itemCount === 1 ? "item" : "items"}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  style={{
                    background: "none", border: "none", cursor: "pointer",
                    color: "rgba(255,255,255,0.5)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    width: 36, height: 36, borderRadius: "50%",
                  }}
                >
                  <X size={20} />
                </button>
              </div>

              {/* Items list — scrollable middle section */}
              <div style={{
                flexGrow: 1,
                overflowY: "auto",
                padding: "16px 20px",
                display: "flex",
                flexDirection: "column",
                gap: 12,
                background: "#111111",
              }}>
                {items.length === 0 ? (
                  <div style={{
                    display: "flex", flexDirection: "column",
                    alignItems: "center", justifyContent: "center",
                    height: "100%", textAlign: "center", padding: "40px 20px",
                  }}>
                    <ShoppingBag size={48} color="rgba(255,255,255,0.1)" />
                    <p style={{ color: "#fff", fontSize: 16, fontWeight: 600, marginTop: 16, marginBottom: 4 }}>
                      Cart is empty
                    </p>
                    <p style={{ color: "rgba(255,255,255,0.35)", fontSize: 13, margin: 0 }}>
                      Add products to get started
                    </p>
                  </div>
                ) : (
                  items.map((item) => (
                    <div
                      key={item.variant.sku}
                      style={{
                        display: "flex",
                        gap: 14,
                        padding: "14px 16px",
                        borderRadius: 16,
                        background: "#1a1a1a",
                        border: "1px solid #2a2a2a",
                      }}
                    >
                      {/* Product Image */}
                      <div style={{
                        width: 80, height: 80,
                        flexShrink: 0,
                        borderRadius: 10,
                        background: "#000",
                        position: "relative",
                        overflow: "hidden",
                      }}>
                        <Image
                          src={item.product.images[0]}
                          alt={item.product.name}
                          fill
                          sizes="80px"
                          style={{ objectFit: "contain", padding: "6px" }}
                        />
                      </div>

                      {/* Product Details */}
                      <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 4 }}>

                        {/* Name + Remove */}
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
                          <p style={{ margin: 0, fontSize: 14, fontWeight: 700, color: "#ffffff", lineHeight: "1.3" }}>
                            {item.product.name}
                          </p>
                          <button
                            onClick={() => removeItem(item.variant.sku)}
                            style={{
                              background: "none", border: "none", cursor: "pointer",
                              color: "#ff5555", flexShrink: 0, padding: 2,
                            }}
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>

                        {/* Variant */}
                        <p style={{ margin: 0, fontSize: 12, color: "rgba(255,255,255,0.4)" }}>
                          {item.variant.label}
                        </p>

                        {/* Price */}
                        <p style={{ margin: 0, fontSize: 13, color: "#39FF14", fontWeight: 600 }}>
                          ₹{item.variant.price} &times; {item.quantity} = ₹{item.variant.price * item.quantity}
                        </p>

                        {/* Qty +/- */}
                        <div style={{
                          display: "inline-flex", alignItems: "center", marginTop: 6,
                          border: "1px solid #333", borderRadius: 8, overflow: "hidden",
                          alignSelf: "flex-start",
                        }}>
                          <button
                            onClick={() => updateQuantity(item.variant.sku, item.quantity - 1)}
                            style={{
                              width: 34, height: 32, background: "#222", border: "none",
                              color: "#fff", cursor: "pointer",
                              display: "flex", alignItems: "center", justifyContent: "center",
                            }}
                          >
                            <Minus size={13} />
                          </button>
                          <span style={{
                            width: 36, height: 32,
                            display: "flex", alignItems: "center", justifyContent: "center",
                            fontSize: 14, fontWeight: 700, color: "#fff", background: "#1a1a1a",
                          }}>
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.variant.sku, item.quantity + 1)}
                            style={{
                              width: 34, height: 32, background: "#222", border: "none",
                              color: "#fff", cursor: "pointer",
                              display: "flex", alignItems: "center", justifyContent: "center",
                            }}
                          >
                            <Plus size={13} />
                          </button>
                        </div>

                      </div>
                    </div>
                  ))
                )}

                {/* Clear all */}
                {items.length > 0 && (
                  <button
                    onClick={() => { clearCart(); toast.success("Cart cleared") }}
                    style={{
                      background: "none", border: "none", cursor: "pointer",
                      color: "rgba(255,80,80,0.5)", fontSize: 12,
                      padding: "8px 0", textAlign: "center",
                    }}
                  >
                    Clear all items
                  </button>
                )}
              </div>

              {/* Footer — totals + CTA */}
              {items.length > 0 && (
                <div style={{
                  padding: "16px 20px",
                  borderTop: "1px solid #222",
                  background: "#111111",
                  flexShrink: 0,
                  display: "flex",
                  flexDirection: "column",
                  gap: 12,
                }}>
                  {/* Breakdown */}
                  <div style={{
                    background: "#1a1a1a",
                    border: "1px solid #2a2a2a",
                    borderRadius: 12,
                    padding: "12px 16px",
                    display: "flex",
                    flexDirection: "column",
                    gap: 8,
                  }}>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <span style={{ fontSize: 13, color: "rgba(255,255,255,0.5)" }}>Items ({itemCount})</span>
                      <span style={{ fontSize: 13, fontWeight: 600, color: "#fff" }}>₹{subtotal}</span>
                    </div>
                    {discount > 0 && (
                      <div style={{ display: "flex", justifyContent: "space-between" }}>
                        <span style={{ fontSize: 13, color: "#39FF14" }}>Discount</span>
                        <span style={{ fontSize: 13, fontWeight: 600, color: "#39FF14" }}>-₹{discount.toFixed(2)}</span>
                      </div>
                    )}
                    <div style={{
                      display: "flex", justifyContent: "space-between",
                      paddingTop: 10, borderTop: "1px solid #2a2a2a",
                    }}>
                      <span style={{ fontSize: 17, fontWeight: 700, color: "#fff" }}>Total</span>
                      <span style={{ fontSize: 22, fontWeight: 800, color: "#39FF14" }}>₹{total.toFixed(2)}</span>
                    </div>
                  </div>

                  {/* WhatsApp button */}
                  <button
                    onClick={handleOrder}
                    style={{
                      width: "100%", height: 50,
                      background: "#39FF14", border: "none", borderRadius: 12,
                      fontSize: 15, fontWeight: 700, color: "#000",
                      cursor: "pointer",
                      display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
                    }}
                  >
                    <svg width="20" height="20" fill="#000" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                    </svg>
                    Complete Order on WhatsApp
                  </button>

                  <p style={{ margin: 0, textAlign: "center", fontSize: 11, color: "rgba(255,255,255,0.25)" }}>
                    Free delivery on orders ₹500+
                  </p>
                </div>
              )}

            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
