import { useState } from 'react';
import type { SiteSettings } from '../../types';
import { SaveBar, TextArea, TextInput, TrilingualField, Toggle } from './fields';
import { supabase } from '../../lib/supabase';

export function ContentPanel({ settings }: { settings: SiteSettings }) {
  const [draft, setDraft] = useState<SiteSettings>(settings);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const c = draft.content;

  const set = (patch: Partial<SiteSettings['content']>) => {
    setDraft({ ...draft, content: { ...c, ...patch } });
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
      <h2>Website Content</h2>
      <p className="panel-desc">Edit the text and images visitors see on every page. Each field has English, French and Arabic tabs.</p>

      <h3>Navigation</h3>
      <div className="field-grid two">
        <TrilingualField label="Home label" value={c.navHome} onChange={(v) => set({ navHome: v })} />
        <TrilingualField label="Shop label" value={c.navShop} onChange={(v) => set({ navShop: v })} />
        <TrilingualField label="About label" value={c.navAbout} onChange={(v) => set({ navAbout: v })} />
        <TrilingualField label="Contact label" value={c.navContact} onChange={(v) => set({ navContact: v })} />
      </div>

      <h3>الصفحة الرئيسية (المعرض)</h3>
      <TrilingualField label="العنوان الرئيسي" value={c.heroHeadline} onChange={(v) => set({ heroHeadline: v })} />
      <TrilingualField label="النص التوضيحي" value={c.heroSubtext} onChange={(v) => set({ heroSubtext: v })} multiline />

      <h3>Promotional banner</h3>
      <Toggle checked={c.promoEnabled} onChange={(v) => set({ promoEnabled: v })} label={c.promoEnabled ? 'Banner visible' : 'Banner hidden'} />
      <TrilingualField label="Banner text" value={c.promoText} onChange={(v) => set({ promoText: v })} />

      <h3>Featured products section</h3>
      <div className="field-grid two">
        <TrilingualField label="Section title" value={c.featuredTitle} onChange={(v) => set({ featuredTitle: v })} />
        <TrilingualField label="Section subtitle" value={c.featuredSubtitle} onChange={(v) => set({ featuredSubtitle: v })} />
      </div>

      <h3>Footer & policies</h3>
      <TrilingualField label="Footer text" value={c.footerText} onChange={(v) => set({ footerText: v })} />
      <TrilingualField label="Copyright text" value={c.copyright} onChange={(v) => set({ copyright: v })} />
      <TrilingualField label="Shipping policy" value={c.policyShipping} onChange={(v) => set({ policyShipping: v })} multiline />
      <TrilingualField label="Returns policy" value={c.policyReturns} onChange={(v) => set({ policyReturns: v })} multiline />
      <TrilingualField label="Privacy policy" value={c.policyPrivacy} onChange={(v) => set({ policyPrivacy: v })} multiline />

      <SaveBar onSave={save} saving={saving} saved={saved} error={error} />
    </div>
  );
}
