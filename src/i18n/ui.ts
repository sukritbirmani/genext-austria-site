export type Lang = 'en' | 'de';

/**
 * Prefix an internal, root-absolute path with the configured base path so links
 * and assets resolve correctly under GitHub Pages project hosting (served from a
 * sub-path, e.g. /genext-austria-site/). Safe when no base is set (BASE_URL '/').
 */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const suffix = path.startsWith('/') ? path : `/${path}`;
  return `${base}${suffix}`;
}

export const ui = {
  en: {
    'nav.home': 'Home',
    'nav.europeIndia': 'Europe & India',
    'nav.approach': 'Our Approach',
    'nav.tradeDesk': 'Trade Desk',
    'nav.contact': 'Contact',
    'nav.cta': 'Contact Us',
    'nav.open': 'Open menu',
    'nav.close': 'Close menu',
    'footer.tagline': 'European Presence. Indian Expertise. Global Reach.',
    'footer.austria.title': 'European Office',
    'footer.austria.body': 'Genext Logistics GmbH, Austria',
    'footer.india.title': 'India Offices',
    'footer.india.body': 'Genext Logistics Pvt. Ltd. — New Delhi · Gurgaon · Chennai · Mumbai',
    'footer.nav.title': 'Navigation',
    'footer.legal.impressum': 'Impressum',
    'footer.legal.privacy': 'Privacy Policy',
    'footer.memberships': 'WCA Registration No. 68549 · JCTrans ID 152967',
    'footer.rights': 'All rights reserved.',
  },
  de: {
    'nav.home': 'Startseite',
    'nav.europeIndia': 'Europa & Indien',
    'nav.approach': 'Unser Ansatz',
    'nav.tradeDesk': 'Trade Desk',
    'nav.contact': 'Kontakt',
    'nav.cta': 'Kontakt aufnehmen',
    'nav.open': 'Menü öffnen',
    'nav.close': 'Menü schließen',
    'footer.tagline': 'Europäische Präsenz. Indische Expertise. Globale Reichweite.',
    'footer.austria.title': 'Europäisches Büro',
    'footer.austria.body': 'Genext Logistics GmbH, Österreich',
    'footer.india.title': 'Büros in Indien',
    'footer.india.body': 'Genext Logistics Pvt. Ltd. — New Delhi · Gurgaon · Chennai · Mumbai',
    'footer.nav.title': 'Navigation',
    'footer.legal.impressum': 'Impressum',
    'footer.legal.privacy': 'Datenschutzerklärung',
    'footer.memberships': 'WCA-Registrierungsnr. 68549 · JCTrans ID 152967',
    'footer.rights': 'Alle Rechte vorbehalten.',
  },
} as const;

export function useTranslations(lang: Lang) {
  return function t(key: keyof (typeof ui)['en']): string {
    return ui[lang][key] ?? ui.en[key];
  };
}

/** Inner pages exist in English only for v1; the homepage is translated. */
export const navLinks = [
  { key: 'nav.home', href: { en: '/', de: '/de/' } },
  { key: 'nav.europeIndia', href: { en: '/europe-india/', de: '/europe-india/' } },
  { key: 'nav.approach', href: { en: '/approach/', de: '/approach/' } },
  { key: 'nav.tradeDesk', href: { en: '/trade-desk/', de: '/trade-desk/' } },
  { key: 'nav.contact', href: { en: '/contact/', de: '/contact/' } },
] as const;
