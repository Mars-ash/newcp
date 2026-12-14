import { getCollection, getEntry } from 'astro:content';
import { ui } from '../i18n';

export type NavLink = { label: string; href: string };
export type NavGroup = { key: 'company' | 'facilities' | 'products'; label: string; href: string; links: NavLink[] };

/** Page URLs (PRD §6.2). */
export const paths = {
  home: '/',
  company: '/company/',
  history: '/company/history/',
  quality: '/company/quality/',
  facilities: '/facilities/',
  facility: (slug: string) => `/facilities/${slug}/`,
  products: '/products/',
  category: (slug: string) => `/products/${slug}/`,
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
export const facilityHref = (target: FacilityTarget) => {
  const [slug, hash] = facilityTargets[target].split('#');
  return paths.facility(slug) + (hash ? `#${hash}` : '');
};

export async function getFacilityPages() {
  return (await getCollection('facilityPages')).sort((a, b) => a.data.order - b.data.order);
}

export async function getCategories() {
  return (await getCollection('productCategories')).sort((a, b) => a.data.order - b.data.order);
}

/** The header menu, built from content so a renamed page renames its menu entry. */
export async function getNav(): Promise<NavGroup[]> {
  const t = ui.nav;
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
      href: paths.company,
      links: [
        { label: company.data.title, href: paths.company },
        { label: history.data.title, href: paths.history },
        { label: policy.data.title, href: paths.quality },
      ],
    },
    {
      key: 'facilities',
      label: t.facilities,
      href: paths.facilities,
      links: [
        { label: t.overview, href: paths.facilities },
        ...facilityPages.map((p) => ({ label: p.data.title, href: paths.facility(p.id) })),
      ],
    },
    {
      key: 'products',
      label: t.products,
      href: paths.products,
      links: [
        { label: t.allProducts, href: paths.products },
        ...categories.map((c) => ({ label: c.data.name, href: paths.category(c.id) })),
      ],
    },
  ];
}
