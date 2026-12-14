import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Read layer over Keystatic's YAML (PRD §10). The site is in Indonesian only: a text field is a
 * plain string, and a required one must not be empty, so a blank field fails the build instead of shipping.
 */
const text = z.string().trim().min(1, 'Teks kosong');

/** Text that may be left empty (Keystatic drops an empty field from the YAML, or saves ''). */
const optionalText = z
  .string()
  .trim()
  .nullish()
  .transform((v) => v || undefined);

const singletonsBase = 'src/content/singletons';

const site = defineCollection({
  loader: glob({ base: singletonsBase, pattern: 'site.yaml' }),
  schema: z.object({
    name: z.string().min(1),
    tagline: text,
    phone: z.string().regex(/^\+[0-9 ]{8,20}$/),
    email: z.email(),
    address: z.string().min(1),
    hours: text,
  }),
});

const processFlow = defineCollection({
  loader: glob({ base: singletonsBase, pattern: 'process-flow.yaml' }),
  schema: ({ image }) =>
    z.object({
      heading: text,
      intro: text,
      steps: z
        .array(
          z.object({
            title: text,
            body: text,
            photo: image(),
            alt: text,
          }),
        )
        .length(5, 'The process flow must have exactly 5 steps'),
    }),
});

/** Home scenes H1, H2, H4–H8 (PRD §10.3 homeScenes). Slot counts are fixed so the scenes keep their layout. */
const homeScenes = defineCollection({
  loader: glob({ base: singletonsBase, pattern: 'home-scenes.yaml' }),
  schema: ({ image }) =>
    z.object({
      hero: z.object({ title: text, lead: text, photo: image(), alt: text }),
      numbersHeading: text,
      numbers: z
        .array(
          z.object({
            value: z.number().nonnegative(),
            prefix: z.string().max(2).default(''),
            unit: z.string().max(4).default(''),
            label: text,
          }),
        )
        .length(4, 'The numbers scene must have exactly 4 numbers'),
      capabilities: z.object({
        heading: text,
        intro: text,
        panels: z
          .array(
            z.object({
              title: text,
              body: text,
              specs: z.array(text).min(1).max(4),
              photo: image(),
              alt: text,
              /** The Facilities page (or section) the panel links to; see facilityTargets in lib/site-nav. */
              link: z.enum(['stamping', 'forming', 'wire', 'welding', 'tapping', 'tooling', 'quality', 'plant']),
            }),
          )
          .min(3, 'The capabilities scene needs 3 to 6 panels')
          .max(6, 'The capabilities scene needs 3 to 6 panels'),
      }),
      quality: z.object({
        heading: text,
        intro: text,
        steps: z
          .array(z.object({ title: text, body: text, photo: image(), alt: text }))
          .length(3, 'The quality scene must have exactly 3 steps'),
        badges: z
          .array(
            z.object({
              name: z.string().min(1),
              detail: text,
              /** For the Quality page's certificate table. */
              issuer: z.string().trim().min(1).nullish(),
              number: z.string().trim().min(1).nullish(),
              /** year first certified */
              since: z.number().int().min(1900).max(2100).nullish(),
              validUntil: z.coerce.date().nullish(),
              scope: optionalText,
            }),
          )
          .max(4),
      }),
      part: z.object({ heading: text, body: text, poster: image(), alt: text }),
      trustedBy: z.object({
        heading: text,
        note: text,
        names: z.array(z.string().trim().min(1)).min(2).max(12),
      }),
      cta: z.object({
        heading: text,
        body: text,
        /** what to send with a quotation request */
        checklist: z.array(text).max(5).default([]),
      }),
    }),
});

/** Title and lead shared by every inner page. */
const pageHead = { title: text, lead: text };

/** Company › About & Outline (PRD §7.2). */
const company = defineCollection({
  loader: glob({ base: singletonsBase, pattern: 'company.yaml' }),
  schema: z.object({
    ...pageHead,
    overview: z.array(text).min(1).max(4),
    motto: text,
    outline: z.array(z.object({ label: text, value: text })).min(1).max(10),
  }),
});

/** Company › History (PRD §7.3). */
const history = defineCollection({
  loader: glob({ base: singletonsBase, pattern: 'history.yaml' }),
  schema: z.object({
    ...pageHead,
    milestones: z
      .array(z.object({ year: z.number().int().min(1900).max(2100), when: text, title: text, body: text }))
      .min(1),
  }),
});

/** Company › Quality Policy (PRD §7.4). The certificates come from homeScenes.quality.badges. */
const qualityPolicy = defineCollection({
  loader: glob({ base: singletonsBase, pattern: 'quality-policy.yaml' }),
  schema: z.object({ ...pageHead, points: z.array(text).length(5, 'The quality policy has exactly 5 points') }),
});

const machineRow = z.object({ name: text, detail: optionalText, count: z.number().int().positive() });
const sum = (rows: { count: number }[]) => rows.reduce((n, r) => n + r.count, 0);

/**
 * Facilities overview and the machine tables (PRD §7.5). The stamping and welding breakdowns must add up
 * to their summary rows, so the headline numbers can never disagree with the tables (PRD §10.4).
 */
const facilities = defineCollection({
  loader: glob({ base: singletonsBase, pattern: 'facilities.yaml' }),
  schema: z
    .object({
      ...pageHead,
      stamping: z.array(z.object({ tons: z.number().positive(), count: z.number().int().positive() })).min(1),
      production: z.array(machineRow.extend({ key: z.string().min(1) })).min(1),
      welding: z.array(machineRow).min(1),
      workshop: z.array(machineRow).min(1),
      support: z.array(machineRow).min(1),
      measuring: z.array(z.object({ name: text })).min(1),
    })
    .superRefine((v, ctx) => {
      const row = (key: string) => v.production.find((r) => r.key === key)?.count;
      if (row('stamping') !== sum(v.stamping))
        ctx.addIssue({ code: 'custom', message: `Press stamping: ${row('stamping')} di ringkasan, ${sum(v.stamping)} per kapasitas` });
      if (row('welding') !== sum(v.welding))
        ctx.addIssue({ code: 'custom', message: `Welding: ${row('welding')} di ringkasan, ${sum(v.welding)} di rincian` });
    }),
});

/** Facilities sub-pages (PRD §7.6–7.9): one entry per page, each a list of sections. */
const facilityPages = defineCollection({
  loader: glob({ base: 'src/content/facility-pages', pattern: '*.yaml' }),
  schema: ({ image }) =>
    z.object({
      order: z.number().int(),
      ...pageHead,
      summary: text,
      /** Plant & Support only: the site plan's legend. Leave `uses` empty where it is not known. */
      buildings: z.array(z.object({ n: z.number().int().positive(), uses: optionalText })).default([]),
      sections: z
        .array(
          z.object({
            key: z.string().min(1),
            title: text,
            body: text,
            facts: z.array(z.object({ label: text, value: text })).max(4).default([]),
            photos: z.array(z.object({ photo: image(), alt: text })).max(4).default([]),
          }),
        )
        .min(1),
    }),
});

/** Products › categories (PRD §7.10). `processes` names the facility sections that make them. */
const productCategories = defineCollection({
  loader: glob({ base: 'src/content/product-categories', pattern: '*.yaml' }),
  schema: z.object({
    order: z.number().int(),
    name: text,
    intro: text,
    processes: z.array(z.enum(['stamping', 'forming', 'welding', 'tapping', 'tooling'])).min(1),
  }),
});

/**
 * Products › parts. Material and thickness are optional (dies and group shots have none).
 * `example: true` marks a spec that is a stand-in until BMI supplies the real one; the page labels it.
 */
const parts = defineCollection({
  loader: glob({ base: 'src/content/parts', pattern: '*.yaml' }),
  schema: ({ image }) =>
    z
      .object({
        order: z.number().int(),
        category: z.string().min(1),
        name: text,
        material: z.string().trim().min(1).nullish(),
        thickness: z.number().positive().nullish(),
        wire: z.boolean().default(false),
        example: z.boolean().default(false),
        photo: image(),
        alt: text,
      })
      .refine((p) => !p.material === !p.thickness, 'Isi material dan tebal bersamaan'),
});

export const collections = {
  site,
  processFlow,
  homeScenes,
  company,
  history,
  qualityPolicy,
  facilities,
  facilityPages,
  productCategories,
  parts,
};
