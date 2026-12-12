import { NextRequest, NextResponse } from "next/server"
import { createClient } from "@supabase/supabase-js"
import { z } from "zod"

const bodySchema = z.object({
  orderId: z.string().min(1),
})

function getSupabaseAdmin() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  )
}

async function getShiprocketToken(): Promise<string> {
  const res = await fetch(`${process.env.SHIPROCKET_API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: process.env.SHIPROCKET_EMAIL!,
      password: process.env.SHIPROCKET_PASSWORD!,
    }),
  })
  if (!res.ok) throw new Error("Shiprocket auth failed")
  const data = await res.json()
  return data.token
}

export async function POST(req: NextRequest) {
  try {
    const parsed = bodySchema.safeParse(await req.json())
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid request" }, { status: 400 })
    }
    const { orderId } = parsed.data

    const supabase = getSupabaseAdmin()

    const { data: order, error: orderError } = await supabase
      .from("orders")
      .select(`
        *,
        order_items (
          quantity,
          price,
          products (name, weight)
        )
      `)
      .eq("id", orderId)
      .single()

    if (orderError || !order) {
      return NextResponse.json({ error: "Invalid order" }, { status: 400 })
    }
    if (order.payment_status !== "success") {
      return NextResponse.json({ error: "Order not paid" }, { status: 400 })
    }

    const token = await getShiprocketToken()

    interface OrderItemRow {
      quantity: number
      price: number
      products: { name: string; weight: string | null }
    }

    const shiprocketOrder = {
      order_id: order.order_id,
      order_date: new Date().toISOString().split("T")[0],
      billing_customer_name: order.customer_name,
      billing_address: order.shipping_address,
      billing_city: order.shipping_city,
      billing_pincode: order.shipping_pincode,
      billing_state: order.shipping_state,
      billing_country: "India",
      billing_email: order.customer_email,
      billing_phone: order.customer_phone,
      shipping_is_billing: true,
      order_items: (order.order_items as OrderItemRow[]).map((item) => ({
        name: item.products.name,
        sku: `BF-${item.products.name.replace(/\s/g, "-").toUpperCase()}`,
        units: item.quantity,
        selling_price: item.price,
      })),
      payment_method: "Prepaid",
      sub_total: order.total_amount,
      length: 20,
      breadth: 15,
      height: 10,
      weight: 0.5,
    }

    const shipRes = await fetch(`${process.env.SHIPROCKET_API_URL}/orders/create/adhoc`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(shiprocketOrder),
    })

    const shipData = await shipRes.json()

    if (shipData.order_id) {
      await supabase
        .from("orders")
        .update({
          shiprocket_order_id: shipData.order_id.toString(),
          awb_code: shipData.shipment_id?.toString(),
        })
        .eq("id", orderId)

      await supabase.from("shipments").insert({
        order_id: orderId,
        awb_code: shipData.shipment_id?.toString(),
        courier_name: "Shiprocket",
        tracking_url: `https://shiprocket.co/tracking/${shipData.shipment_id}`,
        current_status: "Order Placed",
      })

      return NextResponse.json({ success: true, awbCode: shipData.shipment_id })
    }

    console.error("[shiprocket/create-order] API rejected:", shipData)
    return NextResponse.json({ error: "Failed to create shipment" }, { status: 500 })
  } catch (error) {
    console.error("[shiprocket/create-order] error:", error)
    return NextResponse.json({ error: "Failed to create shipment" }, { status: 500 })
  }
}
