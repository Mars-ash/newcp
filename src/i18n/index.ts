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
    quality: {
      skip: 'Lewati bagian kualitas',
      certificates: 'Sertifikat',
      since: 'Sejak',
      validUntil: 'Berlaku sampai',
    },
    part: {
      hint: 'Scroll untuk membaliknya; berhenti scroll, part ikut berhenti.',
      skip: 'Lewati part 3D',
    },
    proof: {
      since: 'sejak',
      customers: (count: number, names: string) => `${count} pelanggan langsung, termasuk ${names}`,
      and: 'dan',
    },
    pageNav: {
      label: 'Bagian halaman',
      progress: 'Posisi di halaman',
      sections: { flow: 'Alur produksi', capabilities: 'Kapabilitas', quality: 'Kualitas', customers: 'Pelanggan', contact: 'Kontak' },
    },
    contact: {
      phone: 'Telepon',
      email: 'Email',
      address: 'Alamat',
      hours: 'Jam kerja',
      map: 'Lihat di peta',
      rfqEmail: 'Kirim permintaan lewat email',
      rfqSubject: 'Permintaan penawaran',
      rfqBody: 'Nama part:\nMaterial dan tebal:\nPerkiraan jumlah per bulan atau per tahun:\nTarget waktu:\n\nGambar teknik atau foto sampel terlampir.\n',
      include: 'Sertakan dalam email:',
      fallback: 'Aplikasi email tidak terbuka? Kirim ke',
      copy: 'Salin',
      copied: 'Tersalin',
      copiedLong: 'Alamat email sudah disalin',
    },
    footer: { rights: 'Hak cipta dilindungi.', certificates: 'Sertifikasi' },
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
    quality: {
      skip: 'Skip the quality section',
      certificates: 'Certificates',
      since: 'Since',
      validUntil: 'Valid until',
    },
    part: {
      hint: 'Scroll to turn it over; stop scrolling and the part stops too.',
      skip: 'Skip the 3D part',
    },
    proof: {
      since: 'since',
      customers: (count: number, names: string) => `${count} direct customers, including ${names}`,
      and: 'and',
    },
    pageNav: {
      label: 'Page sections',
      progress: 'Position on the page',
      sections: { flow: 'Production flow', capabilities: 'Capabilities', quality: 'Quality', customers: 'Customers', contact: 'Contact' },
    },
    contact: {
      phone: 'Phone',
      email: 'Email',
      address: 'Address',
      hours: 'Business hours',
      map: 'View on the map',
      rfqEmail: 'Send a request by email',
      rfqSubject: 'Request for quotation',
      rfqBody: 'Part name:\nMaterial and thickness:\nExpected quantity per month or per year:\nTarget date:\n\nDrawing or sample photos attached.\n',
      include: 'Include in your email:',
      fallback: 'Email app did not open? Write to',
      copy: 'Copy',
      copied: 'Copied',
      copiedLong: 'Email address copied',
    },
    footer: { rights: 'All rights reserved.', certificates: 'Certification' },
  },
} as const satisfies Record<Lang, unknown>;
