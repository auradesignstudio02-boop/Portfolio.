import { useRef, useState } from 'react';
import { Check, AlertCircle, Globe, ImagePlus, Loader2, X } from 'lucide-react';
import type { Lang, Trilingual } from '../../types';
import { LANGS } from '../../lib/store';
import { uploadImage } from '../../lib/upload';

export function Field({ label, children, hint }: { label: string; children: React.ReactNode; hint?: string }) {
  return (
    <label className="admin-field">
      <span className="field-label">{label}</span>
      {children}
      {hint && <span className="field-hint">{hint}</span>}
    </label>
  );
}

export function TextInput(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input className="admin-input" {...props} />;
}

export function TextArea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className="admin-input" rows={3} {...props} />;
}

export function Select(props: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return <select className="admin-input" {...props} />;
}

export function TrilingualField({
  label, value, onChange, multiline,
}: { label: string; value: Trilingual; onChange: (v: Trilingual) => void; multiline?: boolean }) {
  const [activeLang, setActiveLang] = useState<Lang>('en');
  const Input = multiline ? TextArea : TextInput;
  return (
    <div className="admin-field">
      <div className="field-label-row">
        <span className="field-label">{label}</span>
        <div className="lang-tabs">
          {LANGS.map((l) => (
            <button
              key={l.code}
              type="button"
              className={`lang-tab ${activeLang === l.code ? 'active' : ''}`}
              onClick={() => setActiveLang(l.code)}
            >
              {l.short}
            </button>
          ))}
        </div>
      </div>
      <Input
        value={value?.[activeLang] ?? ''}
        dir={activeLang === 'ar' ? 'rtl' : 'ltr'}
        onChange={(e) => onChange({ ...value, [activeLang]: e.target.value })}
        placeholder={`In ${LANGS.find((l) => l.code === activeLang)?.label}`}
      />
    </div>
  );
}

export function ImageField({
  label, value, onChange, prefix,
}: { label: string; value: string; onChange: (url: string) => void; prefix: string }) {
  const ref = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const handle = async (file: File | undefined) => {
    if (!file) return;
    setBusy(true);
    setError('');
    try {
      onChange(await uploadImage(file, prefix));
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Upload failed');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="admin-field">
      <span className="field-label">{label}</span>
      <div className="image-field">
        {value ? (
          <div className="image-preview">
            <img src={value} alt={label} />
            <button type="button" className="image-remove" onClick={() => onChange('')} aria-label="Remove">
              <X size={14} />
            </button>
          </div>
        ) : (
          <button type="button" className="upload-btn" onClick={() => ref.current?.click()} disabled={busy}>
            {busy ? <Loader2 size={16} className="spin" /> : <ImagePlus size={16} />}
            {busy ? 'Uploading...' : 'Choose image'}
          </button>
        )}
        {value && (
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => ref.current?.click()} disabled={busy}>
            <ImagePlus size={14} /> Replace
          </button>
        )}
      </div>
      <input ref={ref} type="file" accept="image/*" hidden onChange={(e) => handle(e.target.files?.[0])} />
      {error && <span className="error-msg"><AlertCircle size={14} /> {error}</span>}
    </div>
  );
}

export function SaveBar({ onSave, saving, saved, error, children }: {
  onSave: () => void;
  saving: boolean;
  saved: boolean;
  error: string | null;
  children?: React.ReactNode;
}) {
  return (
    <div className="save-bar">
      <button className="btn btn-primary" onClick={onSave} disabled={saving}>
        {saving ? <Loader2 size={16} className="spin" /> : saved ? <Check size={16} /> : <Globe size={16} />}
        {saving ? 'Saving...' : saved ? 'Saved' : 'Save & publish'}
      </button>
      {children}
      {saved && !error && <span className="success-msg inline"><Check size={14} /> Published live</span>}
      {error && <span className="error-msg"><AlertCircle size={14} /> {error}</span>}
    </div>
  );
}

export function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button type="button" className={`toggle ${checked ? 'on' : ''}`} onClick={() => onChange(!checked)} role="switch" aria-checked={checked}>
      <span className="toggle-track"><span className="toggle-thumb" /></span>
      <span>{label}</span>
    </button>
  );
}
