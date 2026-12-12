# BreakFit Next.js E-commerce

Modern, full-stack e-commerce platform built with Next.js 14, React, Supabase, Razorpay, and Shiprocket.

## Tech Stack

- **Framework:** Next.js 14 (App Router) + TypeScript
- **UI:** Tailwind CSS + shadcn/ui + Framer Motion
- **3D Graphics:** React Three Fiber + Three.js
- **Backend:** Supabase (Database, Auth, Storage)
- **Payments:** Razorpay
- **Shipping:** Shiprocket API
- **Deployment:** Vercel (frontend) + Supabase (backend)

## Features

- ✅ Animated homepage with 3D hero
- ✅ Product catalog with detailed pages
- ✅ Razorpay checkout integration
- ✅ Order tracking with Shiprocket
- ✅ Legal pages (Privacy, Terms, Shipping, Returns)
- ✅ Mobile-responsive design
- ✅ SEO optimized
- ✅ No cart system — direct checkout

## Setup Instructions

### 1. Install Dependencies

```bash
cd breakfit-next
npm install
```

### 2. Supabase Setup

1. Create a free account at [supabase.com](https://supabase.com)
2. Create a new project
3. Go to SQL Editor and run the schema from `supabase/schema.sql`
4. Copy your project URL and anon key from Settings → API

### 3. Razorpay Setup

1. Sign up at [razorpay.com](https://razorpay.com)
2. Get your API keys from Settings → API Keys
3. Use **Test Mode** for development

### 4. Shiprocket Setup

1. Register at [shiprocket.in](https://shiprocket.in)
2. Get API credentials from Settings → API
3. Test with their sandbox environment first

### 5. Environment Variables

Create `.env.local` file:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# Razorpay
NEXT_PUBLIC_RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret

# Shiprocket
SHIPROCKET_EMAIL=your_shiprocket_email
SHIPROCKET_PASSWORD=your_shiprocket_password
SHIPROCKET_API_URL=https://apiv2.shiprocket.in/v1/external

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
WHATSAPP_BUSINESS_NUMBER=919887494512
```

### 6. Add Razorpay Script

Add this to `app/layout.tsx` before `</body>`:

```tsx
<Script src="https://checkout.razorpay.com/v1/checkout.js" />
```

### 7. Product Images

Replace placeholder images in `lib/products.ts` with real BreakFit photos:
- Muesli: Use owner's Google TBN URL
- Protein Beans: Add real green pouch image to `public/images/protein-beans.jpg`
- Honey: Add real jar image to `public/images/honey.jpg`

### 8. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Deployment

### Vercel Deployment

```bash
npm install -g vercel
vercel login
vercel
```

Add all environment variables in Vercel dashboard.

### Supabase Production

Your Supabase project is already production-ready. Just update the URLs in Vercel env vars.

## Project Structure

```
breakfit-next/
├── app/
│   ├── api/              # API routes (Razorpay, Shiprocket)
│   ├── products/         # Product pages
│   ├── orders/           # Order details
│   ├── track-order/      # Shipment tracking
│   ├── privacy/          # Legal pages
│   ├── terms/
│   ├── shipping/
│   ├── returns/
│   ├── layout.tsx        # Root layout
│   ├── page.tsx          # Homepage
│   └── globals.css       # Global styles
├── components/
│   ├── ui/               # shadcn/ui components
│   ├── layout/           # Header, Footer
│   ├── Hero3D.tsx        # 3D hero animation
│   └── CheckoutModal.tsx # Checkout flow
├── lib/
│   ├── supabase.ts       # Supabase client & types
│   ├── products.ts       # Product data
│   └── utils.ts          # Helper functions
├── supabase/
│   └── schema.sql        # Database schema
└── public/
    └── images/           # Product images
```

## TODO

- [ ] Add more product images
- [ ] Set up email notifications
- [ ] Add admin dashboard
- [ ] Implement inventory management
- [ ] Add customer reviews

## Support

### Customer Support
- **Email:** info@awspartnerx.cloud
- **WhatsApp:** [+91 98874 94512](https://wa.me/919887494512)
- **Location:** Jodhpur, Rajasthan, India

### Developer Support
Built by **Kamlesh Parih / AWS Partner X**

**Hire me:**
- [Fiverr Profile](https://www.fiverr.com/sellers/kamleshparih253/)
- [Upwork Profile](https://www.upwork.com/freelancers/~01379dfda6446536db)
- [LinkedIn](https://www.linkedin.com/company/aws-partner-x/)

---

✨ Built with Next.js 14, React, Supabase, Razorpay & Shiprocket

