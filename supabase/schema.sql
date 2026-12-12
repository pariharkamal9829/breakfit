-- BreakFit Supabase Database Schema
-- Run this in your Supabase SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Products table
CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  price INTEGER NOT NULL,
  image_url TEXT,
  category TEXT,
  weight TEXT,
  stock INTEGER DEFAULT 0,
  features TEXT[],
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Orders table
CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_id TEXT UNIQUE NOT NULL,
  user_id UUID REFERENCES auth.users(id),
  customer_name TEXT NOT NULL,
  customer_email TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  shipping_address TEXT NOT NULL,
  shipping_city TEXT NOT NULL,
  shipping_state TEXT NOT NULL,
  shipping_pincode TEXT NOT NULL,
  total_amount INTEGER NOT NULL,
  razorpay_order_id TEXT UNIQUE NOT NULL,
  razorpay_payment_id TEXT,
  payment_status TEXT DEFAULT 'pending' CHECK (payment_status IN ('pending', 'success', 'failed')),
  order_status TEXT DEFAULT 'pending' CHECK (order_status IN ('pending', 'confirmed', 'shipped', 'delivered', 'cancelled')),
  shiprocket_order_id TEXT,
  awb_code TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Order items table
CREATE TABLE order_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id),
  quantity INTEGER NOT NULL,
  price INTEGER NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Shipments table
CREATE TABLE shipments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
  awb_code TEXT NOT NULL,
  courier_name TEXT,
  tracking_url TEXT,
  current_status TEXT,
  shipped_at TIMESTAMPTZ,
  delivered_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Insert sample products
INSERT INTO products (name, slug, description, price, image_url, category, weight, stock, features) VALUES
(
  'Premium Muesli',
  'premium-muesli',
  'Handcrafted blend of rolled oats, nuts, seeds, and dried fruits. No added sugar. High in fiber and protein.',
  350,
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2Aq3jqP-1mK_8vY0xVZE9fN7fQvAzBnMvCQ&s',
  'breakfast',
  '500g',
  50,
  ARRAY['100% natural ingredients', 'No added sugar or preservatives', 'Rich in fiber & protein', 'Handcrafted in small batches', 'Perfect breakfast or snack']
),
(
  'Roasted Protein Beans',
  'protein-beans',
  'Crunchy roasted chickpeas packed with plant protein. Perfect guilt-free snack for any time of day.',
  199,
  '/images/protein-beans.jpg',
  'snacks',
  '200g',
  100,
  ARRAY['High protein snack', 'Roasted, not fried', 'Zero cholesterol', 'Rich in fiber', 'Satisfying crunch']
),
(
  'Raw Forest Honey',
  'raw-honey',
  'Pure, unprocessed honey sourced directly from forest hives. Rich in antioxidants and natural enzymes.',
  499,
  '/images/honey.jpg',
  'sweeteners',
  '500g',
  30,
  ARRAY['100% pure & raw', 'No heating or processing', 'Direct from forest hives', 'Rich in antioxidants', 'Natural immunity booster']
);

-- Create indexes for better performance
CREATE INDEX idx_orders_customer_email ON orders(customer_email);
CREATE INDEX idx_orders_order_id ON orders(order_id);
CREATE INDEX idx_orders_awb_code ON orders(awb_code);
CREATE INDEX idx_shipments_awb_code ON shipments(awb_code);

-- Row Level Security (RLS) Policies
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE shipments ENABLE ROW LEVEL SECURITY;

-- Public read access to products
CREATE POLICY "Public can view products" ON products
  FOR SELECT USING (true);

-- Users can view their own orders
CREATE POLICY "Users can view own orders" ON orders
  FOR SELECT USING (auth.uid() = user_id OR user_id IS NULL);

-- Service role can insert/update orders
CREATE POLICY "Service can manage orders" ON orders
  FOR ALL USING (true);

-- Similar policies for order_items and shipments
CREATE POLICY "Users can view own order items" ON order_items
  FOR SELECT USING (
    order_id IN (SELECT id FROM orders WHERE user_id = auth.uid() OR user_id IS NULL)
  );

CREATE POLICY "Users can view own shipments" ON shipments
  FOR SELECT USING (
    order_id IN (SELECT id FROM orders WHERE user_id = auth.uid() OR user_id IS NULL)
  );
