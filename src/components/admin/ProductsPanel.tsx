import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUp, Plus, Trash2 } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { useSettings, type PortfolioItem } from '../../lib/store';
import { Field, ImageField, SaveBar, TextInput } from './fields';

function emptyItem(order: number): PortfolioItem {
  return {
    id: crypto.randomUUID(),
    name: '',
    price: '',
    image_url: '',
    description: '',
    active: true,
    sort_order: order,
  };
}

export function ProductsPanel() {
  const { products, refreshProducts } = useSettings();
  const [draft, setDraft] = useState<PortfolioItem[]>(products);
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!dirty) setDraft(products);
  }, [products, dirty]);

  const update = (id: string, patch: Partial<PortfolioItem>) => {
    setDraft(draft.map((p) => (p.id === id ? { ...p, ...patch } : p)));
    setDirty(true);
    setSaved(false);
  };

  const move = (index: number, dir: -1 | 1) => {
    const next = [...draft];
    const target = index + dir;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    setDraft(next.map((p, i) => ({ ...p, sort_order: i })));
    setDirty(true);
    setSaved(false);
  };

  const remove = (id: string) => {
    setDraft(draft.filter((p) => p.id !== id));
    setDirty(true);
    setSaved(false);
  };

  const save = async () => {
    setSaving(true);
    setError(null);
    const keep = new Set(draft.filter((p) => p.name.trim() && p.image_url).map((p) => p.id));
    const toDelete = products.filter((p) => !keep.has(p.id)).map((p) => p.id);
    if (toDelete.length) {
      const { error: delErr } = await supabase.from('products').delete().in('id', toDelete);
      if (delErr) { setSaving(false); setError(delErr.message); return; }
    }
    const rows = draft
      .filter((p) => p.name.trim() && p.image_url)
      .map((p, i) => ({
        id: products.some((s) => s.id === p.id) ? p.id : undefined,
        name: p.name.trim(),
        price: p.price.trim(),
        image_url: p.image_url,
        description: p.description || null,
        active: p.active,
        sort_order: i,
      }));
    const { error: upErr } = await supabase.from('products').upsert(rows, { onConflict: 'id' });
    setSaving(false);
    if (upErr) setError(upErr.message);
    else {
      setSaved(true);
      setDirty(false);
      await refreshProducts();
    }
  };

  return (
    <div className="panel">
      <h2>معرض المنتجات (البورتفوليو)</h2>
      <p className="panel-desc">أضف صور المنتجات وأسعارها. كل منتج يظهر في الصفحة الرئيسية مع زر طلب عبر واتساب. استخدم الأسهم لترتيب الصور.</p>

      {draft.map((item, i) => (
        <div key={item.id} className="social-row">
          <div className="social-row-head">
            <strong>منتج {i + 1}</strong>
            <div className="social-row-actions">
              <button className="icon-btn sm" onClick={() => move(i, -1)} disabled={i === 0} aria-label="Move up"><ArrowUp size={14} /></button>
              <button className="icon-btn sm" onClick={() => move(i, 1)} disabled={i === draft.length - 1} aria-label="Move down"><ArrowDown size={14} /></button>
              <button className="icon-btn sm danger" onClick={() => remove(item.id)} aria-label="Delete"><Trash2 size={14} /></button>
            </div>
          </div>
          <ImageField label="صورة المنتج" value={item.image_url} onChange={(url) => update(item.id, { image_url: url })} prefix="products" />
          <div className="field-grid three">
            <Field label="اسم المنتج">
              <TextInput value={item.name} onChange={(e) => update(item.id, { name: e.target.value })} placeholder="فستان سواريه" />
            </Field>
            <Field label="السعر">
              <TextInput value={item.price} onChange={(e) => update(item.id, { price: e.target.value })} placeholder="450 د.م" />
            </Field>
            <Field label="وصف قصير (اختياري)">
              <TextInput value={item.description ?? ''} onChange={(e) => update(item.id, { description: e.target.value })} placeholder="قماش فاخر" />
            </Field>
          </div>
          <button
            type="button"
            className={`toggle ${item.active ? 'on' : ''}`}
            onClick={() => update(item.id, { active: !item.active })}
          >
            <span className="toggle-track"><span className="toggle-thumb" /></span>
            {item.active ? 'ظاهر في الموقع' : 'مخفي'}
          </button>
        </div>
      ))}

      <button
        className="btn btn-ghost add-social"
        onClick={() => { setDraft([...draft, emptyItem(draft.length)]); setDirty(true); }}
      >
        <Plus size={16} /> إضافة منتج جديد
      </button>

      <SaveBar onSave={save} saving={saving} saved={saved} error={error} />
      <p className="field-hint">احرص على إدخال اسم وصورة لكل منتج قبل الحفظ — يتم تجاهل المنتجات الفارغة.</p>
    </div>
  );
}
