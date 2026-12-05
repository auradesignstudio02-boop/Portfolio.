import { Mail, MapPin, Clock, Phone } from 'lucide-react';
import { pick, useSettings } from '../lib/store';
import { SocialIcon } from './SocialIcon';

export function Footer() {
  const { settings, socialLinks, lang } = useSettings();
  const b = settings.brand;
  const style = settings.appearance.footerStyle;

  return (
    <footer className={`site-footer ${style}`}>
      <div className="footer-inner">
        <div className="footer-col brand-col">
          <h3 className="footer-brand">{b.name}</h3>
          <p>{pick(settings.content.footerText, lang)}</p>
          <div className="footer-social">
            {socialLinks.filter((l) => l.active && l.url).map((l) => (
              <SocialIcon key={l.id} link={l} />
            ))}
          </div>
        </div>
        <div className="footer-col">
          <h4>{pick({ en: 'Contact', fr: 'Contact', ar: 'اتصل بنا' }, lang)}</h4>
          <p><Mail size={14} /> {b.email}</p>
          <p><Phone size={14} /> {b.phone}</p>
          <p><MapPin size={14} /> {pick(b.address, lang)}</p>
          <p><Clock size={14} /> {pick(b.hours, lang)}</p>
        </div>
        <div className="footer-col">
          <h4>{pick({ en: 'Policies', fr: 'Conditions', ar: 'السياسات' }, lang)}</h4>
          <p>{pick(settings.content.policyShipping, lang)}</p>
        </div>
      </div>
      <div className="footer-bottom">{pick(settings.content.copyright, lang)}</div>
    </footer>
  );
}
