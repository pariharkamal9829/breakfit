# Get Started — 5 Minute Quick Start

Follow these steps to get BreakFit running locally.

## Prerequisites ✅

- Node.js 18+ installed
- Git installed
- Code editor (VS Code recommended)

---

## Step 1: Install Dependencies

```bash
cd breakfit-next
npm install
```

**Time:** ~2 minutes

---

## Step 2: Set Up Supabase (Free)

1. Go to [supabase.com](https://supabase.com)
2. Click "New Project"
3. Project name: `breakfit`
4. Choose region: Southeast Asia
5. Click "Create"
6. Wait 2 minutes for setup
7. Go to **SQL Editor**
8. Copy content from `supabase/schema.sql`
9. Paste and click "Run"
10. Go to **Settings → API**
11. Copy these values:
    - Project URL
    - `anon` public key
    - `service_role` key (secret!)

**Time:** ~5 minutes

---

## Step 3: Get Razorpay Test Keys (Free)

1. Go to [razorpay.com](https://razorpay.com)
2. Sign up (use Google)
3. Go to **Settings → API Keys**
4. Click "Generate Test Key"
5. Copy:
    - Key ID (starts with `rzp_test_`)
    - Key Secret

**Time:** ~2 minutes

---

## Step 4: Configure Environment

1. Copy `.env.local.example` to `.env.local`
2. Fill in these values:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here

NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_test_xxx
RAZORPAY_KEY_SECRET=your_secret_here

# Skip Shiprocket for now (optional)
SHIPROCKET_EMAIL=
SHIPROCKET_PASSWORD=
SHIPROCKET_API_URL=https://apiv2.shiprocket.in/v1/external

NEXT_PUBLIC_APP_URL=http://localhost:3000
WHATSAPP_BUSINESS_NUMBER=919887494512
```

**Time:** ~2 minutes

---

## Step 5: Run Development Server

```bash
npm run dev
```

Open: [http://localhost:3000](http://localhost:3000)

**Time:** 10 seconds

---

## Step 6: Test Checkout Flow

1. Click any product → "View Details"
2. Click "Buy Now"
3. Fill checkout form
4. Use Razorpay test card:
   - **Card:** `4111 1111 1111 1111`
   - **CVV:** `123`
   - **Expiry:** Any future date (e.g., `12/25`)
5. Complete payment
6. See order confirmation page

**Time:** ~2 minutes

---

## ✅ You're Done!

Your BreakFit store is running locally.

---

## Next Steps

### Add Real Product Images

Replace placeholder images in `lib/products.ts`:

```typescript
// Protein Beans
image_url: "/images/protein-beans.jpg"

// Honey
image_url: "/images/honey.jpg"
```

Add images to `public/images/` folder.

### Deploy to Production

```bash
# Push to GitHub
git init
git add .
git commit -m "Initial commit"
git push

# Deploy to Vercel
# Visit vercel.com → Import Project
```

See `DEPLOYMENT.md` for complete guide.

---

## Troubleshooting

### "Module not found" error
```bash
rm -rf node_modules package-lock.json
npm install
```

### "Supabase connection failed"
- Check `.env.local` has correct URL and keys
- Verify Supabase project is active

### "Razorpay checkout not loading"
- Check browser console for errors
- Verify `NEXT_PUBLIC_RAZORPAY_KEY_ID` is correct
- Ensure Razorpay script loads (see `app/layout.tsx`)

### Database error
- Ensure `supabase/schema.sql` was run
- Check **Table Editor** in Supabase — should see 4 tables

---

## Need Help?

**Developer:** Kamlesh Parih / AWS Partner X

**Contact:**
- [Fiverr Profile](https://www.fiverr.com/sellers/kamleshparih253/)
- [Upwork Profile](https://www.upwork.com/freelancers/~01379dfda6446536db)
- [LinkedIn](https://www.linkedin.com/company/aws-partner-x/)
- Email: info@awspartnerx.cloud
- WhatsApp: +91 98874 94512

---

**Total Setup Time:** ~15 minutes

🎉 Happy Building!
