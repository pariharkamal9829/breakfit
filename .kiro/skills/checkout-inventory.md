# Skill: checkout-inventory
# Version: 1.0.0
# Domain: Stock reservation, checkout flow, tax/shipping, discounts, payment webhooks

## Purpose
Enforce Shopify-grade reliability for every transaction: stock is always accurate,
payments are idempotent, discounts are validated server-side, and tax/shipping
are never trusted from the client.

---

## 1. Stock Reservation

### Model
```sql
-- Supabase table: stock_reservations
id              uuid PRIMARY KEY DEFAULT gen_random_uuid()
product_id      uuid REFERENCES products(id)
variant_id      uuid REFERENCES product_variants(id)
quantity        int NOT NULL CHECK (quantity > 0)
session_id      text NOT NULL          -- anonymous cart session
order_id        uuid REFERENCES orders(id) -- NULL until order confirmed
reserved_at     timestamptz DEFAULT now()
expires_at      timestamptz NOT NULL   -- reserved_at + 15 min
released_at     timestamptz            -- NULL until released

-- Computed available stock (use in all stock checks):
available = total_stock - SUM(quantity) WHERE released_at IS NULL AND expires_at > now()
```

### Rules
- Reserve stock immediately on "Add to Cart" API call (`POST /api/cart/add`)
- Reservation TTL: **15 minutes** — a Supabase cron job releases expired reservations every 5 min
- On checkout completion: convert reservation to permanent (`order_id` set, `released_at` = NULL)
- On order cancel/fail: set `released_at = now()` immediately
- Never decrement `products.stock` directly — always compute available from reservations
- Race condition protection: use Postgres `SELECT ... FOR UPDATE` when checking + creating reservation
- If stock drops to 0 during checkout, return `409 Conflict` with `{ error: "STOCK_EXHAUSTED" }`

```typescript
// lib/inventory/reserve.ts
export async function reserveStock(
  variantId: string,
  quantity: number,
  sessionId: string
): Promise<{ success: boolean; reservationId?: string; error?: string }> {
  // 1. BEGIN transaction
  // 2. SELECT available stock FOR UPDATE
  // 3. If available < quantity → return { success: false, error: 'STOCK_EXHAUSTED' }
  // 4. INSERT into stock_reservations
  // 5. COMMIT
  // Returns reservationId for later conversion on payment success
}
```

---

## 2. Checkout Flow

**Steps (multi-step, single page — no page navigations between steps):**
```
Step 1: Contact     → email (required), phone (required, 10-digit Indian)
Step 2: Address     → name, address line 1/2, city, state (dropdown), pincode, country (IN)
Step 3: Shipping    → show calculated options from Shiprocket (standard / express)
Step 4: Payment     → Razorpay modal OR COD toggle
Step 5: Confirm     → order summary, place order CTA
```

Rules:
- Persist checkout state in `sessionStorage` — survives tab refresh, cleared on order completion
- Validate each step server-side before allowing progression (`POST /api/checkout/validate-step`)
- Pincode validation: call Shiprocket serviceability API — show error if unserviceable
- Address stored encrypted at rest (Supabase Vault or column-level encryption)
- Never store card data — Razorpay handles PCI compliance entirely

---

## 3. Tax Calculation (GST — always server-side)

```typescript
// lib/payments/tax.ts
const GST_RATES: Record<string, number> = {
  food_staples:    0.05,  // 5%  — oats, muesli base
  processed_food:  0.12,  // 12% — flavoured muesli, granola bars
  supplements:     0.18,  // 18% — protein powders, capsules
}

export function calculateTax(items: CartItem[]): TaxBreakdown {
  // Returns: { subtotal, taxLines: [{ rate, amount, label }], total }
  // taxLines grouped by rate for GST invoice compliance
}
```

Rules:
- Tax calculated server-side on every `/api/checkout/calculate` call
- Never use client-side tax totals for order creation — always re-calculate on server
- GST invoice generated on order confirmation: CGST + SGST (intra-state) or IGST (inter-state)
- Display: show inclusive pricing on storefront, break out tax in order summary

---

## 4. Shipping Calculation

```typescript
// lib/shipping/calculate.ts
// Calls Shiprocket rate calculator API
export async function getShippingRates(params: {
  pickup_pincode: string   // warehouse pincode
  delivery_pincode: string
  weight_kg: number
  cod: boolean
}): Promise<ShippingOption[]>
// Returns sorted array: [{ courier, days, price, cod_charges }]
```

Rules:
- Free shipping threshold: **₹499** — apply automatically, show savings clearly
- COD charge: ₹50 flat — added to order total, shown separately
- Shipping calculated after address step, before payment step
- Cache Shiprocket rates per `{pincode + weight}` for 10 min (Redis or in-memory LRU)
- If Shiprocket API fails: fallback to flat ₹79 standard / ₹149 express

---

## 5. Discount Codes

```typescript
// lib/payments/discounts.ts
export async function validateDiscount(
  code: string,
  cartTotal: number,
  userId: string | null,
  sessionId: string
): Promise<DiscountResult>
```

Rules:
- Validation entirely server-side (`POST /api/checkout/apply-discount`)
- Rate limit: max **5 attempts / minute / IP** (use Supabase Edge Function + Redis counter)
- Discount types supported: `PERCENTAGE`, `FIXED_AMOUNT`, `FREE_SHIPPING`, `BUY_X_GET_Y`
- Checks before applying:
  1. Code exists and is `active`
  2. `valid_from ≤ now ≤ valid_until`
  3. `usage_count < max_usage` (if set)
  4. `min_cart_value ≤ cartTotal` (if set)
  5. User has not already used this code (if `single_use_per_customer`)
- Increment `usage_count` atomically with Postgres `UPDATE ... WHERE usage_count < max_usage RETURNING *`
- If code invalid: return structured error `{ error: 'INVALID_CODE' | 'EXPIRED' | 'MIN_VALUE' | 'LIMIT_REACHED' | 'ALREADY_USED' }`

---

## 6. Razorpay — Idempotent Payment Webhooks

### Order Creation
```typescript
// app/api/razorpay/create-order/route.ts
// 1. Validate cart server-side (re-verify stock, recalculate total)
// 2. Create Razorpay order via API
// 3. Store { razorpay_order_id, our_order_id, amount, status: 'pending' } in DB
// 4. Return { razorpay_order_id, key_id, amount, currency } to client
// NEVER expose key_secret to client
```

### Payment Verification
```typescript
// app/api/razorpay/verify-payment/route.ts
// 1. Verify HMAC signature: sha256(razorpay_order_id + "|" + razorpay_payment_id, key_secret)
// 2. If valid: update order status → 'confirmed', convert stock reservations
// 3. If invalid: return 400, do not update order
```

### Webhook Handler (idempotent)
```typescript
// app/api/webhooks/razorpay/route.ts
export async function POST(request: Request) {
  // 1. Verify X-Razorpay-Signature header (HMAC-SHA256 with webhook_secret)
  // 2. Extract event: 'payment.captured' | 'payment.failed' | 'refund.created'
  // 3. IDEMPOTENCY CHECK:
  //    SELECT id FROM webhook_events WHERE razorpay_payment_id = $1
  //    If exists → return 200 immediately (already processed)
  // 4. INSERT into webhook_events first (idempotency key)
  // 5. Process event in a transaction
  // 6. Return 200
}
```

```sql
-- webhook_events table (idempotency store)
CREATE TABLE webhook_events (
  id                  uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  razorpay_payment_id text UNIQUE NOT NULL,
  event_type          text NOT NULL,
  payload             jsonb NOT NULL,
  processed_at        timestamptz DEFAULT now()
);
```

### Order Status Machine
```
pending → confirmed → packed → shipped → out_for_delivery → delivered
                   ↘ cancelled
delivered → return_requested → returned → refunded
```

Rules:
- Status transitions are append-only — log each transition in `order_status_history`
- Never allow backward transitions (e.g. `shipped → confirmed`)
- Shiprocket tracking webhook updates status: `shipped`, `out_for_delivery`, `delivered`

---

## Checklist

```
[ ] Stock reserved on Add to Cart (not on checkout start)
[ ] Expired reservations released by cron every 5 min
[ ] Tax calculated server-side, never trusted from client
[ ] Shipping rates fetched from Shiprocket after address entry
[ ] Free shipping applied automatically at ₹499
[ ] Discount code validated server-side with rate limiting
[ ] Razorpay key_secret never sent to browser
[ ] HMAC signature verified on payment verify endpoint
[ ] Webhook handler checks idempotency before processing
[ ] webhook_events table has UNIQUE constraint on razorpay_payment_id
[ ] Order status transitions logged in order_status_history
[ ] COD orders move to 'confirmed' after COD webhook from Shiprocket
[ ] Refunds initiated via Razorpay API, status reflected in DB
```
