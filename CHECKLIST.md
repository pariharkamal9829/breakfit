# BreakFit Launch Checklist

Complete this checklist before going live.

## Pre-Launch (Development)

### Environment Setup
- [ ] Node.js 18+ installed
- [ ] Git initialized
- [ ] `.env.local` created with all variables
- [ ] `npm install` completed successfully
- [ ] `npm run dev` works without errors

### Supabase
- [ ] Project created
- [ ] Database schema (`supabase/schema.sql`) executed
- [ ] All 4 tables created: `products`, `orders`, `order_items`, `shipments`
- [ ] Sample products visible in Table Editor
- [ ] API keys copied to `.env.local`
- [ ] RLS policies enabled

### Razorpay
- [ ] Account created (test mode)
- [ ] Test API keys obtained
- [ ] Keys added to `.env.local`
- [ ] Test card payment works: `4111 1111 1111 1111`

### Shiprocket
- [ ] Account created
- [ ] API credentials added to `.env.local`
- [ ] Pickup address configured

### Product Images
- [ ] Muesli: Using owner's Google TBN URL ✅
- [ ] Protein Beans: Real green pouch photo in `public/images/`
- [ ] Honey: Real jar photo in `public/images/`
- [ ] No AI-generated or watermelon images

### Local Testing
- [ ] Homepage loads with 3D animation
- [ ] All products display correctly
- [ ] Product detail pages work
- [ ] "Buy Now" opens checkout modal
- [ ] Checkout form validation works
- [ ] Razorpay test payment completes
- [ ] Order confirmation page shows
- [ ] Order saved in Supabase
- [ ] Track Order page functional
- [ ] All legal pages load (Privacy, Terms, Shipping, Returns)
- [ ] Footer social links work (WhatsApp, LinkedIn, Fiverr, Upwork)
- [ ] Mobile responsive (test at 375px, 768px, 1280px)

---

## Deployment (Vercel)

### GitHub Setup
- [ ] Repository created
- [ ] Code pushed to `main` branch
- [ ] `.env.local` NOT committed (in `.gitignore`)

### Vercel Deploy
- [ ] Project imported from GitHub
- [ ] Framework detected as Next.js
- [ ] All environment variables added:
  - [ ] `NEXT_PUBLIC_SUPABASE_URL`
  - [ ] `NEXT_PUBLIC_SUPABASE_ANON_KEY`
  - [ ] `SUPABASE_SERVICE_ROLE_KEY`
  - [ ] `NEXT_PUBLIC_RAZORPAY_KEY_ID`
  - [ ] `RAZORPAY_KEY_SECRET`
  - [ ] `SHIPROCKET_EMAIL`
  - [ ] `SHIPROCKET_PASSWORD`
  - [ ] `SHIPROCKET_API_URL`
  - [ ] `NEXT_PUBLIC_APP_URL` (Vercel domain)
  - [ ] `WHATSAPP_BUSINESS_NUMBER`
- [ ] First deployment successful
- [ ] No build errors
- [ ] Site accessible at Vercel URL

### Production Testing
- [ ] Homepage loads on Vercel
- [ ] 3D hero animation renders
- [ ] All pages accessible
- [ ] Images load correctly
- [ ] Checkout modal opens
- [ ] Razorpay test payment works on production
- [ ] Order tracking functional
- [ ] Mobile responsive on real device
- [ ] Social links work (open in new tab)

---

## Go Live

### Razorpay Live Mode
- [ ] KYC completed
- [ ] Live API keys generated
- [ ] Live keys updated in Vercel
- [ ] Redeployed
- [ ] Test live payment (small amount like ₹10)
- [ ] Payment reflected in Razorpay dashboard

### Custom Domain (Optional)
- [ ] Domain purchased (e.g., `breakfit.in`)
- [ ] Added to Vercel
- [ ] DNS configured:
  - [ ] A record: `76.76.21.21`
  - [ ] CNAME: `cname.vercel-dns.com`
- [ ] SSL certificate active (green padlock)
- [ ] `NEXT_PUBLIC_APP_URL` updated to custom domain

### Final Checks
- [ ] All product prices correct (Muesli ₹350, Beans ₹199, Honey ₹499)
- [ ] Contact info correct (phone, email, location)
- [ ] Legal pages reviewed
- [ ] Shipping policy matches actual delivery times
- [ ] Return policy is clear
- [ ] No placeholder content (lorem ipsum, test images)
- [ ] No broken links
- [ ] SEO meta tags present
- [ ] Open Graph tags set

---

## Post-Launch

### Monitoring
- [ ] Vercel analytics enabled
- [ ] Error tracking active
- [ ] Supabase logs monitored
- [ ] Razorpay dashboard checked daily

### Marketing
- [ ] Share on WhatsApp status
- [ ] Post on LinkedIn
- [ ] Add link to Fiverr/Upwork profiles
- [ ] Create Instagram/YouTube content (when live)

### Maintenance
- [ ] Weekly: Check Supabase storage usage
- [ ] Weekly: Review orders and shipments
- [ ] Monthly: Update product stock
- [ ] Monthly: `npm update` to update dependencies

---

## Support Contacts

| Issue | Contact |
|-------|---------|
| Hosting/Deployment | Vercel support or info@awspartnerx.cloud |
| Database | Supabase dashboard |
| Payments | Razorpay support |
| Shipping | Shiprocket support |
| Development | Kamlesh Parih — [Fiverr](https://www.fiverr.com/sellers/kamleshparih253/) / [Upwork](https://www.upwork.com/freelancers/~01379dfda6446536db) |

---

## Emergency Rollback

If something breaks in production:

1. Go to Vercel dashboard
2. **Deployments** tab
3. Find last working deployment
4. Click ⋯ → "Promote to Production"
5. Fix issue locally
6. Redeploy when ready

---

✅ **All items checked? You're ready to launch!**

Share your store: `https://your-domain.vercel.app`
