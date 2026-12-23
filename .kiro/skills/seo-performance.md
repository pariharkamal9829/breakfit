# Skill: seo-performance
# Version: 1.0.0
# Domain: SEO, metadata, JSON-LD, image optimisation, Core Web Vitals

## Purpose
Ensure every BreakFit page ranks well and loads fast.
Apply this skill whenever touching: metadata, images, sitemap, robots.txt,
page load performance, or any Server Component data fetching.

---

## 1. Dynamic Metadata (every page)

```typescript
// lib/seo/metadata.ts
import { Metadata } from 'next'

export function buildProductMeta(product: Product): Metadata {
  return {
    title: `${product.name} | BreakFit — Handcrafted Indian Superfoods`,
    description: product.seoDescription ?? product.shortDescription,
    openGraph: {
      title: product.name,
      description: product.seoDescription,
      images: [{ url: product.featuredImage, width: 1200, height: 630, alt: product.name }],
      type: 'website',
      siteName: 'BreakFit',
    },
    twitter: {
      card: 'summary_large_image',
      title: product.name,
      description: product.seoDescription,
      images: [product.featuredImage],
    },
    alternates: { canonical: `https://breakfit.in/products/${product.slug}` },
  }
}

export function buildCollectionMeta(collection: Collection): Metadata { ... }
export function buildPageMeta(page: StaticPage): Metadata { ... }
```

Rules:
- `<title>` max 60 characters, `<meta description>` max 155 characters — enforce in `buildProductMeta`
- Every page must export a `generateMetadata` function (never hardcode in JSX)
- Canonical URL always set — prevents duplicate content from `?ref=` params
- OG image: 1200×630 px, stored in Supabase Storage at `/og/{slug}.webp`

---

## 2. JSON-LD Product Schema

```typescript
// lib/seo/jsonld.ts
export function productSchema(product: Product, reviews: Review[]) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": product.name,
    "description": product.description,
    "image": product.images.map(i => i.url),
    "sku": product.sku,
    "brand": { "@type": "Brand", "name": "BreakFit" },
    "offers": {
      "@type": "Offer",
      "priceCurrency": "INR",
      "price": product.price,
      "availability": product.stock > 0
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      "url": `https://breakfit.in/products/${product.slug}`,
      "seller": { "@type": "Organization", "name": "BreakFit" }
    },
    "aggregateRating": reviews.length > 0 ? {
      "@type": "AggregateRating",
      "ratingValue": average(reviews.map(r => r.rating)),
      "reviewCount": reviews.length
    } : undefined,
    "review": reviews.slice(0, 5).map(r => ({
      "@type": "Review",
      "author": { "@type": "Person", "name": r.authorName },
      "reviewRating": { "@type": "Rating", "ratingValue": r.rating },
      "reviewBody": r.body
    }))
  }
}

export function breadcrumbSchema(crumbs: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": crumbs.map((c, i) => ({
      "@type": "ListItem",
      "position": i + 1,
      "name": c.name,
      "item": c.url
    }))
  }
}

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "BreakFit",
    "url": "https://breakfit.in",
    "logo": "https://breakfit.in/logo.png",
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+91-98874-94512",
      "contactType": "customer service"
    }
  }
}
```

Inject via:
```tsx
<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema(product, reviews)) }}
/>
```

---

## 3. Sitemap

```typescript
// app/sitemap.ts
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await getProductSlugs() // Supabase query
  const collections = await getCollectionSlugs()

  return [
    { url: 'https://breakfit.in', lastModified: new Date(), changeFrequency: 'daily', priority: 1 },
    { url: 'https://breakfit.in/products', lastModified: new Date(), changeFrequency: 'daily', priority: 0.9 },
    ...products.map(p => ({
      url: `https://breakfit.in/products/${p.slug}`,
      lastModified: p.updatedAt,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    })),
    ...collections.map(c => ({
      url: `https://breakfit.in/collections/${c.slug}`,
      lastModified: c.updatedAt,
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    })),
  ]
}
```

---

## 4. Image Optimisation

Rules:
- Use `next/image` for every product image — never `<img>`
- Required props: `src`, `alt` (descriptive, not "image"), `width`, `height` (or `fill` with sized parent)
- Formats: WebP primary, AVIF as next/image fallback — configure in `next.config.mjs`
- LCP image (first product card, hero): `priority={true}` — skips lazy loading
- All below-fold images: omit `priority` (defaults to lazy)
- Sizes attribute: match your grid breakpoints

```tsx
// next.config.mjs
const nextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [375, 640, 768, 1024, 1280, 1600],
    imageSizes: [64, 128, 256, 384],
    remotePatterns: [
      { protocol: 'https', hostname: '*.supabase.co' },
    ],
  },
}
```

---

## 5. Core Web Vitals Targets

| Metric | Target | How to achieve |
|--------|--------|---------------|
| LCP | < 2.5 s | `priority` on hero/first product image, Server Components, ISR |
| CLS | < 0.1 | Always set `width`+`height` on images, avoid dynamic content above fold |
| INP | < 200 ms | No heavy JS on main thread, defer non-critical scripts, use `useTransition` |
| TTFB | < 600 ms | ISR with `revalidate: 60`, Supabase Edge Functions, Vercel Edge Network |

Server Component strategy:
- PDPs: `generateStaticParams` + ISR `revalidate: 60` — static by default, fresh within 60 s
- PLP: Server Component reads `searchParams`, streams product grid
- Cart drawer: Client Component (needs browser state)
- Never put API calls in Client Components — use Server Actions or Route Handlers

---

## 6. Robots.txt

```typescript
// app/robots.ts
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: ['/admin', '/api/', '/checkout', '/orders'] },
    ],
    sitemap: 'https://breakfit.in/sitemap.xml',
  }
}
```

---

## Checklist

```
[ ] Every page exports generateMetadata (no hardcoded <title> in JSX)
[ ] title ≤ 60 chars, description ≤ 155 chars
[ ] Canonical URL set on all pages
[ ] OG image is 1200×630 and loads in < 500 ms
[ ] JSON-LD Product schema on all PDPs
[ ] JSON-LD BreadcrumbList on PDP and PLP
[ ] JSON-LD Organization on homepage
[ ] Sitemap auto-generated from Supabase slugs
[ ] All images use next/image with width+height
[ ] LCP image (hero/first product card) has priority={true}
[ ] next.config.mjs has avif + webp formats enabled
[ ] /admin, /api/, /checkout blocked in robots.txt
[ ] ISR revalidate: 60 on all PDP pages
[ ] No client-side data fetching for SEO-critical content
```
