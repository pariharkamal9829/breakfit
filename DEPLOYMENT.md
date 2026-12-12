# BreakFit Deployment Guide

Complete step-by-step guide to deploy BreakFit to production.

## Prerequisites

- [x] Node.js 18+ installed
- [x] Git installed
- [x] Supabase account
- [x] Razorpay account
- [x] Shiprocket account
- [x] Vercel account (free)

---

## Step 1: Supabase Setup

### 1.1 Create Project

1. Go to [supabase.com](https://supabase.com)
2. Click "New Project"
3. Choose organization (or create one)
4. Project name: `breakfit-production`
5. Database password: (save this securely)
6. Region: Choose closest to India (Southeast Asia)
7. Click "Create new project"

### 1.2 Run Database Schema

1. Wait for project to initialize (2-3 minutes)
2. Go to **SQL Editor** (left sidebar)
3. Click "New query"
4. Copy entire content from `supabase/schema.sql`
5. Paste and click "Run"
6. Verify: Check **Table Editor** — you should see `products`, `orders`, `order_items`, `shipments`

### 1.3 Get API Keys

1. Go to **Settings** → **API**
2. Copy these values:
   - **Project URL** (e.g., `https://xyz.supabase.co`)
   - **anon public** key
   - **service_role** key (keep this secret!)

---

## Step 2: Razorpay Setup

### 2.1 Create Account

1. Sign up at [razorpay.com](https://razorpay.com)
2. Complete KYC (required for live mode)
3. For testing: Use **Test Mode** (no KYC needed)

### 2.2 Get API Keys

1. Go to **Settings** → **API Keys**
2. Click "Generate Test Key" (or "Live Key" if KYC done)
3. Copy:
   - **Key ID** (starts with `rzp_test_` or `rzp_live_`)
   - **Key Secret** (keep this secret!)

### 2.3 Enable Payment Methods

1. Go to **Settings** → **Payment Methods**
2. Enable: UPI, Cards, Net Banking, Wallets
3. Set minimum amount: ₹1

---

## Step 3: Shiprocket Setup

### 3.1 Create Account

1. Register at [shiprocket.in](https://shiprocket.in)
2. Complete business verification
3. Add pickup address

### 3.2 Get API Credentials

1. Go to **Settings** → **API**
2. Enable API access
3. Note your:
   - Email (registered email)
   - Password (account password)
4. API URL: `https://apiv2.shiprocket.in/v1/external`

### 3.3 Test Mode

1. Use **Shiprocket's staging environment** for testing
2. Staging URL: `https://staging-express.shiprocket.in/api`

---

## Step 4: Local Testing

### 4.1 Clone & Install

```bash
cd breakfit-next
npm install
```

### 4.2 Create .env.local

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here

# Razorpay (Test Mode)
NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxx
RAZORPAY_KEY_SECRET=your_razorpay_secret_here

# Shiprocket
SHIPROCKET_EMAIL=your@email.com
SHIPROCKET_PASSWORD=your_password
SHIPROCKET_API_URL=https://apiv2.shiprocket.in/v1/external

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
WHATSAPP_BUSINESS_NUMBER=919887494512
```

### 4.3 Run Dev Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 4.4 Test Checkout Flow

1. Click "Buy Now" on any product
2. Fill checkout form
3. Use Razorpay test card:
   - **Card:** 4111 1111 1111 1111
   - **CVV:** Any 3 digits
   - **Expiry:** Any future date
4. Verify order created in Supabase

---

## Step 5: Vercel Deployment

### 5.1 Push to GitHub

```bash
git init
git add .
git commit -m "Initial BreakFit deployment"
git branch -M main
git remote add origin https://github.com/yourusername/breakfit-next.git
git push -u origin main
```

### 5.2 Deploy to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click "Import Project"
3. Select your GitHub repo
4. Framework: **Next.js** (auto-detected)
5. Click "Deploy"

### 5.3 Add Environment Variables

1. Go to Vercel dashboard → Your project
2. Go to **Settings** → **Environment Variables**
3. Add all variables from `.env.local`:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `NEXT_PUBLIC_RAZORPAY_KEY_ID`
   - `RAZORPAY_KEY_SECRET`
   - `SHIPROCKET_EMAIL`
   - `SHIPROCKET_PASSWORD`
   - `SHIPROCKET_API_URL`
   - `NEXT_PUBLIC_APP_URL` = `https://your-domain.vercel.app`
   - `WHATSAPP_BUSINESS_NUMBER` = `919887494512`
4. Click "Save"
5. Redeploy: **Deployments** → ⋯ → "Redeploy"

---

## Step 6: Custom Domain (Optional)

### 6.1 Buy Domain

- Recommended: [Namecheap](https://namecheap.com) or [GoDaddy](https://godaddy.com)
- Suggestion: `breakfit.in` or `shopbreakfit.com`

### 6.2 Add to Vercel

1. Vercel dashboard → **Settings** → **Domains**
2. Click "Add"
3. Enter your domain (e.g., `breakfit.in`)
4. Follow DNS instructions:
   - **A Record:** `76.76.21.21`
   - **CNAME:** `cname.vercel-dns.com`
5. Wait for DNS propagation (5-30 minutes)

### 6.3 Update Environment

Update `NEXT_PUBLIC_APP_URL` in Vercel to your custom domain.

---

## Step 7: Product Images

### 7.1 Real BreakFit Photos

Replace placeholder images:

```typescript
// lib/products.ts

// Muesli - Use owner's Google TBN URL (already set)
image_url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2Aq3jqP-1mK_8vY0xVZE9fN7fQvAzBnMvCQ&s"

// Protein Beans - Add real green pouch image
image_url: "/images/protein-beans.jpg"  // Upload to public/images/

// Honey - Add real jar image
image_url: "/images/honey.jpg"  // Upload to public/images/
```

### 7.2 Upload Images

1. Add images to `public/images/` folder
2. Optimize: Use [TinyPNG](https://tinypng.com) to compress
3. Push to GitHub
4. Vercel will auto-deploy

---

## Step 8: Go Live

### 8.1 Switch Razorpay to Live Mode

1. Complete Razorpay KYC
2. Go to **Settings** → **API Keys**
3. Generate **Live Key**
4. Update Vercel env vars with live keys
5. Redeploy

### 8.2 Test Production Flow

1. Place a real test order
2. Use real payment method (small amount like ₹10)
3. Verify:
   - Payment captured in Razorpay dashboard
   - Order in Supabase
   - Shiprocket order created (if integrated)

### 8.3 Monitor

- **Vercel Logs:** Real-time error tracking
- **Supabase Dashboard:** Database queries
- **Razorpay Dashboard:** Payment status

---

## Maintenance

### Weekly Tasks

- [ ] Check Supabase database size (free tier: 500MB)
- [ ] Monitor Razorpay settlements
- [ ] Update product stock in Supabase

### Monthly Tasks

- [ ] Review error logs in Vercel
- [ ] Update dependencies: `npm update`
- [ ] Backup Supabase database

---

## Support Checklist

- [ ] Razorpay test mode works
- [ ] Supabase tables created
- [ ] Vercel deployment successful
- [ ] Environment variables set
- [ ] Product images uploaded
- [ ] Test order completed
- [ ] Tracking page works

---

## Troubleshooting

### "Supabase connection failed"
- Verify `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- Check Supabase project is active

### "Razorpay checkout not loading"
- Ensure Razorpay script is loaded (check browser console)
- Verify `NEXT_PUBLIC_RAZORPAY_KEY_ID` is correct

### "Shiprocket order creation failed"
- Test Shiprocket login manually: `POST /auth/login`
- Check API credentials in env vars

---

🎉 **You're live!** Share your store: `https://your-domain.vercel.app`
