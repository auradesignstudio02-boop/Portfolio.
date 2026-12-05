/*
# Website identity, content and social links storage

1. New Tables
- `site_settings`: single row ("default") holding the whole website configuration as JSON —
  brand identity, trilingual content (Arabic / French / English) and appearance (colors, fonts, layouts).
- `social_links`: one row per social media account (platform, URL, optional label,
  enabled flag, display order).

2. Security
- RLS enabled on both tables.
- Everyone (visitors) may READ settings and social links — this is the public website content.
- Only signed-in administrators may INSERT / UPDATE / DELETE.
- Grants: SELECT for anon + authenticated; writes for authenticated only.

3. Storage
- New public storage bucket `brand-assets` for uploaded logos and favicons.
- Public read on that bucket; uploads/edits only for signed-in admins.

4. Notes
- Safe to re-run (idempotent statements).
- A default empty settings row is seeded; the app merges it with built-in defaults.
*/

CREATE TABLE IF NOT EXISTS site_settings (
  id text PRIMARY KEY DEFAULT 'default',
  data jsonb NOT NULL DEFAULT '{}'::jsonb,
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS social_links (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  platform text NOT NULL,
  account_name text,
  url text NOT NULL,
  label text,
  active boolean NOT NULL DEFAULT true,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE social_links ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON site_settings, social_links TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON site_settings, social_links TO authenticated;

DROP POLICY IF EXISTS "Public read settings" ON site_settings;
CREATE POLICY "Public read settings" ON site_settings FOR SELECT
TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Admins insert settings" ON site_settings;
CREATE POLICY "Admins insert settings" ON site_settings FOR INSERT
TO authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "Admins update settings" ON site_settings;
CREATE POLICY "Admins update settings" ON site_settings FOR UPDATE
TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Admins delete settings" ON site_settings;
CREATE POLICY "Admins delete settings" ON site_settings FOR DELETE
TO authenticated USING (true);

DROP POLICY IF EXISTS "Public read social links" ON social_links;
CREATE POLICY "Public read social links" ON social_links FOR SELECT
TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Admins insert social links" ON social_links;
CREATE POLICY "Admins insert social links" ON social_links FOR INSERT
TO authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "Admins update social links" ON social_links;
CREATE POLICY "Admins update social links" ON social_links FOR UPDATE
TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Admins delete social links" ON social_links;
CREATE POLICY "Admins delete social links" ON social_links FOR DELETE
TO authenticated USING (true);

INSERT INTO site_settings (id) VALUES ('default') ON CONFLICT (id) DO NOTHING;

INSERT INTO storage.buckets (id, name, public)
VALUES ('brand-assets', 'brand-assets', true)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "Public read brand assets" ON storage.objects;
CREATE POLICY "Public read brand assets" ON storage.objects FOR SELECT
TO anon, authenticated USING (bucket_id = 'brand-assets');

DROP POLICY IF EXISTS "Admins upload brand assets" ON storage.objects;
CREATE POLICY "Admins upload brand assets" ON storage.objects FOR INSERT
TO authenticated WITH CHECK (bucket_id = 'brand-assets');

DROP POLICY IF EXISTS "Admins update brand assets" ON storage.objects;
CREATE POLICY "Admins update brand assets" ON storage.objects FOR UPDATE
TO authenticated USING (bucket_id = 'brand-assets') WITH CHECK (bucket_id = 'brand-assets');

DROP POLICY IF EXISTS "Admins delete brand assets" ON storage.objects;
CREATE POLICY "Admins delete brand assets" ON storage.objects FOR DELETE
TO authenticated USING (bucket_id = 'brand-assets');