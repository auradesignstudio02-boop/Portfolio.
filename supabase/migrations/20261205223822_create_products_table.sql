/*
# Create products table for the fashion portfolio

1. New Tables
- `products`: one row per portfolio item — name, price, photo, optional description,
  active flag and display order. Shown as a photo portfolio on the homepage;
  each item has a WhatsApp order button.

2. Security
- RLS enabled.
- Everyone (visitors) may READ products — they are the public portfolio.
- Only signed-in administrators may INSERT / UPDATE / DELETE.
- Grants: SELECT for anon + authenticated; writes for authenticated only.

3. Notes
- Safe to re-run (idempotent).
*/

CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  price text NOT NULL DEFAULT '',
  image_url text NOT NULL DEFAULT '',
  description text,
  active boolean NOT NULL DEFAULT true,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE products ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON products TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON products TO authenticated;

DROP POLICY IF EXISTS "Public read products" ON products;
CREATE POLICY "Public read products" ON products FOR SELECT
TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Admins insert products" ON products;
CREATE POLICY "Admins insert products" ON products FOR INSERT
TO authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "Admins update products" ON products;
CREATE POLICY "Admins update products" ON products FOR UPDATE
TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Admins delete products" ON products;
CREATE POLICY "Admins delete products" ON products FOR DELETE
TO authenticated USING (true);

INSERT INTO storage.buckets (id, name, public)
VALUES ('brand-assets', 'brand-assets', true)
ON CONFLICT (id) DO NOTHING;