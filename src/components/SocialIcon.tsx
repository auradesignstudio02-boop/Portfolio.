import { Instagram, Facebook, Youtube, Linkedin, Send, Twitter, Link2, Phone } from 'lucide-react';
import type { SocialLink } from '../types';
import { socialHref, useSettings } from '../lib/store';

const ICONS: Record<string, typeof Instagram> = {
  instagram: Instagram,
  facebook: Facebook,
  youtube: Youtube,
  linkedin: Linkedin,
  telegram: Send,
  x: Twitter,
  custom: Link2,
  whatsapp: Phone,
};

export function SocialIcon({ link, size = 18 }: { link: SocialLink; size?: number }) {
  const { settings } = useSettings();
  const Icon = ICONS[link.platform] ?? Link2;
  return (
    <a
      href={socialHref(link, settings)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={link.label || link.account_name || link.platform}
      title={link.label || link.account_name || link.platform}
      className="social-icon"
    >
      <Icon size={size} strokeWidth={1.8} />
    </a>
  );
}
