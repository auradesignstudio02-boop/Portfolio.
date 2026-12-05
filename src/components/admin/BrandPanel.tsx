import { useState } from 'react';
import type { SiteSettings } from '../../types';
import { Field, ImageField, SaveBar, TextArea, TextInput, TrilingualField } from './fields';
import { supabase } from '../../lib/supabase';

export function BrandPanel({ settings, reload }: { settings: SiteSettings; reload: () => Promise<void> }) {
  const [draft, setDraft] = useState<SiteSettings>(settings);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const b = draft.brand;

  const set = (patch: Partial<SiteSettings['brand']>) => {
    setDraft({ ...draft, brand: { ...b, ...patch } });
    setSaved(false);
  };

  const save = async () => {
    setSaving(true);
    setError(null);
    const { error: err } = await supabase
      .from('site_settings')
      .upsert({ id: 'default', data: draft, updated_at: new Date().toISOString() });
    setSaving(false);
    if (err) setError(err.message);
    else setSaved(true);
  };

  return (
    <div className="panel">
      <h2>Brand Identity</h2>
      <p className="panel-desc">Your store name, logo, contact details and descriptions. Everything here appears across the whole website.</p>

      <div className="field-grid">
        <Field label="Brand / Store name">
          <TextInput value={b.name} onChange={(e) => set({ name: e.target.value })} />
        </Field>
        <Field label="Location (city, country)">
          <TextInput value={b.location} onChange={(e) => set({ location: e.target.value })} dir="ltr" />
        </Field>
        <Field label="Contact email">
          <TextInput type="email" value={b.email} onChange={(e) => set({ email: e.target.value })} dir="ltr" />
        </Field>
        <Field label="Phone number">
          <TextInput value={b.phone} onChange={(e) => set({ phone: e.target.value })} dir="ltr" />
        </Field>
        <Field label="WhatsApp number" hint="International format, e.g. +212 600 000 000">
          <TextInput value={b.whatsapp} onChange={(e) => set({ whatsapp: e.target.value })} dir="ltr" />
        </Field>
      </div>

      <ImageField label="Logo" value={b.logoUrl} onChange={(url) => set({ logoUrl: url })} prefix="logos" />
      <ImageField label="Favicon (browser tab icon)" value={b.faviconUrl} onChange={(url) => set({ faviconUrl: url })} prefix="favicons" />

      <TrilingualField label="Slogan" value={b.slogan} onChange={(v) => set({ slogan: v })} />
      <TrilingualField label="Short brand description" value={b.shortDescription} onChange={(v) => set({ shortDescription: v })} multiline />
      <TrilingualField label="Short About Us text" value={b.aboutShort} onChange={(v) => set({ aboutShort: v })} />
      <TrilingualField label="Full About Us story" value={b.aboutFull} onChange={(v) => set({ aboutFull: v })} multiline />
      <TrilingualField label="Business address" value={b.address} onChange={(v) => set({ address: v })} />
      <TrilingualField label="Working hours" value={b.hours} onChange={(v) => set({ hours: v })} />

      <SaveBar onSave={save} saving={saving} saved={saved} error={error} />
      {saved && <button className="btn btn-ghost btn-sm" onClick={reload}>Reload saved version</button>}
    </div>
  );
}
