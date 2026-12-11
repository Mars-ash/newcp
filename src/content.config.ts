import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Read layer over Keystatic's YAML (PRD §10). Every bilingual field must have
 * both languages, so a missing translation fails the build instead of shipping.
 */
const localized = z.object({
  id: z.string().trim().min(1, 'Teks Bahasa Indonesia kosong'),
  en: z.string().trim().min(1, 'English text is missing'),
});

/** A bilingual field that may be left empty, but only in both languages at once. */
const optionalLocalized = z
  .object({ id: z.string().trim().default(''), en: z.string().trim().default('') })
  .refine((v) => !v.id === !v.en, 'Isi kedua bahasa, atau kosongkan keduanya / Fill in both languages or neither')
  .nullish();

const singletonsBase = 'src/content/singletons';

const site = defineCollection({
  loader: glob({ base: singletonsBase, pattern: 'site.yaml' }),
  schema: z.object({
    name: z.string().min(1),
    tagline: localized,
    phone: z.string().regex(/^\+[0-9 ]{8,20}$/),
    email: z.email(),
    address: z.string().min(1),
    hours: localized,
  }),
});

const processFlow = defineCollection({
  loader: glob({ base: singletonsBase, pattern: 'process-flow.yaml' }),
  schema: ({ image }) =>
    z.object({
      heading: localized,
      intro: localized,
      steps: z
        .array(
          z.object({
            title: localized,
            body: localized,
            photo: image(),
            alt: localized,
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
      hero: z.object({ title: localized, lead: localized, photo: image(), alt: localized }),
      numbersHeading: localized,
      numbers: z
        .array(
          z.object({
            value: z.number().nonnegative(),
            prefix: z.string().max(2).default(''),
            unit: z.string().max(4).default(''),
            label: localized,
          }),
        )
        .length(4, 'The numbers scene must have exactly 4 numbers'),
      capabilities: z.object({
        heading: localized,
        intro: localized,
        panels: z
          .array(
            z.object({
              title: localized,
              body: localized,
              specs: z.array(localized).min(1).max(4),
              photo: image(),
              alt: localized,
            }),
          )
          .min(3, 'The capabilities scene needs 3 to 6 panels')
          .max(6, 'The capabilities scene needs 3 to 6 panels'),
      }),
      quality: z.object({
        heading: localized,
        intro: localized,
        steps: z
          .array(z.object({ title: localized, body: localized, photo: image(), alt: localized }))
          .length(3, 'The quality scene must have exactly 3 steps'),
        badges: z
          .array(
            z.object({
              name: z.string().min(1),
              detail: localized,
              /** year first certified */
              since: z.number().int().min(1900).max(2100).nullish(),
              validUntil: z.coerce.date().nullish(),
              scope: optionalLocalized,
            }),
          )
          .max(4),
      }),
      part: z.object({ heading: localized, body: localized, poster: image(), alt: localized }),
      trustedBy: z.object({
        heading: localized,
        note: localized,
        names: z.array(z.string().trim().min(1)).min(2).max(12),
      }),
      cta: z.object({
        heading: localized,
        body: localized,
        /** what to send with a quotation request */
        checklist: z.array(localized).max(5).default([]),
      }),
    }),
});

export const collections = { site, processFlow, homeScenes };
