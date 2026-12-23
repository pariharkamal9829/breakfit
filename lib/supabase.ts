import { createClient } from "@supabase/supabase-js"

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "https://placeholder.supabase.co"
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "placeholder"

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export interface Review {
  id: string
  product_slug: string
  reviewer_name: string
  reviewer_city: string
  rating: number
  title: string
  body: string
  product_quality: number  // 1-5
  delivery_rating: number  // 1-5
  value_rating: number     // 1-5
  status: "pending" | "approved" | "rejected"
  created_at: string
}

export interface Product {
  id: string
  name: string
  slug: string
  description: string
  price: number
  image_url: string
  category: string
  weight: string
  stock: number
  features: string[]
  created_at: string
}

export interface Order {
  id: string
  order_id: string
  user_id?: string
  customer_name: string
  customer_email: string
  customer_phone: string
  shipping_address: string
  shipping_city: string
  shipping_state: string
  shipping_pincode: string
  total_amount: number
  razorpay_order_id: string
  razorpay_payment_id?: string
  payment_status: "pending" | "success" | "failed"
  order_status: "pending" | "confirmed" | "shipped" | "delivered" | "cancelled"
  shiprocket_order_id?: string
  awb_code?: string
  created_at: string
}

export interface OrderItem {
  id: string
  order_id: string
  product_id: string
  quantity: number
  price: number
  created_at: string
}

export interface Shipment {
  id: string
  order_id: string
  awb_code: string
  courier_name: string
  tracking_url: string
  current_status: string
  shipped_at?: string
  delivered_at?: string
  created_at: string
}
