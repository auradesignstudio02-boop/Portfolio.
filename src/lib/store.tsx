import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { supabase } from './supabase';
import { applyAppearance } from './theme';
import { DEFAULT_SETTINGS, type Lang, type SiteSettings, type SocialLink } from '../types';

export { getParam, pageFromHash, goTo } from './paths';

export async function signInWithGoogle(): Promise<void> {
  const { error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: { redirectTo: window.location.origin },
  });
  if (error) throw error;
}

export const LANGS: { code: Lang; label: string; short: string }[] = [
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'fr', label: 'Francais', short: 'FR' },
  { code: 'ar', label: 'العربية', short: 'ع' },
];

export function isRtl(lang: Lang): boolean {
  return lang === 'ar';
}

export function pick(value: Record<Lang, string>, lang: Lang): string {
  return value?.[lang] || value?.en || '';
}

export function waLink(number: string, text: string): string {
  const digits = number.replace(/[^0-9]/g, '');
  const body = text ? `?text=${encodeURIComponent(text)}` : '';
  return `https://wa.me/${digits}${body}`;
}

export function socialHref(link: SocialLink, settings: SiteSettings): string {
  if (link.platform === 'whatsapp') return waLink(link.url, `Hello ${settings.brand.name}!`);
  return link.url;
}

export interface PortfolioItem {
  id: string;
  name: string;
  price: string;
  image_url: string;
  description: string | null;
  active: boolean;
  sort_order: number;
}

interface SettingsContextValue {
  settings: SiteSettings;
  socialLinks: SocialLink[];
  products: PortfolioItem[];
  lang: Lang;
  setLang: (l: Lang) => void;
  isAdmin: boolean;
  refreshSocial: () => Promise<void>;
  refreshProducts: () => Promise<void>;
}

const SettingsContext = createContext<SettingsContextValue | null>(null);

function mergeSettings(stored: Partial<SiteSettings> | null): SiteSettings {
  return {
    brand: { ...DEFAULT_SETTINGS.brand, ...(stored?.brand ?? {}) },
    content: { ...DEFAULT_SETTINGS.content, ...(stored?.content ?? {}) },
    appearance: { ...DEFAULT_SETTINGS.appearance, ...(stored?.appearance ?? {}) },
  };
}

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<SiteSettings>(() =>
    mergeSettings(JSON.parse(localStorage.getItem('site-cache') || 'null')),
  );
  const [socialLinks, setSocialLinks] = useState<SocialLink[]>([]);
  const [products, setProducts] = useState<PortfolioItem[]>([]);
  const [lang, setLangState] = useState<Lang>(() => {
    const saved = localStorage.getItem('lang') as Lang | null;
    if (saved === 'en' || saved === 'fr' || saved === 'ar') return saved;
    const nav = navigator.language.slice(0, 2);
    return nav === 'fr' ? 'fr' : nav === 'ar' ? 'ar' : 'en';
  });
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setIsAdmin(!!data.session));
    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsAdmin(!!session);
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  const loadSettings = async () => {
    const { data, error } = await supabase
      .from('site_settings')
      .select('data')
      .eq('id', 'default')
      .maybeSingle();
    if (!error && data) {
      const merged = mergeSettings(data.data);
      setSettings(merged);
      localStorage.setItem('site-cache', JSON.stringify(merged));
    }
  };

  useEffect(() => {
    loadSettings();
    refreshSocial();
    refreshProducts();
    const channel = supabase
      .channel('cms-changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'site_settings' }, () => {
        loadSettings();
      })
      .on('postgres_changes', { event: '*', schema: 'public', table: 'social_links' }, () => {
        refreshSocial();
      })
      .on('postgres_changes', { event: '*', schema: 'public', table: 'products' }, () => {
        refreshProducts();
      })
      .subscribe();
    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const refreshSocial = async () => {
    const { data, error } = await supabase.from('social_links').select('*').order('sort_order');
    if (!error && data) setSocialLinks(data as SocialLink[]);
  };

  const refreshProducts = async () => {
    const { data, error } = await supabase.from('products').select('*').order('sort_order');
    if (!error && data) setProducts(data as PortfolioItem[]);
  };

  const setLang = (l: Lang) => {
    setLangState(l);
    localStorage.setItem('lang', l);
  };

  useEffect(() => {
    applyAppearance(settings.appearance);
    const dir = isRtl(lang) ? 'rtl' : 'ltr';
    document.documentElement.dir = dir;
    document.documentElement.lang = lang;
    document.title = `${settings.brand.name} — ${pick(settings.brand.slogan, lang)}`;
    const links = document.querySelectorAll('link[rel="icon"]');
    if (settings.brand.faviconUrl && links.length) {
      (links[0] as HTMLLinkElement).href = settings.brand.faviconUrl;
    }
  }, [settings, lang]);

  const value = useMemo(
    () => ({ settings, socialLinks, products, lang, setLang, isAdmin, refreshSocial, refreshProducts }),
    [settings, socialLinks, products, lang, isAdmin],
  );

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings(): SettingsContextValue {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error('useSettings must be used within SettingsProvider');
  return ctx;
}
