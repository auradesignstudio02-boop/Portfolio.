import { MessageCircle } from 'lucide-react';
import { pick, useSettings, waLink } from '../lib/store';

export function Home() {
  const { settings, products, lang } = useSettings();
  const c = settings.content;
  const visible = products.filter((p) => p.active && p.image_url);

  const orderLink = (name: string, price: string) => {
    const text = pick({ en: `Hello! I would like to order "${name}" (${price})`, fr: `Bonjour ! Je voudrais commander "${name}" (${price})`, ar: `مرحبا! أود طلب "${name}" (${price})` }, lang);
    return waLink(settings.brand.whatsapp || settings.brand.phone, text);
  };

  return (
    <main>
      <section className="gallery-head">
        <h1>{pick(c.heroHeadline, lang)}</h1>
        <p>{pick(c.heroSubtext, lang)}</p>
      </section>

      <section id="portfolio" className="section gallery-section">
        <div className="section-head">
          <h2>{pick(c.featuredTitle, lang)}</h2>
          <p>{pick(c.featuredSubtitle, lang)}</p>
        </div>
        {visible.length === 0 ? (
          <p className="empty-note">{pick({ en: 'New pieces coming soon.', fr: 'Nouvelles pièces bientôt disponibles.', ar: 'قطع جديدة قريبا.' }, lang)}</p>
        ) : (
          <div className="portfolio-grid">
            {visible.map((p) => (
              <article key={p.id} className="portfolio-card">
                <div className="portfolio-img-wrap">
                  <img src={p.image_url} alt={p.name} loading="lazy" />
                </div>
                <div className="portfolio-info">
                  <div>
                    <h3>{p.name}</h3>
                    {p.description && <p className="portfolio-desc">{p.description}</p>}
                    {p.price && <span className="portfolio-price">{p.price}</span>}
                  </div>
                  <a
                    className="btn btn-whatsapp"
                    href={orderLink(p.name, p.price || '')}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Order ${p.name} via WhatsApp`}
                  >
                    <MessageCircle size={16} />
                    {pick({ en: 'Order', fr: 'Commander', ar: 'اطلب' }, lang)}
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
