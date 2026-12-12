import { NextRequest, NextResponse } from "next/server"
import crypto from "crypto"
import { createClient } from "@supabase/supabase-js"
import { z } from "zod"

const bodySchema = z.object({
  orderId: z.string().min(1),
  razorpayPaymentId: z.string().min(1),
  razorpaySignature: z.string().min(1),
  customerData: z.object({
    name: z.string().min(2),
    email: z.string().email(),
    phone: z.string().regex(/^(\+91)?[6-9]\d{9}$/),
    address: z.string().min(5),
    city: z.string().min(2),
    state: z.string().min(2),
    pincode: z.string().regex(/^\d{6}$/),
  }),
})

function getSupabaseAdmin() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  )
}

export async function POST(req: NextRequest) {
  try {
    const parsed = bodySchema.safeParse(await req.json())
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid request" }, { status: 400 })
    }
    const { orderId, razorpayPaymentId, razorpaySignature, customerData } = parsed.data

    const supabase = getSupabaseAdmin()

    const { data: order } = await supabase
      .from("orders")
      .select("razorpay_order_id")
      .eq("id", orderId)
      .single()

    if (!order) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 })
    }

    const generatedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET!)
      .update(`${order.razorpay_order_id}|${razorpayPaymentId}`)
      .digest("hex")

    if (generatedSignature !== razorpaySignature) {
      return NextResponse.json({ error: "Invalid signature" }, { status: 400 })
    }

    // Only reached after verified signature
    await supabase
      .from("orders")
      .update({
        razorpay_payment_id: razorpayPaymentId,
        payment_status: "success",
        order_status: "confirmed",
        customer_name: customerData.name,
        customer_email: customerData.email,
        customer_phone: customerData.phone,
        shipping_address: customerData.address,
        shipping_city: customerData.city,
        shipping_state: customerData.state,
        shipping_pincode: customerData.pincode,
      })
      .eq("id", orderId)

    // Shiprocket async — never blocks this response
    fetch(`${process.env.NEXT_PUBLIC_APP_URL}/api/shiprocket/create-order`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ orderId }),
    }).catch((err) => console.error("[shiprocket/async] error:", err))

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[razorpay/verify-payment] error:", error)
    return NextResponse.json({ error: "Payment verification failed" }, { status: 500 })
  }
}
