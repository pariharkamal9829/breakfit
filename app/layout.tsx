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
  metadataBase: new URL("https://breakfit.netlify.app"),
  title: { default: "BreakFit — Real Food, No Shortcuts", template: "%s | BreakFit" },
  description: "Protein Beans ₹50 · Crunchy Muesli ₹70. FSSAI certified Lic. 21526001001336. Handcrafted healthy snacks. Ships pan-India from Mumbai.",
  keywords: ["healthy snacks india", "protein beans india", "crunchy muesli", "FSSAI certified snacks", "breakfit", "healthy food mumbai", "plant protein snack"],
  authors: [{ name: "BreakFit" }],
  icons: { icon: "/images/break-fit-leaf.png", apple: "/images/break-fit-leaf.png" },
  openGraph: {
    title: "BreakFit — Real Food, No Shortcuts",
    description: "Protein Beans 12.66g protein ₹50 · Crunchy Muesli ₹70. FSSAI certified. Ships pan-India.",
    type: "website", locale: "en_IN", siteName: "BreakFit",
    images: [{ url: "/images/break-fit-logo.png", width: 400, height: 400, alt: "BreakFit" }],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: "https://breakfit.in" },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;0,9..40,800;0,9..40,900;1,9..40,400&family=Syne:wght@700;800&display=swap" rel="stylesheet" />
        <link rel="preload" href="/images/break-fit-logo.png" as="image" />
      </head>
      <body>
        <noscript>
          <iframe src="https://www.googletagmanager.com/ns.html?id=GTM-T6GCK6H8" height="0" width="0" style={{ display: "none", visibility: "hidden" }} />
        </noscript>
        <CartProvider>
          <PageLoader />
          <Header />
          <main className="min-h-screen">{children}</main>
          <Footer />
          <WAFloat />
          <Toaster position="bottom-right" richColors />
        </CartProvider>
        <Script id="gtm" strategy="afterInteractive">{`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-T6GCK6H8');`}</Script>
      </body>
    </html>
  )
}
