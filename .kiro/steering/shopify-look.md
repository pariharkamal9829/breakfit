---
inclusion: always
---

# Shopify-Style Next.js Storefront Rules — BreakFit

Every component Kiro writes for BreakFit must pass this checklist before shipping.
These rules are always active and take precedence over any generic UI suggestions.

---

## Layout & Navigation

Sticky header structure (top to bottom):
1. Announcement bar: "Free shipping above ₹499 | COD available | Easy returns"
2. Main header (sticky, 64 px desktop / 56 px mobile): logo → mega-menu → search + account + cart badge
3. Mega-menu: top-level category opens a full-width panel with subcategories + featured product
4. Cart badge: forest green circle pill, item count, reactive (Zustand), no page reload

Mobile: hamburger → left slide-in sheet. Cart icon always top-right.

Footer columns: Brand (logo + tagline + social) | Shop | Help | Contact.
Social icons: official SVG brand marks, order: Fiverr → Upwork → WhatsApp → LinkedIn.
Exact URLs from the social-profiles steering file — never invent URLs.
