# Skill: shopify-ui
# Version: 1.0.0
# Domain: Visual hierarchy, spacing, typography, light-mode storefront design

## Purpose
Match Shopify Dawn/Horizon quality in every BreakFit UI component.
Apply this skill whenever designing or reviewing any storefront component.

---

## Typography

| Role | Font | Weight | Size (desktop) | Size (mobile) |
|---|---|---|---|---|
| Display / Hero | Syne | 700 | 48–64 px | 32–40 px |
| Section heading | Syne | 600 | 32–40 px | 24–28 px |
| Product title (PDP) | Syne | 600 | 28 px | 22 px |
| Product card name | Inter | 500 | 14 px | 13 px |
| Body / description | Inter | 400 | 16 px | 15 px |
| Small / meta | Inter | 400 | 13 px | 12 px |
| Price | Inter | 700 | 20 px | 18 px |
| Compare-at price | Inter | 400 | 16 px | 14 px |

Rules:
- Headlines: sentence case always — never ALL CAPS display text
- Max 3 font sizes per section
- `text-wrap: balance` on all headings ≤ 10 words
- Line height: headings 1.1, body 1.6
- Letter spacing: headings -0.02em, body 0

---

## Colour Palette

```css
/* Primary */
--green-900: #1B4332;
--green-800: #2D6A4F;   /* ← primary CTA colour */
--green-700: #40916C;
--green-600: #52B788;
--green-200: #B7E4C7;
--green-50:  #D8F3DC;

/* Neutrals */
--neutral-900: #1A1A1A;
--neutral-700: #404040;
--neutral-500: #737373;
--neutral-300: #D4D4D4;
--neutral-200: #E5E5E5;  /* ← borders */
--neutral-100: #F5F5F5;  /* ← card/section bg */
--neutral-50:  #FAFAFA;  /* ← page bg */
--white:       #FFFFFF;  /* ← panel bg */

/* Accent (use sparingly) */
--amber-500:   #F59E0B;  /* ← star ratings, sale badges */
--red-500:     #EF4444;  /* ← error states, out-of-stock */
```

Rules:
- No purple, blue-purple, or neon colours anywhere
- No gradient backgrounds on sections — gradient text max once per hero
- No glow effects (`box-shadow` with colour)
- Background alternates: white → neutral-50 → white between sections

---

## Spacing System (Tailwind)

| Token | Value | Use |
|---|---|---|
| `gap-2` | 8 px | Icon-to-label gap |
| `gap-4` | 16 px | Card internal padding |
| `gap-6` | 24 px | Between cards in grid |
| `gap-8` | 32 px | Between sub-sections |
| `gap-12` | 48 px | Between major sections |
| `gap-16` | 64 px | Hero padding top/bottom |
| `gap-24` | 96 px | Full-bleed section padding |

Rule: minimum 48 px breathing room between page sections.

---

## Component Tokens

```css
/* Borders */
border: 1px solid var(--neutral-200);    /* cards, inputs */
border-radius: 8px;                       /* cards, variant pills */
border-radius: 4px;                       /* buttons, badges */
border-radius: 9999px;                    /* pill tags, swatches */

/* Shadows — only for modals and drawers, never for cards */
box-shadow: 0 20px 60px rgba(0,0,0,0.12);  /* cart drawer */
box-shadow: 0 4px 24px rgba(0,0,0,0.08);   /* search modal */

/* Buttons */
/* Primary CTA */
background: #2D6A4F; color: white; border-radius: 4px;
padding: 14px 24px; font-size: 15px; font-weight: 600;
/* Secondary */
background: transparent; border: 1px solid #2D6A4F; color: #2D6A4F;
/* Hover: */
filter: brightness(0.92);    /* ← use this, never box-shadow glow */
```

---

## Product Card (PLP)

```
aspect-ratio: 3 / 4
background: white
border: 1px solid neutral-200
border-radius: 8px
overflow: hidden

Image area (top 70%):
  - object-fit: cover
  - hover: show second image (opacity transition 200 ms)
  - SALE badge: top-left, bg-green-800, text-white, 10px 8px padding

Info area (bottom 30%):
  - padding: 12px
  - product name: 14px Inter 500, 2 lines max, ellipsis
  - price row: 16px Inter 700, compare-at 14px line-through neutral-400
  - colour swatches: 12px circles, 4px gap, border 1px white + 1px neutral-300 ring
  - Quick Add: appears on hover, full-width, bg-neutral-900, text-white, 12px
```

---

## Variant Selector (PDP)

```
Pill style (not dropdown) for size/weight/flavour.

Selected pill:  bg-neutral-900 text-white border-neutral-900
Default pill:   bg-white text-neutral-700 border-neutral-300
Disabled pill:  bg-neutral-100 text-neutral-400 border-neutral-200
                position: relative; ::after diagonal line SVG

Gap between pills: 8px
Pill padding: 10px 16px
Border-radius: 4px
Font: 14px Inter 500
```

---

## Add to Cart Button States

```
Default:   bg-green-800  text-white  "Add to Cart"
Loading:   bg-green-800  text-white  spinner  (disabled, opacity-80)
Success:   bg-green-700  text-white  "Added ✓"  (1.5 s then resets)
OOS:       bg-neutral-200 text-neutral-400  "Out of Stock"  (disabled)
```

---

## Checklist

```
[ ] Headlines are sentence case (no ALL CAPS)
[ ] No purple, neon, or blue-purple colours used
[ ] Product card images have correct 3:4 aspect ratio
[ ] Price shown as ₹350 (₹ symbol + number, no space)
[ ] Compare-at price has line-through and muted colour
[ ] Variant pills use 3-state: default / selected / disabled-OOS
[ ] ATC button has loading and success states
[ ] No drop shadows on product cards (only borders)
[ ] Section backgrounds alternate white ↔ neutral-50
[ ] Min 48px gap between page sections
[ ] No more than 3 font sizes per section
[ ] Buttons use brightness filter for hover, not box-shadow glow
```
