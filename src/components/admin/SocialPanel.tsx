import { useState } from 'react';
import { ArrowDown, ArrowUp, Loader2, Plus, Trash2 } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { SOCIAL_LABELS, SOCIAL_PLATFORMS, type SocialLink } from '../../types';
import { useSettings } from '../../lib/store';
import { Field, SaveBar, Select, TextInput, Toggle } from './fields';

function emptyLink(order: number): SocialLink {
  return {
    id: crypto.randomUUID(),
    platform: 'instagram',
    account_name: '',
    url: '',
    label: '',
    active: true,
    sort_order: order,
  };
}

export function SocialPanel() {
  const { socialLinks, refreshSocial } = useSettings();
  const [draft, setDraft] = useState<SocialLink[]>(socialLinks);
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!dirty && draft !== socialLinks) {
    setDraft(socialLinks);
  }

  const update = (id: string, patch: Partial<SocialLink>) => {
    setDraft(draft.map((l) => (l.id === id ? { ...l, ...patch } : l)));
    setDirty(true);
    setSaved(false);
  };

  const move = (index: number, dir: -1 | 1) => {
    const next = [...draft];
    const target = index + dir;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    setDraft(next.map((l, i) => ({ ...l, sort_order: i })));
    setDirty(true);
    setSaved(false);
  };

  const remove = (id: string) => {
    setDraft(draft.filter((l) => l.id !== id));
    setDirty(true);
    setSaved(false);
  };

  const save = async () => {
    setSaving(true);
    setError(null);
    const keep = new Set(draft.filter((l) => l.url.trim()).map((l) => l.id));
    const toDelete = socialLinks.filter((l) => !keep.has(l.id)).map((l) => l.id);
    if (toDelete.length) {
      const { error: delErr } = await supabase.from('social_links').delete().in('id', toDelete);
      if (delErr) { setSaving(false); setError(delErr.message); return; }
    }
    const rows = draft
      .filter((l) => l.url.trim())
      .map((l, i) => ({
        id: socialLinks.some((s) => s.id === l.id) ? l.id : undefined,
        platform: l.platform,
        account_name: l.account_name || null,
        url: l.url.trim(),
        label: l.label || null,
        active: l.active,
        sort_order: i,
      }));
    const { error: upErr } = await supabase.from('social_links').upsert(rows, { onConflict: 'id' });
    setSaving(false);
    if (upErr) setError(upErr.message);
    else {
      setSaved(true);
      setDirty(false);
      await refreshSocial();
    }
  };

  return (
    <div className="panel">
      <h2>Social Media & Contact Links</h2>
      <p className="panel-desc">Add accounts, reorder them, and switch them on or off. Active links appear in the footer and contact page automatically.</p>

      {draft.map((link, i) => (
        <div key={link.id} className="social-row">
          <div className="social-row-head">
            <strong>{SOCIAL_LABELS[link.platform] || link.platform} {i + 1}</strong>
            <div className="social-row-actions">
              <button className="icon-btn sm" onClick={() => move(i, -1)} disabled={i === 0} aria-label="Move up"><ArrowUp size={14} /></button>
              <button className="icon-btn sm" onClick={() => move(i, 1)} disabled={i === draft.length - 1} aria-label="Move down"><ArrowDown size={14} /></button>
              <button className="icon-btn sm danger" onClick={() => remove(link.id)} aria-label="Delete"><Trash2 size={14} /></button>
            </div>
          </div>
          <div className="field-grid three">
            <Field label="Platform">
              <Select value={link.platform} onChange={(e) => update(link.id, { platform: e.target.value })}>
                {SOCIAL_PLATFORMS.map((p) => (
                  <option key={p} value={p}>{SOCIAL_LABELS[p]}</option>
                ))}
              </Select>
            </Field>
            <Field label="Account name (optional)">
              <TextInput value={link.account_name ?? ''} onChange={(e) => update(link.id, { account_name: e.target.value })} placeholder="@mystore" />
            </Field>
            <Field label="Display label (optional)">
              <TextInput value={link.label ?? ''} onChange={(e) => update(link.id, { label: e.target.value })} placeholder="Follow us" />
            </Field>
          </div>
          <Field label={link.platform === 'whatsapp' ? 'WhatsApp number' : 'Profile URL'}>
            <TextInput
              value={link.url}
              dir={link.platform === 'whatsapp' ? 'ltr' : undefined}
              onChange={(e) => update(link.id, { url: e.target.value })}
              placeholder={link.platform === 'whatsapp' ? '+212 600 000 000' : `https://${link.platform}.com/mystore`}
            />
          </Field>
          <Toggle checked={link.active} onChange={(v) => update(link.id, { active: v })} label={link.active ? 'Active — visible on site' : 'Hidden'} />
        </div>
      ))}

      <button
        className="btn btn-ghost add-social"
        onClick={() => { setDraft([...draft, emptyLink(draft.length)]); setDirty(true); }}
      >
        <Plus size={16} /> Add social media account
      </button>

      <SaveBar onSave={save} saving={saving} saved={saved} error={error} />
      {saving && <Loader2 size={16} className="spin" />}
    </div>
  );
}
