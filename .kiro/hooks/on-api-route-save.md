# Hook: on-api-route-save
# Trigger: file save under app/api/
# Event: afterFileSave
# Pattern: app/api/**/*.ts

When any API route file is saved, check:

1. Payment routes (razorpay/): confirm that any webhook handler contains an
   idempotency check (look for `webhook_events` table query or equivalent).
   Warn if a Razorpay webhook handler lacks idempotency logic.

2. Discount routes: confirm server-side rate limiting logic is present (look for
   rate limit check or comment). Warn if absent.

3. Response format: confirm the route returns `Response.json(...)` or `NextResponse.json(...)`,
   not a plain object. Warn if a plain object return is detected.

4. Secret exposure: warn if `RAZORPAY_KEY_SECRET`, `SUPABASE_SERVICE_ROLE_KEY`,
   or any `_SECRET` / `_PRIVATE` env variable name appears to be returned in a
   response body or logged to console.

Silent on pass. One-line ⚠️ warning per failure.
