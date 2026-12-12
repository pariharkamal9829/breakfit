import { NextRequest, NextResponse } from "next/server"
import Razorpay from "razorpay"
import { createClient } from "@supabase/supabase-js"
import { z } from "zod"
import { generateOrderId } from "@/lib/utils"

export const dynamic = "force-dynamic"

const bodySchema = z.object({
  amount: z.number().int().positive(),
  productId: z.string().min(1),
  quantity: z.number().int().min(1).max(10),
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
    const { amount, productId, quantity } = parsed.data

    const razorpay = new Razorpay({
      key_id: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID!,
      key_secret: process.env.RAZORPAY_KEY_SECRET!,
    })

    const razorpayOrder = await razorpay.orders.create({
      amount: amount * 100, // paise
      currency: "INR",
      receipt: generateOrderId(),
    })

    const supabase = getSupabaseAdmin()

    const { data: order, error } = await supabase
      .from("orders")
      .insert({
        order_id: razorpayOrder.receipt,
        razorpay_order_id: razorpayOrder.id,
        total_amount: amount,
        payment_status: "pending",
        order_status: "pending",
      })
      .select()
      .single()

    if (error) throw error

    await supabase.from("order_items").insert({
      order_id: order.id,
      product_id: productId,
      quantity,
      price: Math.round(amount / quantity),
    })

    return NextResponse.json({
      orderId: order.id,
      razorpayOrderId: razorpayOrder.id,
    })
  } catch (error) {
    console.error("[razorpay/create-order] error:", error)
    return NextResponse.json({ error: "Failed to create order" }, { status: 500 })
  }
}
