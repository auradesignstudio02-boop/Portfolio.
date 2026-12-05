import { useMemo, useState } from 'react';
import { Check, Eye, RotateCcw, Save } from 'lucide-react';
import type { Appearance, SiteSettings } from '../../types';
import { FONT_OPTIONS } from '../../types';
import { supabase } from '../../lib/supabase';
import { useSettings } from '../../lib/store';
import { applyAppearance, isLight } from '../../lib/theme';
import { Field, SaveBar, Select } from './fields';

const COLOR_FIELDS: { key: keyof Appearance; label: string }[] = [
  { key: 'primary', label: 'Primary brand color' },
  { key: 'secondary', label: 'Secondary color' },
  { key: 'background', label: 'Background color' },
  { key: 'button', label: 'Button color' },
  { key: 'buttonText', label: 'Button text color' },
];

const DEFAULTS = {
  primary: '#0F766E', secondary: '#C2410C', background: '#FAF8F5',
  button: '#0F766E', buttonText: '#FFFFFF',
  fontHeading: 'Fraunces', fontBody: 'Inter', logoSize: 40,
  headerLayout: 'classic' as const, footerStyle: 'dark' as const, radius: 14,
};

export function AppearancePanel({ settings }: { settings: SiteSettings }) {
  const { settings: liveSettings } = useSettings();
  const [draft, setDraft] = useState<Appearance>(settings.appearance);
  const [previewing, setPreviewing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const set = (patch: Partial<Appearance>) => {
    const next = { ...draft, ...patch };
    setDraft(next);
    setSaved(false);
    if (previewing) applyAppearance(next);
  };

  const startPreview = () => {
    applyAppearance(draft);
    setPreviewing(true);
  };

  const stopPreview = () => {
    applyAppearance(liveSettings.appearance);
    setPreviewing(false);
  };

  const reset = () => {
    setDraft(DEFAULTS);
    if (previewing) applyAppearance(DEFAULTS);
    setSaved(false);
  };

  const save = async () => {
    setSaving(true);
    setError(null);
    const next: SiteSettings = { ...settings, appearance: draft };
    const { error: err } = await supabase
      .from('site_settings')
      .upsert({ id: 'default', data: next, updated_at: new Date().toISOString() });
    setSaving(false);
    if (err) setError(err.message);
    else {
      setSaved(true);
      setPreviewing(false);
    }
  };

  const previewStyle = useMemo(
    () => ({ background: draft.background, color: isLight(draft.background) ? '#1a1a1a' : '#ffffff' }),
    [draft.background],
  );

  return (
    <div className="panel">
      <h2>Website Appearance</h2>
      <p className="panel-desc">Colors, fonts, logo size and layouts. Use Preview to see changes on the page before publishing.</p>

      <div className="field-grid two">
        {COLOR_FIELDS.map((f) => (
          <Field key={f.key} label={f.label}>
            <div className="color-row">
              <input
                type="color"
                value={draft[f.key] as string}
                onChange={(e) => set({ [f.key]: e.target.value } as Partial<Appearance>)}
              />
              <input
                className="admin-input"
                value={draft[f.key] as string}
                dir="ltr"
                onChange={(e) => set({ [f.key]: e.target.value } as Partial<Appearance>)}
              />
            </div>
          </Field>
        ))}
      </div>

      <div className="field-grid two">
        <Field label="Heading font">
          <Select value={draft.fontHeading} onChange={(e) => set({ fontHeading: e.target.value })}>
            {FONT_OPTIONS.map((f) => <option key={f} value={f}>{f}</option>)}
          </Select>
        </Field>
        <Field label="Body font">
          <Select value={draft.fontBody} onChange={(e) => set({ fontBody: e.target.value })}>
            {FONT_OPTIONS.map((f) => <option key={f} value={f}>{f}</option>)}
          </Select>
        </Field>
        <Field label="Header layout">
          <Select value={draft.headerLayout} onChange={(e) => set({ headerLayout: e.target.value as Appearance['headerLayout'] })}>
            <option value="classic">Classic — logo left, menu right</option>
            <option value="centered">Centered — logo above menu</option>
            <option value="minimal">Minimal — light, borderless</option>
          </Select>
        </Field>
        <Field label="Footer appearance">
          <Select value={draft.footerStyle} onChange={(e) => set({ footerStyle: e.target.value as Appearance['footerStyle'] })}>
            <option value="light">Light</option>
            <option value="dark">Dark</option>
            <option value="accent">Brand accent</option>
          </Select>
        </Field>
        <Field label={`Logo size: ${draft.logoSize}px`}>
          <input type="range" min={24} max={72} step={4} value={draft.logoSize} onChange={(e) => set({ logoSize: Number(e.target.value) })} />
        </Field>
        <Field label={`Corner roundness: ${draft.radius}px`}>
          <input type="range" min={0} max={24} step={2} value={draft.radius} onChange={(e) => set({ radius: Number(e.target.value) })} />
        </Field>
      </div>

      <div className="preview-strip" style={previewStyle}>
        <div className="preview-sample">
          <span className="preview-heading" style={{ fontFamily: `'${draft.fontHeading}', serif` }}>{settings.brand.name}</span>
          <span className="preview-body" style={{ fontFamily: `'${draft.fontBody}', sans-serif` }}>
            {settings.content.promoEnabled ? 'Promo banner + buttons preview' : 'Buttons preview'}
          </span>
          <span className="preview-btn" style={{ background: draft.button, color: draft.buttonText, borderRadius: draft.radius }}>Button</span>
        </div>
      </div>

      <div className="save-bar">
        {!previewing ? (
          <button className="btn btn-ghost" onClick={startPreview}><Eye size={16} /> Preview changes</button>
        ) : (
          <button className="btn btn-ghost" onClick={stopPreview}><RotateCcw size={16} /> Stop preview</button>
        )}
        <button className="btn btn-primary" onClick={save} disabled={saving}>
          {saving ? 'Saving...' : saved ? <><Check size={16} /> Saved</> : <><Save size={16} /> Save & publish</>}
        </button>
        <button className="btn btn-ghost" onClick={reset}><RotateCcw size={16} /> Reset to defaults</button>
      </div>
      {saved && !error && <span className="success-msg inline"><Check size={14} /> Appearance published</span>}
      {error && <span className="error-msg">{error}</span>}
      {previewing && <p className="field-hint">Preview is active on the live page — publish or stop preview to restore.</p>}
    </div>
  );
}
