# Skill: next-performance
# Version: 1.0.0
# Domain: next/image, Server Components, caching, Core Web Vitals optimisation

## Purpose
Ensure every BreakFit page loads as fast as a Shopify-hosted store.
Apply this skill whenever touching images, data fetching, or page load performance.

---

## 1. Image Optimisation with next/image

### Rules (non-negotiable)
- Never use `<img>` — always `next/image`
- Always provide `width` + `height` (or `fill` with a sized parent) to prevent CLS
- Use `priority={true}` on above-the-fold images only (LCP candidates)
- Descriptive `alt` text on every image — never empty `alt=""`

```tsx
// Hero image — above fold → priority
<Image
  src={product.featuredImage}
  alt={`${product.name} — BreakFit`}
  width={800}
  height={1067}  // 3:4 ratio
  priority
  className="object-cover"
/>

// Product card images — below fold → lazy (default)
<Image
  src={product.image}
  alt={product.name}
  fill
  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
  className="object-cover"
/>
```

### next.config.mjs (required configuration)
```javascript
const nextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [375, 640, 768, 1024, 1280, 1600],
    imageSizes: [64, 128, 256, 384, 512],
    minimumCacheTTL: 86400,  // 24 hours
    remotePatterns: [
      { protocol: 'https', hostname: '*.supabase.co', pathname: '/storage/v1/object/**' },
    ],
  },
  experimental: {
    optimizeCss: true,
  },
}
```

---

## 2. Server Components by Default

Hierarchy — only add `'use client'` when you need interactivity:

```
Server Components (no directive):          Client Components ('use client'):
─────────────────────────────              ──────────────────────────────────
app/page.tsx                               components/storefront/CartDrawer.tsx
app/products/page.tsx                      components/storefront/SearchModal.tsx
app/products/[slug]/page.tsx               components/storefront/VariantSelector.tsx
components/storefront/ProductGrid.tsx      components/storefront/QuantityStepper.tsx
components/storefront/ProductCard.tsx      components/ui/Sheet.tsx
app/admin/orders/page.tsx                  components/admin/DataTable.tsx (sorting)
```

Rule: push `'use client'` as far down the tree as possible — the interactive leaf, not the whole page.

---

## 3. Caching Strategy

```typescript
// Static pages with ISR (product detail pages)
export const revalidate = 60  // regenerate every 60 s

// Dynamic pages (admin, checkout) — no cache
export const dynamic = 'force-dynamic'

// Shared data (categories, site settings) — long cache
async function getCategories() {
  return fetch('/api/categories', {
    next: { revalidate: 3600 }  // 1 hour
  })
}

// Per-request cache (deduplicate within one render)
const getProduct = cache(async (slug: string) => {
  // This function result is memoised per request
  return supabase.from('products').select('*').eq('slug', slug).single()
})
```

Supabase fetch caching:
- Product pages (PDP): `revalidate: 60`
- Collection/PLP: `revalidate: 300` (5 min)
- Site navigation / categories: `revalidate: 3600`
- Order data: `dynamic = 'force-dynamic'` (always fresh)

---

## 4. Bundle Size

```typescript
// Always dynamic-import heavy libraries
const Recharts = dynamic(() => import('recharts').then(m => ({ default: m.LineChart })), { ssr: false })
const ThreeCanvas = dynamic(() => import('@/components/ThreeCanvas'), { ssr: false })

// Tree-shake lucide-react — import only what you use
import { ShoppingCart } from 'lucide-react'           // ✓
import * as LucideIcons from 'lucide-react'           // ❌

// Never import entire date libraries
import { format } from 'date-fns'                     // ✓ — just the function
import dateFns from 'date-fns'                        // ❌
```

Bundle budget targets:
- First Load JS per route: < 100 KB
- Shared JS chunk: < 150 KB
- Check with: `npm run build` → review "First Load JS" column in output

---

## 5. Font Loading

```typescript
// app/layout.tsx
import { Inter, Syne } from 'next/font/google'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const syne = Syne({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-syne',
  display: 'swap',
})

// Apply to <html>:
<html className={`${inter.variable} ${syne.variable}`}>
```

Rules:
- Use `next/font/google` — never link Google Fonts via `<link>` (causes render-blocking)
- `display: 'swap'` on all fonts — prevents invisible text during load
- Preload only the fonts used above the fold (Inter + Syne are both needed immediately)

---

## 6. Streaming and Suspense

```tsx
// PDP page — stream independent sections
export default async function ProductPage({ params }) {
  const product = await getProduct(params.slug)  // fast — cached

  return (
    <div>
      <ProductHero product={product} />           {/* immediate */}
      <Suspense fallback={<ReviewsSkeleton />}>
        <Reviews productId={product.id} />         {/* streams separately */}
      </Suspense>
      <Suspense fallback={<RelatedSkeleton />}>
        <RelatedProducts category={product.category} /> {/* streams separately */}
      </Suspense>
    </div>
  )
}
```

Rule: wrap every async section that is not needed for LCP in `<Suspense>`.

---

## Checklist

```
[ ] Zero <img> tags — all images use next/image
[ ] All images have width+height or fill with sized parent
[ ] Only LCP/hero images have priority={true}
[ ] All images have descriptive alt text
[ ] next.config.mjs has avif + webp formats + remotePatterns
[ ] 'use client' only on interactive leaf components
[ ] PDP has revalidate: 60 (ISR)
[ ] Admin/checkout/orders have dynamic: 'force-dynamic'
[ ] Heavy libraries (Three.js, Recharts) use dynamic imports with ssr: false
[ ] Lucide imports are named (not *) — tree-shaking works
[ ] Fonts loaded via next/font/google (not <link>)
[ ] display: 'swap' on all font configs
[ ] Suspense boundaries around non-LCP async sections
[ ] npm run build: First Load JS < 100 KB per route
[ ] npm run build: no errors or warnings about large bundles
```
