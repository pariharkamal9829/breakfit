# Skill: storefront-ui
# Version: 1.0.0
# Domain: Storefront layout, navigation, product listing, product detail, cart

## Purpose
Build a clean, conversion-optimised storefront that matches Shopify Dawn/Horizon quality.
Apply this skill whenever touching: Header, Footer, PLP (collection pages), PDP (product pages),
CartDrawer, search, variant selectors, trust badges, or quick-add interactions.

---

## 1. Header (always sticky)

```tsx
// Structure (top → bottom):
// 1. AnnouncementBar  — "Free shipping above ₹499 | COD available"
// 2. StickyHeader     — logo | MegaMenu | SearchModal | AccountIcon | CartBadge
```

Rules:
- `position: sticky; top: 0; z-index: 50` — never `fixed` (causes layout shift)
- Height: 64 px desktop, 56 px mobile
- Cart badge: circular pill, forest green, item count, updates without full re-render (Zustand / Context)
- Search: full-screen modal overlay with predictive results (debounced 300 ms), keyboard navigable
- MegaMenu: 2-level — top-level categories expand to a panel with product highlights + links
- Mobile: hamburger → slide-in sheet from left; cart icon always visible top-right

---

## 2. Collection / PLP

```
Desktop: 4-column grid
Tablet:  3-column grid
Mobile:  2-column grid
```

**ProductCard anatomy:**
```
┌─────────────────────────┐
│  [3:4 image]            │  ← aspect-ratio: 3/4; object-fit: cover
│  [hover → 2nd image]    │  ← opacity transition 200 ms
│  SALE badge (if any)    │  ← top-left, forest green pill
├─────────────────────────┤
│  Product name           │  ← 14 px Inter, font-medium, 2 lines max
│  ₹350 ~~₹420~~         │  ← price / compare-at price
│  ● ● ● (colour swatches)│  ← 12 px dots, hover shows swatch name tooltip
│  [Quick Add]            │  ← appears on card hover, full-width button
└─────────────────────────┘
```

Rules:
- `loading="lazy"` on all card images except the first row (LCP candidates → `loading="eager"`)
- Quick Add opens variant selector inline or in a bottom sheet on mobile, never navigates away
- Sale badge only when `compareAtPrice > price` — never invent discounts
- Colour swatches link directly to that variant's PDP

**Filters (sidebar desktop / bottom sheet mobile):**
- Filter by: category, weight/size, price range, dietary tags (vegan, gluten-free, organic)
- URL-state driven: `?category=muesli&price=0-500` — shareable, back-button safe
- "X active filters" pill badge in header when filters applied; one-click clear all

---

## 3. Product Detail Page (PDP)

**Layout — 2 columns, sticky right panel:**
```
Left (60%):                    Right (40%, sticky top-24):
┌─────────────────────────┐   ┌────────────────────────────┐
│  Thumbnail strip        │   │  Brand name (small, muted) │
│  Main image (zoomable)  │   │  Product title  (Syne 28px)│
│  ← → nav arrows        │   │  ★★★★☆ 4.8 (127 reviews) │
└─────────────────────────┘   │  ₹350  ~~₹420~~            │
                               │                            │
                               │  Weight:  [250g] [500g]   │  ← pill variant selector
                               │  Flavour: [Original] [X]  │
                               │                            │
                               │  Qty: [−][2][+]            │
                               │  [Add to Cart ▶]           │  ← full-width, green
                               │  [Buy Now]                 │  ← full-width, outlined
                               │                            │
                               │  🔒 Secure Checkout        │
                               │  🚚 Free above ₹499        │
                               │  ↩  Easy 7-day returns     │
                               │                            │
                               │  ▼ Description             │  ← accordion
                               │  ▼ Ingredients & Nutrition │
                               │  ▼ Shipping & Returns      │
                               └────────────────────────────┘
```

Rules:
- Image gallery: main image + max 6 thumbnails, touch-swipeable on mobile
- Zoom: CSS `transform: scale(2)` on hover (desktop), pinch-zoom on mobile
- Variant pills: disabled state (line-through + muted) for out-of-stock variants
- ATC button: show spinner during API call, then success state ("Added ✓") for 1.5 s
- Quantity stepper: min 1, max = current stock (clamp at stock level, show "Only N left" ≤ 5)
- Sticky panel scrolls with page until it hits viewport bottom, then sticks
- Review summary + star distribution visible without opening accordion

---

## 4. Slide-Out Cart Drawer

```
Right-side sheet, 400 px wide (full-width on mobile)
┌─────────────────────────────────┐
│  Cart (3)              [×]      │
├─────────────────────────────────┤
│  Free shipping progress bar     │  ← "₹149 away from free shipping"
├─────────────────────────────────┤
│  [Image] Product name           │
│          Variant: 250g          │
│          ₹350      [−][1][+] [🗑]│
│  ─────────────────────────────  │
│  [Image] Product name 2 ...     │
├─────────────────────────────────┤
│  Subtotal           ₹700        │
│  [Proceed to Checkout ▶]        │  ← full-width green CTA
│  [Continue Shopping]            │  ← text link, not a button
└─────────────────────────────────┘
```

Rules:
- Drawer opens on "Add to Cart" and on cart icon click — never navigate to `/cart`
- Overlay: `bg-black/40 backdrop-blur-sm` — clicking overlay closes drawer
- Line item quantity changes update optimistically, sync to server in background
- Remove item: immediate optimistic removal, undo toast for 4 s
- Empty state: illustration + "Your cart is empty" + "Shop Products" CTA
- Free shipping bar: green progress, recalculates on every cart change

---

## 5. Trust Badges

Place on: PDP right panel, cart drawer footer, checkout order summary.

```tsx
const badges = [
  { icon: LockIcon,   text: "Secure Checkout",    sub: "256-bit SSL" },
  { icon: TruckIcon,  text: "Free Shipping",       sub: "On orders above ₹499" },
  { icon: RefreshCw,  text: "Easy Returns",        sub: "7-day hassle-free" },
  { icon: Banknote,   text: "COD Available",       sub: "Pay on delivery" },
]
```

Style: 4-column row on desktop, 2×2 grid on mobile. Icon 20 px, muted green. No borders, no cards.

---

## 6. Search

- Trigger: search icon in header → full-screen modal (`/search?q=`)
- Predictive: show top 5 products + top 3 collections as user types (debounce 300 ms)
- Results page: same PLP grid with "X results for 'oats'" heading
- Empty state: show 4 bestsellers + "No results for 'x'. Try these instead."
- Keyboard: `↑↓` navigate results, `Enter` opens product, `Esc` closes modal

---

## Component Checklist (run before shipping)

```
[ ] Header sticks without layout shift
[ ] Cart badge count updates on add/remove without page reload
[ ] Product card images use correct aspect ratio (3:4)
[ ] Hover second-image swap works (opacity transition, not src swap flash)
[ ] Variant selectors show disabled state for OOS variants
[ ] ATC button has loading + success states
[ ] Cart drawer opens from right, closes on overlay click and Esc key
[ ] Free shipping progress bar recalculates correctly
[ ] All filter changes update URL params (no full reload)
[ ] Mobile: hamburger menu, 2-col grid, full-width cart drawer
[ ] Trust badges present on PDP and cart drawer
[ ] No Lucide icons used for social platforms
[ ] Zero purple/blue-gradient backgrounds
```
