---
inclusion: always
---

# BreakFit E-Commerce Architecture — Shopify-Grade Standards

> This steering file is always active. Every prompt that touches storefront, checkout, admin, or SEO
> must comply with the rules below before shipping any code.

## Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 App Router (TypeScript) |
| Styling | Tailwind CSS + shadcn/ui primitives |
| Payments | Razorpay (idempotent webhooks) |
| Shipping | Shiprocket API |
| Database | Supabase (Postgres + RLS) |
| Images | next/image — WebP, AVIF, responsive srcset |
| Animation | Framer Motion — `cubic-bezier(0.4,0,0.2,1)` only |

## Active Skills

Load and apply each skill whenever its domain is touched:

- **storefront-ui** — collection pages, product cards, variant selectors, cart drawer
- **checkout-inventory** — stock, tax, discounts, payment webhooks
- **admin-dashboard** — /admin portal, order fulfillment, product CRUD, CRM
- **seo-performance** — meta tags, JSON-LD schema, image optimisation
- **shopify-ui** — visual hierarchy, spacing, typography, light-mode storefront patterns
- **vercel-shop** — Next.js product grids, predictive search, collection filters, cart drawer
- **next-dev-loop** — inspect, edit, verify every page against the running dev server
- **next-performance** — next/image, Server Components, caching, Core Web Vitals

## Hard Rules (always enforced)

### Storefront
- Sticky header: announcement bar → logo → mega-menu → search modal → account icon → cart badge
- Product grids: 4-col desktop / 2-col mobile, 3:4 aspect ratio, hover second-image swap, quick-add
- PDP layout: sticky 2-col — image gallery left, variant selectors + ATC right
- Cart: slide-out drawer, never a separate page redirect; show subtotal, free shipping progress bar
- Trust badges on every PDP and cart: secure checkout, easy returns, COD available

### Checkout & Inventory
- Reserve stock on "Add to Cart", release after 15 min if order not placed
- Tax (GST 5%/12%/18%) and shipping calculated server-side, never client-side
- Discount codes validated server-side with rate limiting (max 5 attempts/min/IP)
- Razorpay webhook handler must be idempotent — deduplicate by `razorpay_payment_id`
- Order status transitions: `pending → confirmed → packed → shipped → delivered → (returned)`

### Admin
- Route: `/admin` — protected by Supabase auth + role check (`is_admin = true`)
- Orders table: filters by status, date range, search by order ID or customer name
- Product CRUD: bulk image upload with automatic WebP conversion + compression to ≤150 KB
- Customer CRM: lifetime value, order history, address book, notes field

### SEO
- Every PDP: `<title>`, `<meta name="description">`, Open Graph, Twitter Card
- JSON-LD `Product` schema with `offers`, `aggregateRating`, `breadcrumb`
- Sitemap at `/sitemap.xml` auto-generated from Supabase product slugs
- All images: descriptive `alt`, width/height set, `loading="lazy"` below fold
- Core Web Vitals targets: LCP < 2.5 s, CLS < 0.1, INP < 200 ms

### Design (Shopify Dawn/Horizon standards)
- Whitespace-first layouts — breathing room ≥ 48 px between sections
- Crisp 1 px borders (`border-neutral-200`), no drop shadows on cards
- CTA buttons: high contrast, full width on mobile, named actions ("Add to Cart", not "Buy")
- Colour: forest green primary (`#2D6A4F`), warm neutrals, never blue-purple gradients
- Typography: Syne for display, Inter for body — sentence case, never all-caps display

## File Conventions

```
app/
  products/[slug]/page.tsx   ← PDP — SSG with ISR every 60 s
  products/page.tsx          ← PLP — Server Component + search params
  cart/page.tsx              ← cart (fallback; primary is drawer)
  checkout/page.tsx          ← multi-step checkout
  admin/                     ← protected admin portal
  api/
    razorpay/                ← create-order, verify-payment (idempotent)
    shiprocket/              ← create-order, track
    webhooks/razorpay/       ← payment webhook handler
components/
  storefront/                ← Header, CartDrawer, ProductCard, VariantSelector
  checkout/                  ← AddressForm, OrderSummary, PaymentButton
  admin/                     ← DataTable, ProductForm, OrderDetail
  ui/                        ← shadcn primitives
lib/
  supabase/                  ← client, server, admin clients
  inventory/                 ← stock reservation logic
  payments/                  ← Razorpay helpers + idempotency
  seo/                       ← metadata generators, JSON-LD builders
```
