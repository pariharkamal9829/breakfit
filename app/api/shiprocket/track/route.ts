import { NextRequest, NextResponse } from "next/server"

export const dynamic = "force-dynamic"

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

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const awbCode = searchParams.get("awb")

    if (!awbCode || !/^\d{6,15}$/.test(awbCode)) {
      return NextResponse.json({ error: "AWB code required" }, { status: 400 })
    }

    const token = await getShiprocketToken()

    const res = await fetch(
      `${process.env.SHIPROCKET_API_URL}/courier/track/awb/${awbCode}`,
      { headers: { Authorization: `Bearer ${token}` } }
    )

    if (!res.ok) {
      return NextResponse.json({ error: "No tracking found" }, { status: 404 })
    }

    const data = await res.json()
    return NextResponse.json(data)
  } catch (error) {
    console.error("[shiprocket/track] error:", error)
    return NextResponse.json({ error: "Failed to track shipment" }, { status: 500 })
  }
}
