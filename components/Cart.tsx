"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import { createPortal } from "react-dom"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { X, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react"
import { useCart } from "@/lib/cart-context"
import { toast } from "sonner"

const WA_SVG = () => <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>

export function Cart() {
  const [open, setOpen]       = useState(false)
  const [phone, setPhone]     = useState("")
  const [step, setStep]       = useState<"cart"|"phone">("cart")
  const [mounted, setMounted] = useState(false)
  const prevCount             = useRef(0)
  const { items, removeItem, updateQuantity, clearCart, itemCount, subtotal, total, setPhone: savePhone } = useCart()

  useEffect(() => { setMounted(true) }, [])
  useEffect(() => { if (itemCount > prevCount.current) setOpen(true); prevCount.current = itemCount }, [itemCount])
  useEffect(() => { if (!open) { setStep("cart"); setPhone("") } }, [open])
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; return () => { document.body.style.overflow = "" } }, [open])

  const buildMsg = useCallback(() => {
    let m = "Hi BreakFit! I want to order:\n\n"
    items.forEach((it, i) => { m += `${i+1}. ${it.product.name} (${it.variant.label})${it.quantity>1?` ×${it.quantity}`:""} — ₹${it.variant.price*it.quantity}\n` })
    m += `\nTotal: ₹${subtotal}`
    return m
  }, [items, subtotal])

  const send = (ph: string) => {
    const c = ph.replace(/\D/g,"").slice(0,10)
    if (c.length===10) savePhone(c)
    const msg = buildMsg() + (c.length===10 ? `\nMy WhatsApp: +91${c}` : "")
    window.open(`https://wa.me/918237619015?text=${encodeURIComponent(msg)}`,"_blank")
    clearCart(); setOpen(false); toast.success("Opening WhatsApp…")
  }

  // Icon — always in header
  const icon = (
    <button onClick={()=>setOpen(true)} aria-label="Open cart"
      style={{position:"relative",width:40,height:40,display:"flex",alignItems:"center",justifyContent:"center",background:"none",border:"none",cursor:"pointer",color:"#fff",borderRadius:"50%",flexShrink:0}}>
      <ShoppingBag size={20}/>
      {itemCount>0 && <span style={{position:"absolute",top:-4,right:-4,width:20,height:20,borderRadius:"50%",background:"#39FF14",color:"#000",fontSize:10,fontWeight:800,display:"flex",alignItems:"center",justifyContent:"center",pointerEvents:"none"}}>{itemCount}</span>}
    </button>
  )

  // Portal drawer — renders directly into document.body, never clipped
  const drawer = mounted ? createPortal(
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:0.2}}
            onClick={()=>setOpen(false)}
            style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.65)",backdropFilter:"blur(4px)",zIndex:99998}}
          />

          {/* Drawer */}
          <motion.div
            initial={{x:"100%"}} animate={{x:0}} exit={{x:"100%"}} transition={{duration:0.3,ease:[0.32,0.72,0,1]}}
            style={{
              position:"fixed", top:0, right:0, bottom:0,
              width:420, maxWidth:"100vw",
              zIndex:99999,
              backgroundColor:"#111111",
              borderLeft:"1px solid #2a2a2a",
              boxShadow:"-24px 0 60px rgba(0,0,0,0.6)",
              display:"grid",
              gridTemplateRows:"auto 1fr auto",
              fontFamily:"'DM Sans',system-ui,sans-serif",
            }}
          >
            {/* HEADER */}
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"18px 20px",borderBottom:"1px solid #222",backgroundColor:"#111111",flexShrink:0}}>
              <div style={{display:"flex",alignItems:"center",gap:12}}>
                <div style={{width:38,height:38,borderRadius:"50%",backgroundColor:"rgba(57,255,20,0.1)",border:"1px solid rgba(57,255,20,0.2)",display:"flex",alignItems:"center",justifyContent:"center"}}>
                  <ShoppingBag size={17} color="#39FF14"/>
                </div>
                <div>
                  <div style={{fontSize:17,fontWeight:700,color:"#ffffff"}}>Your Cart</div>
                  <div style={{fontSize:12,color:"rgba(255,255,255,0.4)",marginTop:1}}>{itemCount} {itemCount===1?"item":"items"}</div>
                </div>
              </div>
              <button onClick={()=>setOpen(false)} style={{width:34,height:34,borderRadius:"50%",backgroundColor:"rgba(255,255,255,0.07)",border:"none",cursor:"pointer",color:"rgba(255,255,255,0.6)",display:"flex",alignItems:"center",justifyContent:"center"}}>
                <X size={18}/>
              </button>
            </div>

            {/* ITEMS — grid row 2, scrollable */}
            <div style={{overflowY:"auto",padding:"14px 16px",display:"flex",flexDirection:"column",gap:12,backgroundColor:"#0d0d0d"}}>
              {items.length===0 ? (
                <div style={{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",height:"100%",minHeight:240,textAlign:"center",gap:14}}>
                  <div style={{fontSize:52}}>🛒</div>
                  <div style={{fontSize:16,fontWeight:600,color:"#fff"}}>Cart is empty</div>
                  <div style={{fontSize:13,color:"rgba(255,255,255,0.4)"}}>Add a product to get started</div>
                </div>
              ) : items.map(item => (
                <div key={item.variant.sku} style={{display:"flex",gap:14,padding:14,borderRadius:16,backgroundColor:"#1a1a1a",border:"1px solid #2a2a2a"}}>
                  {/* Product image */}
                  <div style={{width:80,height:80,borderRadius:12,backgroundColor:"#000",position:"relative",overflow:"hidden",flexShrink:0,border:"1px solid #2a2a2a"}}>
                    <Image src={item.product.images[0]} alt={item.product.name} fill sizes="80px" style={{objectFit:"contain",padding:8}}/>
                  </div>
                  {/* Info */}
                  <div style={{flex:1,minWidth:0,display:"flex",flexDirection:"column",gap:4}}>
                    {/* Name + remove */}
                    <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:6}}>
                      <div style={{fontSize:14,fontWeight:700,color:"#fff",lineHeight:1.3}}>{item.product.name}</div>
                      <button onClick={()=>removeItem(item.variant.sku)} style={{background:"none",border:"none",cursor:"pointer",color:"rgba(255,80,80,0.7)",flexShrink:0,padding:2,display:"flex",alignItems:"center"}}>
                        <Trash2 size={14}/>
                      </button>
                    </div>
                    {/* Variant */}
                    <div style={{fontSize:12,color:"rgba(255,255,255,0.4)"}}>{item.variant.label}</div>
                    {/* Price */}
                    <div style={{fontSize:13,color:"#39FF14",fontWeight:600}}>₹{item.variant.price} × {item.quantity} = ₹{item.variant.price*item.quantity}</div>
                    {/* Stepper */}
                    <div style={{display:"inline-flex",alignItems:"center",marginTop:6,border:"1px solid #333",borderRadius:10,overflow:"hidden",alignSelf:"flex-start"}}>
                      <button onClick={()=>updateQuantity(item.variant.sku,item.quantity-1)}
                        style={{width:36,height:32,backgroundColor:"#222",border:"none",color:"#fff",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}>
                        <Minus size={13}/>
                      </button>
                      <div style={{width:36,height:32,display:"flex",alignItems:"center",justifyContent:"center",fontSize:14,fontWeight:700,color:"#fff",backgroundColor:"#1a1a1a",borderLeft:"1px solid #333",borderRight:"1px solid #333"}}>
                        {item.quantity}
                      </div>
                      <button onClick={()=>updateQuantity(item.variant.sku,item.quantity+1)}
                        style={{width:36,height:32,backgroundColor:"#222",border:"none",color:"#fff",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}>
                        <Plus size={13}/>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              {items.length>0 && (
                <button onClick={()=>{clearCart();toast.success("Cart cleared")}}
                  style={{background:"none",border:"none",color:"rgba(255,80,80,0.4)",fontSize:12,cursor:"pointer",padding:"8px 0",textAlign:"center"}}>
                  Remove all items
                </button>
              )}
            </div>

            {/* FOOTER — grid row 3, always pinned */}
            {items.length>0 && (
              <div style={{borderTop:"1px solid #222",padding:"16px",backgroundColor:"#111111",display:"flex",flexDirection:"column",gap:12}}>
                <AnimatePresence mode="wait">
                  {step==="cart" ? (
                    <motion.div key="s1" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}>
                      {/* Free shipping progress */}
                      {subtotal<500 ? (
                        <div style={{marginBottom:12}}>
                          <div style={{display:"flex",justifyContent:"space-between",fontSize:11,color:"rgba(255,255,255,0.4)",marginBottom:5}}>
                            <span>Add ₹{500-subtotal} more for free delivery</span>
                            <span style={{color:"#39FF14"}}>₹{subtotal}/₹500</span>
                          </div>
                          <div style={{height:4,backgroundColor:"#222",borderRadius:4,overflow:"hidden"}}>
                            <div style={{height:"100%",width:`${Math.min(100,(subtotal/500)*100)}%`,backgroundColor:"#39FF14",borderRadius:4,transition:"width 0.4s ease"}}/>
                          </div>
                        </div>
                      ) : (
                        <div style={{marginBottom:12,padding:"8px 12px",backgroundColor:"rgba(57,255,20,0.08)",border:"1px solid rgba(57,255,20,0.2)",borderRadius:10,fontSize:12,color:"#39FF14",textAlign:"center",fontWeight:600}}>
                          🎉 You qualify for free delivery!
                        </div>
                      )}
                      {/* Total */}
                      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"12px 14px",backgroundColor:"#1a1a1a",border:"1px solid #2a2a2a",borderRadius:12,marginBottom:10}}>
                        <span style={{fontSize:16,fontWeight:700,color:"#fff"}}>Total</span>
                        <span style={{fontSize:24,fontWeight:800,color:"#39FF14"}}>₹{total}</span>
                      </div>
                      {/* Order CTA */}
                      <button onClick={()=>setStep("phone")}
                        style={{width:"100%",height:52,backgroundColor:"#39FF14",border:"none",borderRadius:14,fontSize:15,fontWeight:700,color:"#000",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:8}}>
                        <WA_SVG /> Order on WhatsApp
                      </button>
                    </motion.div>
                  ) : (
                    <motion.div key="s2" initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0}}>
                      <div style={{marginBottom:10,fontSize:13,color:"rgba(255,255,255,0.65)",textAlign:"center",lineHeight:1.5}}>
                        Share your WhatsApp number so we can confirm your order
                      </div>
                      <input
                        type="tel" value={phone} autoFocus
                        onChange={e=>setPhone(e.target.value.replace(/\D/g,"").slice(0,10))}
                        placeholder="10-digit mobile number"
                        style={{width:"100%",padding:"12px 14px",backgroundColor:"#1a1a1a",border:"1px solid #2a2a2a",borderRadius:10,color:"#fff",fontSize:14,outline:"none",fontFamily:"inherit",boxSizing:"border-box",marginBottom:10}}
                      />
                      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
                        <button onClick={()=>send("")}
                          style={{height:46,backgroundColor:"rgba(255,255,255,0.06)",border:"1px solid #2a2a2a",borderRadius:10,fontSize:13,fontWeight:600,color:"rgba(255,255,255,0.6)",cursor:"pointer"}}>
                          Skip
                        </button>
                        <button onClick={()=>send(phone)}
                          style={{height:46,backgroundColor:"#39FF14",border:"none",borderRadius:10,fontSize:13,fontWeight:700,color:"#000",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:6}}>
                          <WA_SVG /> Order Now
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>,
    document.body
  ) : null

  return <>{icon}{drawer}</>
}
