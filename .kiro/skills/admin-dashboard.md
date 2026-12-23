# Skill: admin-dashboard
# Version: 1.0.0
# Domain: /admin portal — orders, products, customers, analytics

## Purpose
Generate a Shopify-backend-quality admin portal at `/admin`.
Apply this skill whenever touching any route under `app/admin/`.

---

## 1. Auth & Access Control

Rules:
- Middleware (`middleware.ts`) protects ALL `/admin/*` routes — no client-side-only guards
- Two roles: `admin` (full access) and `staff` (read orders + update fulfillment, no product delete)
- Server-side session check: query `profiles.is_admin` before rendering any admin layout
- Session cookie: 24-hour expiry with sliding renewal on activity
- Audit log: every admin action recorded in `admin_audit_log` with `{userId, action, entityId, timestamp}`

---

## 2. Layout

Admin shell: sticky top bar + 240 px fixed sidebar.
Sidebar items: Dashboard, Orders, Products, Customers, Discounts, Analytics, Settings.
Design: `bg-neutral-50` body, `bg-white` sidebar, `border-neutral-200` dividers.
Typography: Inter only — no Syne in admin.
Sidebar collapses to 64 px icon-only on mobile.

---

## 3. Orders (`/admin/orders`)

DataTable columns: Order ID | Customer | Date | Items | Total | Payment | Fulfillment | Actions.

Filters: status, date range, payment method.
Search: order ID, customer name, email, phone.
Bulk actions: Mark as Packed, Export CSV, Print labels.

Order detail page (`/admin/orders/[orderId]`):
- Left panel: fulfillment status dropdown, courier/AWB, timeline of status changes, line items, shipping address.
- Right panel: order total breakdown (subtotal / discount / shipping / GST / total), payment details, customer summary with LTV, Initiate Refund button.
- "Create Shipment" button auto-creates Shiprocket shipment and fills AWB.
- "Print Invoice" generates GST-compliant PDF (CGST + SGST breakdown).

---

## 4. Products (`/admin/products`)

DataTable columns: Image | Name | SKU | Category | Price | Stock | Status | Actions.
Filters: category, status (active/draft/archived), low stock (< 10 units).
Bulk actions: Publish, Archive, Export CSV.

Product form sections:
1. Basic Info — name, slug (auto-generated, editable), description (rich text editor)
2. Pricing — price, compare-at price, cost price, GST rate dropdown (5% / 12% / 18%)
3. Variants — variant groups (Weight: 250g/500g), each variant: SKU, stock, price override
4. Images — drag-drop multi-upload, reorder, set featured, alt text per image
5. SEO — meta title, meta description, slug preview
6. Organisation — category, tags, vendor
7. Inventory — track quantity toggle, stock per variant, low-stock alert threshold

Bulk image optimisation pipeline:
- Accept JPEG / PNG / WebP / AVIF
- Resize to max 1600 px wide (maintain aspect ratio) using Sharp
- Convert to WebP, compress to ≤ 150 KB
- Generate 400 px and 800 px srcset variants
- Store in Supabase Storage under `/products/{productId}/`
- Save URLs in `product_images` table with width/height metadata
