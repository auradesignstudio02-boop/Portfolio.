import { pick, useSettings } from '../lib/store';
import { ABOUT_IMAGE } from '../types';

export function About() {
  const { settings, lang } = useSettings();
  const b = settings.brand;
  return (
    <main className="page">
      <div className="section-head">
        <h1>{pick(b.aboutShort, lang)}</h1>
        <p className="about-slogan">{pick(b.slogan, lang)}</p>
      </div>
      <div className="about-page-grid">
        <img src={ABOUT_IMAGE} alt={pick(b.aboutShort, lang)} className="about-img tall" />
        <div>
          <p className="about-text">{pick(b.aboutFull, lang)}</p>
          <p className="about-text"><strong>{pick({ en: 'Visit us', fr: 'Visitez-nous', ar: 'زورونا' }, lang)}:</strong> {pick(b.address, lang)}</p>
          <p className="about-text"><strong>{pick({ en: 'Hours', fr: 'Horaires', ar: 'أوقات العمل' }, lang)}:</strong> {pick(b.hours, lang)}</p>
        </div>
      </div>
    </main>
  );
}
