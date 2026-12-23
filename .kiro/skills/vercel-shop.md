# Skill: vercel-shop
# Version: 1.0.0
# Domain: Next.js product grids, predictive search, collection filters, cart drawer architecture

## Purpose
Apply Vercel Commerce / Next.js App Router best practices for structuring
storefront pages. Based on vercel/commerce and vercel/shop reference architectures.

---

## Product Grid (Server Component)

```tsx
// app/products/page.tsx — Server Component
import { Suspense } from 'react'

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: { category?: string; sort?: string; price?: string; q?: string }
}) {
  const products = await getProducts(searchParams) // Supabase query server-side

  return (
    <main>
      <Suspense fallback={<FilterSkeleton />}>
        <CollectionFilters activeFilters={searchParams} />
      </Suspense>
      <Suspense fallback={<ProductGridSkeleton count={12} />}>
        <ProductGrid products={products} />
      </Suspense>
    </main>
  )
}
```

Rules:
- Product grid is a Server Component — no `useEffect` data fetching on PLP
- Filters update `searchParams` (URL state) → triggers Server Component re-render
- Use `<Suspense>` boundaries around filters and grid independently
- Skeleton loaders match the exact dimensions of real content (prevent CLS)

---

## Collection Filters

Filter state lives in URL (`searchParams`), not React state:
```
/products?category=muesli&sort=price-asc&price=0-500&tag=organic
```

Filter sidebar (desktop) / bottom sheet (mobile):
- Each filter group is an `<details>` / accordion section
- Applying a filter: `router.push` with updated `searchParams` (use `nuqs` or manual URL construction)
- "Clear all": `router.push('/products')` — removes all params
- Active filter count badge in mobile filter trigger button
- Price range: dual-handle slider, debounced 400 ms before URL update

Filter groups for BreakFit:
1. Category (muesli, granola, oats, protein, bars)
2. Weight / Size (100g, 250g, 500g, 1kg)
3. Price (₹0–₹200, ₹200–₹500, ₹500+)
4. Dietary (vegan, gluten-free, organic, sugar-free)
5. Rating (4★+, 3★+)

---

## Predictive Search

```tsx
// components/storefront/SearchModal.tsx — Client Component
'use client'

export function SearchModal() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<SearchResults | null>(null)

  // Debounced search — 300 ms
  useEffect(() => {
    if (!query.trim()) { setResults(null); return }
    const timer = setTimeout(async () => {
      const data = await fetch(`/api/search?q=${encodeURIComponent(query)}`).then(r => r.json())
      setResults(data)
    }, 300)
    return () => clearTimeout(timer)
  }, [query])

  // Keyboard: ↑↓ navigate, Enter open, Esc close
}
```

Search API route (`/api/search`):
- Query Supabase: full-text search on `products.name || products.tags || products.description`
- Return: `{ products: Product[5], collections: Collection[3], totalProducts: number }`
- Results cached for 60 s per query string (Vercel KV or in-memory LRU)

---

## Slide-Out Cart Drawer Architecture

```
State management: Zustand store (cartStore.ts)
- items: CartItem[]
- isOpen: boolean
- actions: addItem, removeItem, updateQuantity, clearCart, open, close

Server sync: optimistic updates + background POST to /api/cart
- addItem → optimistic add → POST /api/cart/add → rollback on error
- removeItem → optimistic remove → DELETE /api/cart/items/[id]
- updateQuantity → optimistic update → PATCH /api/cart/items/[id]

Persistence:
- Cart stored in Supabase for logged-in users (synced on login)
- Cart stored in localStorage for guests (session key: breakfit_cart)
- Merge guest cart into user cart on login
```

Cart drawer component structure:
```tsx
<Sheet open={isOpen} onOpenChange={close}>
  <SheetContent side="right" className="w-full sm:w-[400px]">
    <CartHeader itemCount={items.length} onClose={close} />
    <FreeShippingBar subtotal={subtotal} threshold={499} />
    <CartItemList items={items} />
    <CartFooter subtotal={subtotal} onCheckout={handleCheckout} />
  </SheetContent>
</Sheet>
```

---

## Route Structure (App Router conventions)

```
app/
  (storefront)/           ← route group — shared storefront layout
    layout.tsx            ← Header + Footer + CartDrawer (client)
    page.tsx              ← Homepage
    products/
      page.tsx            ← PLP (Server Component)
      [slug]/
        page.tsx          ← PDP (generateStaticParams + ISR)
        loading.tsx       ← PDP skeleton
    collections/
      [slug]/page.tsx     ← Collection page
    search/
      page.tsx            ← Search results

  (account)/              ← route group — shared account layout
    login/page.tsx
    register/page.tsx
    account/page.tsx
    orders/[id]/page.tsx

  (checkout)/             ← route group — no header/footer
    checkout/page.tsx
    checkout/success/page.tsx

  admin/                  ← protected, separate layout
  api/                    ← Route Handlers
```

---

## Data Fetching Patterns

```typescript
// Server Component data fetch with caching
async function getProduct(slug: string) {
  const { data } = await supabase
    .from('products')
    .select('*, product_images(*), product_variants(*)')
    .eq('slug', slug)
    .single()
  return data
}

// ISR on PDP — revalidate every 60 s
export const revalidate = 60

// Static params for PDP — pre-build all product pages
export async function generateStaticParams() {
  const { data } = await supabase.from('products').select('slug')
  return data?.map(p => ({ slug: p.slug })) ?? []
}
```

---

## Checklist

```
[ ] PLP is a Server Component (no client-side data fetching)
[ ] Filter state lives in URL searchParams (shareable, back-button safe)
[ ] Predictive search debounced 300 ms, results cached 60 s
[ ] Cart state managed by Zustand with optimistic updates
[ ] Cart synced to Supabase for logged-in users, localStorage for guests
[ ] Guest cart merged into user cart on login
[ ] Route groups used to scope layouts (storefront / account / checkout)
[ ] PDP uses generateStaticParams + ISR revalidate: 60
[ ] Suspense boundaries around every async Server Component
[ ] Skeleton loaders match real content dimensions
```
