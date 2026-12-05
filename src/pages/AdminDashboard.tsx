import { useState } from 'react';
import { LogOut, Palette, Building2, FileText, Share2, ExternalLink } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useSettings } from '../lib/store';
import { BrandPanel } from '../components/admin/BrandPanel';
import { SocialPanel } from '../components/admin/SocialPanel';
import { ContentPanel } from '../components/admin/ContentPanel';
import { AppearancePanel } from '../components/admin/AppearancePanel';
import { ProductsPanel } from '../components/admin/ProductsPanel';

const TABS = [
  { key: 'brand', label: 'Brand Identity & Settings', icon: Building2 },
  { key: 'products', label: 'معرض المنتجات', icon: Share2 },
  { key: 'social', label: 'Social Media & Links', icon: Share2 },
  { key: 'content', label: 'Website Content', icon: FileText },
  { key: 'appearance', label: 'Appearance', icon: Palette },
] as const;

export function AdminDashboard() {
  const { settings, refreshSocial } = useSettings();
  const [tab, setTab] = useState<string>('brand');
  const [loggingOut, setLoggingOut] = useState(false);

  const logout = async () => {
    setLoggingOut(true);
    await supabase.auth.signOut();
    setLoggingOut(false);
    window.location.hash = '/';
  };

  return (
    <main className="admin-wrap">
      <aside className="admin-sidebar">
        <div className="admin-side-head">
          <h2>Admin</h2>
          <p>{settings.brand.name}</p>
        </div>
        {TABS.map((t) => (
          <button key={t.key} className={`admin-tab ${tab === t.key ? 'active' : ''}`} onClick={() => setTab(t.key)}>
            <t.icon size={16} /> {t.label}
          </button>
        ))}
        <div className="admin-side-foot">
          <a className="admin-tab" href="#/" target="_self">
            <ExternalLink size={16} /> View website
          </a>
          <button className="admin-tab logout" onClick={logout} disabled={loggingOut}>
            <LogOut size={16} /> Sign out
          </button>
        </div>
      </aside>
      <div className="admin-main">
        {tab === 'brand' && <BrandPanel key="brand" settings={settings} reload={refreshSocial} />}
        {tab === 'social' && <SocialPanel key="social" />}
        {tab === 'content' && <ContentPanel key="content" settings={settings} />}
        {tab === 'appearance' && <AppearancePanel key="appearance" settings={settings} />}
      </div>
    </main>
  );
}
