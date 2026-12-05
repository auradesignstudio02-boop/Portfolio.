import type { Appearance } from '../types';

function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace('#', '');
  const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
  const n = parseInt(full, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export function hexToRgba(hex: string, alpha: number): string {
  const [r, g, b] = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export function mix(hex: string, target: string, amount: number): string {
  const a = hexToRgb(hex);
  const b = hexToRgb(target);
  const c = a.map((v, i) => Math.round(v + (b[i] - v) * amount));
  return `#${c.map((v) => v.toString(16).padStart(2, '0')).join('')}`;
}

export function isLight(hex: string): boolean {
  const [r, g, b] = hexToRgb(hex);
  return (r * 299 + g * 587 + b * 114) / 1000 > 150;
}

const FONT_STACKS: Record<string, string> = {
  Fraunces: "'Fraunces', Georgia, serif",
  'Playfair Display': "'Playfair Display', Georgia, serif",
  'DM Serif Display': "'DM Serif Display', Georgia, serif",
  Inter: "'Inter', system-ui, sans-serif",
  'DM Sans': "'DM Sans', system-ui, sans-serif",
  Poppins: "'Poppins', system-ui, sans-serif",
  'Work Sans': "'Work Sans', system-ui, sans-serif",
  Nunito: "'Nunito', system-ui, sans-serif",
  'Source Sans 3': "'Source Sans 3', system-ui, sans-serif",
  'Space Grotesk': "'Space Grotesk', system-ui, sans-serif",
};

export function fontStack(name: string): string {
  return FONT_STACKS[name] ?? "'Inter', system-ui, sans-serif";
}

export function applyAppearance(a: Appearance): void {
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', a.primary);
  root.style.setProperty('--brand-primary-dark', mix(a.primary, '#000000', 0.15));
  root.style.setProperty('--brand-primary-soft', hexToRgba(a.primary, 0.1));
  root.style.setProperty('--brand-secondary', a.secondary);
  root.style.setProperty('--brand-bg', a.background);
  root.style.setProperty('--brand-button', a.button);
  root.style.setProperty('--brand-button-text', a.buttonText);
  root.style.setProperty('--brand-radius', `${a.radius}px`);
  root.style.setProperty('--font-heading', fontStack(a.fontHeading));
  root.style.setProperty('--font-body', fontStack(a.fontBody));
  root.style.setProperty('--logo-size', `${a.logoSize}px`);
  root.style.setProperty('--on-primary', isLight(a.primary) ? '#1a1a1a' : '#ffffff');
}
