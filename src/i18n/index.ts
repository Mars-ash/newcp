export const locales = ['id', 'en'] as const;
export type Lang = (typeof locales)[number];
export const defaultLang: Lang = 'id';

/** BCP 47 tags for <html lang>, hreflang and og:locale. */
export const langTag: Record<Lang, string> = { id: 'id-ID', en: 'en-US' };

export type Localized = { id: string; en: string };

/** Pick the current language from a bilingual content field. */
export function l(value: Localized, lang: Lang): string {
  return value[lang];
}

export function isLang(value: unknown): value is Lang {
  return typeof value === 'string' && (locales as readonly string[]).includes(value);
}

/** getStaticPaths for pages under src/pages/[lang]/. */
export function langPaths() {
  return locales.map((lang) => ({ params: { lang } }));
}

/** The same page in another language: swaps the first path segment. */
export function switchLangPath(pathname: string, to: Lang): string {
  const parts = pathname.split('/');
  if (isLang(parts[1])) parts[1] = to;
  else parts.splice(1, 0, to);
  return parts.join('/') || `/${to}/`;
}

/** Interface strings that are not staff-editable content. */
export const ui = {
  id: {
    skipToContent: 'Langsung ke konten',
    nav: { rfq: 'Minta Penawaran', call: 'Telepon' },
    langSwitch: { label: 'Bahasa', other: 'English' },
    hero: { flowLink: 'Lihat alur produksi' },
    scene: {
      skip: 'Lewati alur produksi',
      step: 'Tahap',
    },
    capabilities: { skip: 'Lewati kapabilitas' },
    quality: { skip: 'Lewati bagian kualitas', certificates: 'Sertifikat' },
    contact: {
      heading: 'Kontak',
      phone: 'Telepon',
      email: 'Email',
      address: 'Alamat',
      hours: 'Jam kerja',
      rfqEmail: 'Kirim permintaan lewat email',
      rfqSubject: 'Permintaan penawaran',
    },
  },
  en: {
    skipToContent: 'Skip to content',
    nav: { rfq: 'Request a Quotation', call: 'Call' },
    langSwitch: { label: 'Language', other: 'Bahasa Indonesia' },
    hero: { flowLink: 'See the production flow' },
    scene: {
      skip: 'Skip the production flow',
      step: 'Step',
    },
    capabilities: { skip: 'Skip the capabilities' },
    quality: { skip: 'Skip the quality section', certificates: 'Certificates' },
    contact: {
      heading: 'Contact',
      phone: 'Phone',
      email: 'Email',
      address: 'Address',
      hours: 'Business hours',
      rfqEmail: 'Send a request by email',
      rfqSubject: 'Request for quotation',
    },
  },
} as const satisfies Record<Lang, unknown>;
