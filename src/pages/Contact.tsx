import { useState } from 'react';
import { Mail, MapPin, Clock, Phone, Check, Send } from 'lucide-react';
import { pick, useSettings, waLink } from '../lib/store';
import { SocialIcon } from '../components/SocialIcon';

export function Contact() {
  const { settings, socialLinks, lang } = useSettings();
  const b = settings.brand;
  const [sent, setSent] = useState(false);

  return (
    <main className="page">
      <div className="section-head">
        <h1>{pick(settings.content.navContact, lang)}</h1>
        <p>{pick(b.shortDescription, lang)}</p>
      </div>
      <div className="contact-grid">
        <div className="contact-info">
          <div className="contact-row"><Mail size={18} /><div><strong>Email</strong><a href={`mailto:${b.email}`}>{b.email}</a></div></div>
          <div className="contact-row"><Phone size={18} /><div><strong>{pick({ en: 'Phone', fr: 'Téléphone', ar: 'الهاتف' }, lang)}</strong><a href={`tel:${b.phone.replace(/\s/g, '')}`}>{b.phone}</a></div></div>
          {b.whatsapp && (
            <div className="contact-row"><Send size={18} /><div><strong>WhatsApp</strong><a href={waLink(b.whatsapp, '')} target="_blank" rel="noopener noreferrer">{b.whatsapp}</a></div></div>
          )}
          <div className="contact-row"><MapPin size={18} /><div><strong>{pick({ en: 'Address', fr: 'Adresse', ar: 'العنوان' }, lang)}</strong><span>{pick(b.address, lang)} — {b.location}</span></div></div>
          <div className="contact-row"><Clock size={18} /><div><strong>{pick({ en: 'Hours', fr: 'Horaires', ar: 'أوقات العمل' }, lang)}</strong><span>{pick(b.hours, lang)}</span></div></div>
          <div className="footer-social contact-social">
            {socialLinks.filter((l) => l.active && l.url).map((l) => (
              <SocialIcon key={l.id} link={l} size={20} />
            ))}
          </div>
        </div>
        <form
          className="contact-form"
          onSubmit={(e) => { e.preventDefault(); setSent(true); }}
        >
          {sent ? (
            <p className="success-msg"><Check size={18} /> {pick({ en: 'Message sent! We will reply soon.', fr: 'Message envoyé ! Nous répondrons bientôt.', ar: 'تم إرسال الرسالة! سنرد قريبا.' }, lang)}</p>
          ) : (
            <>
              <label>
                {pick({ en: 'Name', fr: 'Nom', ar: 'الاسم' }, lang)}
                <input type="text" required />
              </label>
              <label>
                Email
                <input type="email" required />
              </label>
              <label>
                {pick({ en: 'Message', fr: 'Message', ar: 'الرسالة' }, lang)}
                <textarea rows={5} required />
              </label>
              <button type="submit" className="btn btn-primary">
                {pick({ en: 'Send message', fr: 'Envoyer', ar: 'إرسال الرسالة' }, lang)} <Send size={16} className="rtl-flip" />
              </button>
            </>
          )}
        </form>
      </div>
    </main>
  );
}
