import type { Metadata } from "next"
import Script from "next/script"
import "./globals.css"
import { Toaster } from "sonner"
import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"
import { WAFloat } from "@/components/WAFloat"
import { PageLoader } from "@/components/PageLoader"
import { CartProvider } from "@/lib/cart-context"

export const metadata: Metadata = {
  metadataBase: new URL('https://breakfit.netlify.app'),
  title: {
    default: "BreakFit — Real Food, No Shortcuts",
    template: "%s | BreakFit",
  },
  description:
    "Protein Beans ₹50 · Muesli ₹70 · Raw Honey ₹499. FSSAI certified Lic. 21526001001336. Handcrafted healthy snacks. Ships pan-India from Mumbai, Maharashtra.",
  keywords: [
    "healthy snacks india",
    "protein beans india",
    "muesli no added sugar",
    "raw honey india",
    "FSSAI certified snacks",
    "breakfit",
    "healthy food mumbai",
    "plant protein snack",
    "breakfast muesli india",
    "12.66g protein beans",
  ],
  authors: [{ name: "BreakFit" }],
  creator: "BreakFit",
  publisher: "BreakFit",
  icons: {
    icon: "/images/break-fit-leaf.png",
    apple: "/images/break-fit-leaf.png",
    shortcut: "/images/break-fit-leaf.png",
  },
  openGraph: {
    title: "BreakFit — Real Food, No Shortcuts",
    description:
      "Protein Beans 12.66g protein ₹50 · Muesli no added sugar ₹70 · Raw Honey ₹499. FSSAI certified. Ships pan-India.",
    type: "website",
    locale: "en_IN",
    siteName: "BreakFit",
    images: [
      {
        url: "/images/break-fit-logo.png",
        width: 400,
        height: 400,
        alt: "BreakFit — Healthy Snacks",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BreakFit — Real Food, No Shortcuts",
    description: "Protein Beans 12.66g protein · Muesli no sugar · Raw Honey. FSSAI certified. Ships pan-India.",
    images: ["/images/break-fit-logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  alternates: {
    canonical: "https://breakfit.in",
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;0,9..40,800;0,9..40,900;1,9..40,400&family=Syne:wght@700;800&display=swap"
          rel="stylesheet"
        />
        <link rel="preload" href="/images/break-fit-logo.png" as="image" />
        <link rel="dns-prefetch" href="https://wa.me" />
      </head>
      <body>
        <CartProvider>
          <PageLoader />
          <Header />
          <main className="min-h-screen">
            {children}
          </main>
          <Footer />
          <WAFloat />
          <Toaster position="bottom-right" richColors />
        </CartProvider>
        <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />
      </body>
    </html>
  )
}
