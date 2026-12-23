-- Run this in Supabase SQL Editor: https://supabase.com/dashboard

-- ── REVIEWS TABLE ────────────────────────────────────────────
create table if not exists reviews (
  id uuid primary key default gen_random_uuid(),
  product_slug text not null,
  reviewer_name text not null,
  reviewer_city text default '',
  rating int not null check (rating between 1 and 5),
  title text default '',
  body text not null,
  product_quality int default 5 check (product_quality between 1 and 5),
  delivery_rating int default 5 check (delivery_rating between 1 and 5),
  value_rating int default 5 check (value_rating between 1 and 5),
  status text default 'pending' check (status in ('pending','approved','rejected')),
  created_at timestamptz default now()
);

alter table reviews enable row level security;
create policy "Anyone can submit review" on reviews for insert to anon with check (true);
create policy "Public can read approved reviews" on reviews for select to anon using (status = 'approved');

-- ── ABANDONED CARTS TABLE ────────────────────────────────────
-- Tracks users who added to cart but didn't order on WhatsApp
create table if not exists abandoned_carts (
  id uuid primary key default gen_random_uuid(),
  session_id text unique not null,
  phone text,            -- captured from optional field in cart
  items jsonb,           -- cart items as JSON
  total numeric,
  status text default 'abandoned' check (status in ('abandoned','recovered','ignored')),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table abandoned_carts enable row level security;
create policy "Anyone can save cart" on abandoned_carts for insert to anon with check (true);
create policy "Anyone can update cart" on abandoned_carts for update to anon using (true);

-- ── HOW TO USE abandoned_carts ───────────────────────────────
-- 1. Go to Supabase Dashboard → Table Editor → abandoned_carts
-- 2. You will see carts where users added items but never ordered
-- 3. If phone is not null, send them a WhatsApp manually:
--    "Hi! You left [product] in your BreakFit cart. Ready to order? break-fit.in"
-- 4. Mark status = 'recovered' once they order, 'ignored' to skip
