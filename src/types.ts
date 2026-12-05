export type Lang = 'en' | 'fr' | 'ar';

export type Trilingual = Record<Lang, string>;

export interface SocialLink {
  id: string;
  platform: string;
  account_name: string | null;
  url: string;
  label: string | null;
  active: boolean;
  sort_order: number;
}

export interface Appearance {
  primary: string;
  secondary: string;
  background: string;
  button: string;
  buttonText: string;
  fontHeading: string;
  fontBody: string;
  logoSize: number;
  headerLayout: 'classic' | 'centered' | 'minimal';
  footerStyle: 'light' | 'dark' | 'accent';
  radius: number;
}

export interface SiteSettings {
  brand: {
    name: string;
    logoUrl: string;
    faviconUrl: string;
    slogan: Trilingual;
    shortDescription: Trilingual;
    aboutShort: Trilingual;
    aboutFull: Trilingual;
    email: string;
    phone: string;
    whatsapp: string;
    address: Trilingual;
    location: string;
    hours: Trilingual;
  };
  content: {
    navHome: Trilingual;
    navShop: Trilingual;
    navAbout: Trilingual;
    navContact: Trilingual;
    heroHeadline: Trilingual;
    heroSubtext: Trilingual;
    heroImage: string;
    heroCta: Trilingual;
    promoEnabled: boolean;
    promoText: Trilingual;
    newsletterTitle: Trilingual;
    newsletterText: Trilingual;
    footerText: Trilingual;
    copyright: Trilingual;
    policyShipping: Trilingual;
    policyReturns: Trilingual;
    policyPrivacy: Trilingual;
    featuredTitle: Trilingual;
    featuredSubtitle: Trilingual;
  };
  appearance: Appearance;
}

const tr = (en: string, fr: string, ar: string): Trilingual => ({ en, fr, ar });

export const DEFAULT_SETTINGS: SiteSettings = {
  brand: {
    name: 'Maison Sahara',
    logoUrl: '',
    faviconUrl: '',
    slogan: tr('Handcrafted with heart', 'Fait main avec coeur', 'صناعة يدوية بكل حب'),
    shortDescription: tr(
      'A small studio for handmade home goods.',
      'Un petit atelier d articles de maison artisanaux.',
      'استوديو صغير لمنتجات منزلية مصنوعة يدويا',
    ),
    aboutShort: tr('Our story in a nutshell.', 'Notre histoire en bref.', 'قصتنا بإيجاز'),
    aboutFull: tr(
      'Maison Sahara began in a small workshop where every vase, mug and candle was shaped by hand. We believe the objects you live with should carry warmth, character and a story worth telling. Each collection is produced in small batches with locally sourced clay and natural finishes.',
      'Maison Sahara est nee dans un petit atelier ou chaque vase, tasse et bougie est façonne a la main. Nous croyons que les objets qui vous entourent doivent porter chaleur, caractère et une histoire qui mérite d etre racontee. Chaque collection est produite en petites séries avec de l argile locale et des finitions naturelles.',
      'ولدت Maison Sahara في ورشة صغيرة حيث يتم تشكيل كل مزهرية وكوب وشمعة باليد مباشرة. نحن نؤمن أن الأشياء التي تعيش معها يجب أن تحمل دفئا وشخصية وقصة تستحق الحكاية. كل مجموعة تنتج بكميات صغيرة من الطين المحلي بتشطيبات طبيعية.',
    ),
    email: 'hello@maisonsahara.com',
    phone: '+212 600 000 000',
    whatsapp: '+212 600 000 000',
    address: tr('12 Rue des Artisans, Marrakech', '12 Rue des Artisans, Marrakech', '12 شارع الصناعة، مراكش'),
    location: 'Marrakech, Morocco',
    hours: tr('Mon-Sat, 9:00-18:00', 'Lun-Sam, 9h-18h', 'الاثنين-السبت، 9:00-18:00'),
  },
  content: {
    navHome: tr('Home', 'Accueil', 'الرئيسية'),
    navShop: tr('Shop', 'Boutique', 'المتجر'),
    navAbout: tr('About', 'A propos', 'معلومات عنا'),
    navContact: tr('Contact', 'Contact', 'اتصل بنا'),
    heroHeadline: tr('Beautiful objects, made slowly.', 'De beaux objets, façonnés lentement.', 'أشياء جميلة، صنت بعناية'),
    heroSubtext: tr('Small-batch ceramics and homeware, shaped by hand in our Marrakech studio.', 'Céramiques et articles de maison en petites séries, façonnés a la main dans notre atelier de Marrakech.', 'خزف ومنتجات منزلية بكميات صغيرة، مصنوعة يدويا في ورشتنا بمراكش'),
    heroImage: 'https://images.pexels.com/photos/29012619/pexels-photo-29012619.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    heroCta: tr('Shop the collection', 'Voir la collection', 'تسوق المجموعة'),
    promoEnabled: true,
    promoText: tr('Free shipping on orders over 500 MAD', 'Livraison gratuite des 500 MAD', 'توصيل مجاني للطلبات أكثر من 500 درهم'),
    newsletterTitle: tr('Join the list', 'Rejoignez la liste', 'انضم الينا'),
    newsletterText: tr('New pieces, restocks and studio notes. One email a month.', 'Nouvelles pièces, réapprovisionnements et notes d atelier. Un email par mois.', 'قطع جديدة وملاحظات الورشة. بريد إلكتروني واحد في الشهر'),
    footerText: tr('Handmade in Marrakech since 2019.', 'Fait main a Marrakech depuis 2019.', 'صنع يدوي في مراكش منذ 2019'),
    copyright: tr('© 2026 Maison Sahara. All rights reserved.', '© 2026 Maison Sahara. Tous droits réservés.', '© 2026 Maison Sahara. جميع الحقوق محفوظة'),
    policyShipping: tr('Orders ship within 2-4 business days via courier. Shipping is free over 500 MAD.', 'Les commandes sont expédiées sous 2 a 4 jours ouvrés. Livraison gratuite dès 500 MAD.', 'يتم إرسال الطلبات خلال 2-4 أيام عمل. التوصيل مجاني للطلبات أكثر من 500 درهم'),
    policyReturns: tr('Returns accepted within 14 days in original condition. Contact us to start a return.', 'Retours acceptés sous 14 jours en état d origine. Contactez-nous pour commencer un retour.', 'يقبل الإرجاع خلال 14 يوما بالحالة الأصلية. اتصل بنا لبدء الإرجاع'),
    policyPrivacy: tr('We only store what is needed to fulfil your order. We never sell your data.', 'Nous stockons uniquement le nécessaire pour traiter votre commande. Nous ne vendons jamais vos données.', 'نخزن فقط ما يلزم لتنفيذ طلبك. نحن لا نبيع بياناتك ابدا'),
    featuredTitle: tr('Featured pieces', 'Pièces en vedette', 'قطع مميزة'),
    featuredSubtitle: tr('Fresh from the kiln this month.', 'Sorties du four ce mois-ci.', 'طازجة من الفرن هذا الشهر'),
  },
  appearance: {
    primary: '#E11D48',
    secondary: '#F59E0B',
    background: '#FFF7F3',
    button: '#E11D48',
    buttonText: '#FFFFFF',
    fontHeading: 'Playfair Display',
    fontBody: 'Inter',
    logoSize: 40,
    headerLayout: 'centered',
    footerStyle: 'dark',
    radius: 14,
  },
};



export const ABOUT_IMAGE = 'https://images.pexels.com/photos/40895223/pexels-photo-40895223.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';

export const SOCIAL_PLATFORMS = [
  'instagram', 'facebook', 'tiktok', 'pinterest', 'youtube', 'snapchat',
  'linkedin', 'whatsapp', 'telegram', 'x', 'custom',
] as const;

export const SOCIAL_LABELS: Record<string, string> = {
  instagram: 'Instagram', facebook: 'Facebook', tiktok: 'TikTok', pinterest: 'Pinterest',
  youtube: 'YouTube', snapchat: 'Snapchat', linkedin: 'LinkedIn', whatsapp: 'WhatsApp',
  telegram: 'Telegram', x: 'X (Twitter)', custom: 'Custom',
};

export const FONT_OPTIONS = [
  'Fraunces', 'Playfair Display', 'DM Serif Display', 'Inter', 'DM Sans',
  'Poppins', 'Work Sans', 'Nunito', 'Source Sans 3', 'Space Grotesk',
] as const;
