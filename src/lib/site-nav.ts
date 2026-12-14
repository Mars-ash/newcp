import { getCollection, getEntry } from 'astro:content';
import { l, ui, type Lang } from '../i18n';

export type NavLink = { label: string; href: string };
export type NavGroup = { key: 'company' | 'facilities' | 'products'; label: string; href: string; links: NavLink[] };

/** Inner-page URLs (PRD §6.2). The slugs are the same in both languages. */
export const paths = {
  home: (lang: Lang) => `/${lang}/`,
  company: (lang: Lang) => `/${lang}/company/`,
  history: (lang: Lang) => `/${lang}/company/history/`,
  quality: (lang: Lang) => `/${lang}/company/quality/`,
  facilities: (lang: Lang) => `/${lang}/facilities/`,
  facility: (lang: Lang, slug: string) => `/${lang}/facilities/${slug}/`,
  products: (lang: Lang) => `/${lang}/products/`,
  category: (lang: Lang, slug: string) => `/${lang}/products/${slug}/`,
  /** The quotation block at the foot of every page. */
  rfq: '#kontak',
};

/**
 * Where a Home capability panel links to: a Facilities page, or a section on one.
 * The keys are the values of `link` in home-scenes.yaml and of the matching Keystatic select.
 */
export const facilityTargets = {
  stamping: 'production-lines#kapasitas',
  forming: 'production-lines#forming',
  wire: 'production-lines#wire',
  welding: 'production-lines#welding',
  tapping: 'production-lines#tapping',
  tooling: 'tooling-engineering',
  quality: 'quality-control',
  plant: 'plant-support',
} as const;
export type FacilityTarget = keyof typeof facilityTargets;
export const facilityHref = (lang: Lang, target: FacilityTarget) => {
  const [slug, hash] = facilityTargets[target].split('#');
  return paths.facility(lang, slug) + (hash ? `#${hash}` : '');
};

export async function getFacilityPages() {
  return (await getCollection('facilityPages')).sort((a, b) => a.data.order - b.data.order);
}

export async function getCategories() {
  return (await getCollection('productCategories')).sort((a, b) => a.data.order - b.data.order);
}

/** The header menu, built from content so a renamed page renames its menu entry. */
export async function getNav(lang: Lang): Promise<NavGroup[]> {
  const t = ui[lang].nav;
  const [company, history, policy, facilities, facilityPages, categories] = await Promise.all([
    getEntry('company', 'company'),
    getEntry('history', 'history'),
    getEntry('qualityPolicy', 'quality-policy'),
    getEntry('facilities', 'facilities'),
    getFacilityPages(),
    getCategories(),
  ]);
  if (!company || !history || !policy || !facilities) throw new Error('A company or facilities singleton is missing');

  return [
    {
      key: 'company',
      label: t.company,
      href: paths.company(lang),
      links: [
        { label: l(company.data.title, lang), href: paths.company(lang) },
        { label: l(history.data.title, lang), href: paths.history(lang) },
        { label: l(policy.data.title, lang), href: paths.quality(lang) },
      ],
    },
    {
      key: 'facilities',
      label: t.facilities,
      href: paths.facilities(lang),
      links: [
        { label: t.overview, href: paths.facilities(lang) },
        ...facilityPages.map((p) => ({ label: l(p.data.title, lang), href: paths.facility(lang, p.id) })),
      ],
    },
    {
      key: 'products',
      label: t.products,
      href: paths.products(lang),
      links: [
        { label: t.allProducts, href: paths.products(lang) },
        ...categories.map((c) => ({ label: l(c.data.name, lang), href: paths.category(lang, c.id) })),
      ],
    },
  ];
}
