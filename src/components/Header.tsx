import { useEffect, useState } from 'react';
import { Menu, X, Shield } from 'lucide-react';
import { LANGS, pick, useSettings, goTo } from '../lib/store';
import type { Lang } from '../types';

export function Header({ page }: { page: string }) {
  const { settings, lang, setLang, isAdmin } = useSettings();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const a = settings.appearance;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const nav = [
    { key: 'home', label: pick(settings.content.navHome, lang) },
    { key: 'shop', label: pick(settings.content.navShop, lang) },
    { key: 'about', label: pick(settings.content.navAbout, lang) },
    { key: 'contact', label: pick(settings.content.navContact, lang) },
  ];

  const logo = settings.brand.logoUrl ? (
    <img src={settings.brand.logoUrl} alt={settings.brand.name} style={{ height: a.logoSize }} className="w-auto object-contain" />
  ) : (
    <span style={{ fontSize: a.logoSize * 0.6 }} className="font-bold tracking-tight text-brand-primary font-heading">
      {settings.brand.name}
    </span>
  );

  const centered = a.headerLayout === 'centered';

  return (
    <>
      {settings.content.promoEnabled && (
        <div className="promo-bar">
          {pick(settings.content.promoText, lang)}
        </div>
      )}
      <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
        <div className={`header-inner ${centered ? 'centered' : ''} ${a.headerLayout === 'minimal' ? 'minimal' : ''}`}>
          {!centered && (
            <button className="logo-btn" onClick={() => goTo('home')} aria-label="Home">
              {logo}
            </button>
          )}
          <nav className={`main-nav ${open ? 'open' : ''}`}>
            {centered && (
              <button className="logo-btn centered-logo" onClick={() => goTo('home')} aria-label="Home">
                {logo}
              </button>
            )}
            {nav.map((n) => (
              <button
                key={n.key}
                className={`nav-link ${page === n.key ? 'active' : ''}`}
                onClick={() => { goTo(n.key); setOpen(false); }}
              >
                {n.label}
              </button>
            ))}
            <div className="lang-switch mobile-only">
              {LANGS.map((l) => (
                <button
                  key={l.code}
                  className={`lang-btn ${lang === l.code ? 'active' : ''}`}
                  onClick={() => { setLang(l.code as Lang); setOpen(false); }}
                >
                  {l.short}
                </button>
              ))}
            </div>
            {isAdmin && (
              <button className="nav-link admin-link mobile-only" onClick={() => { goTo('admin'); setOpen(false); }}>
                <Shield size={14} /> Admin
              </button>
            )}
          </nav>
          <div className="header-actions">
            <div className="lang-switch">
              {LANGS.map((l) => (
                <button
                  key={l.code}
                  className={`lang-btn ${lang === l.code ? 'active' : ''}`}
                  onClick={() => setLang(l.code as Lang)}
                >
                  {l.short}
                </button>
              ))}
            </div>
            {isAdmin && (
              <button className="icon-btn" onClick={() => goTo('admin')} aria-label="Admin dashboard">
                <Shield size={18} />
              </button>
            )}
            <button className="icon-btn mobile-only" onClick={() => setOpen(!open)} aria-label="Menu">
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
