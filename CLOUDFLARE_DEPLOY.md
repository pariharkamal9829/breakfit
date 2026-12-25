# BreakFit - Cloudflare Pages Deployment Guide

## ✅ Ready for Production

This project is configured for Cloudflare Pages deployment with:
- Next.js 14.2.35 (Cloudflare compatible)
- Black theme across all pages
- Working QR scanners for lab reports
- Mumbai address (R & B Foods)
- FSSAI License No. 21526001001336

---

## Deployment Steps

### 1. Push to GitHub (Already Done ✓)
```bash
git remote add origin https://github.com/pariharkamal9829/breakfit.git
git push -u origin main --force
```

### 2. Deploy to Cloudflare Pages

**Option A: Cloudflare Dashboard**
1. Go to [Cloudflare Pages](https://dash.cloudflare.com/)
2. Click "Create a project"
3. Connect to GitHub
4. Select repository: `pariharkamal9829/breakfit`
5. Configure build settings:
   - **Framework preset**: Next.js
   - **Build command**: `npm run build`
   - **Build output directory**: `.next`
   - **Root directory**: `/` (leave empty)
   - **Node version**: 18 or higher

**Option B: Wrangler CLI**
```bash
npm install -g wrangler
wrangler login
npx @cloudflare/next-on-pages
npm run build
npx wrangler pages deploy .vercel/output/static
```

### 3. Environment Variables

Add these in Cloudflare Pages Dashboard → Settings → Environment Variables:

```env
# Supabase (if using)
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# Razorpay (payment gateway)
NEXT_PUBLIC_RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_secret

# Shiprocket (shipping)
SHIPROCKET_EMAIL=your_shiprocket_email
SHIPROCKET_PASSWORD=your_shiprocket_password

# Site URL (after deployment)
NEXT_PUBLIC_SITE_URL=https://breakfit.pages.dev
```

### 4. Custom Domain Setup

1. Go to Cloudflare Pages → Your Project → Custom domains
2. Add your domain (e.g., `breakfit.com`, `www.breakfit.com`)
3. Cloudflare will automatically configure DNS
4. Update `NEXT_PUBLIC_SITE_URL` to your custom domain

---

## Production Checklist

### Before Going Live
- [ ] Update all environment variables in Cloudflare
- [ ] Test QR code scanners (should open Varni lab reports)
- [ ] Verify WhatsApp number: +91 82376 19015
- [ ] Test checkout flow with Razorpay
- [ ] Check mobile responsiveness (360px, 768px, 1280px)
- [ ] Verify all pages load on black theme
- [ ] Test shipping address shows Mumbai
- [ ] Check FSSAI License displays: 21526001001336

### After Deployment
- [ ] Add Google Analytics / GTM if needed
- [ ] Set up Cloudflare Analytics
- [ ] Enable Cloudflare Cache for static assets
- [ ] Configure SSL/TLS (Full Strict recommended)
- [ ] Add Security Headers in Cloudflare
- [ ] Enable Bot Fight Mode (optional)

---

## Important Files

### QR Code Links (Varni Analytical Lab Reports)
- Muesli: `https://tracesam.varnianalyticallabs.in/RD?_=OTY2MDQ=`
- Protein Beans: `https://tracesam.varnianalyticallabs.in/RD?_=OTY2MDU=`

### Business Address
```
R & B Foods
73 Shiv Prasad Building, Room No. 10
Dadi Seth Agairy Lane, Kalbadevi
Mumbai, Maharashtra - 400002
FSSAI Lic. No. 21526001001336
```

### Contact
- WhatsApp: +91 82376 19015
- Email: shipping@breakfit.in

---

## Troubleshooting

### Build Fails on Cloudflare
- **Error**: Next.js version too old
  - **Fix**: Already updated to 14.2.35 ✓

### QR Codes Not Working
- Regenerate QR codes: `node scripts/generate-qr-codes.js`
- Verify images exist in `/public/`

### Images Not Loading
- Check image paths are relative: `/product_image/...`
- Verify all images are in `/public/` directory

### API Routes Failing
- Ensure environment variables are set in Cloudflare
- Check CORS settings for Razorpay/Shiprocket

---

## Performance Optimization

Cloudflare automatically handles:
- ✅ CDN caching
- ✅ Image optimization
- ✅ Brotli compression
- ✅ HTTP/3 support
- ✅ DDoS protection

Additional recommendations:
- Enable "Always Online" in Cloudflare
- Set Cache TTL for static assets
- Use Cloudflare Workers for API routes (optional)

---

## Repository
GitHub: https://github.com/pariharkamal9829/breakfit

## Deployment URL (after setup)
Production: `https://breakfit.pages.dev` (or your custom domain)

---

**Last Updated**: December 25, 2026  
**Next.js Version**: 14.2.35  
**Ready for Production**: ✅ YES
