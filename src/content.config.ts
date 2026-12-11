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

const singletonsBase = 'src/content/singletons';

const site = defineCollection({
  loader: glob({ base: singletonsBase, pattern: 'site.yaml' }),
  schema: z.object({
    name: z.string().min(1),
    tagline: localized,
    phone: z.string().regex(/^\+[0-9 ]{8,20}$/),
    email: z.email(),
    address: z.string().min(1),
  }),
});

const processFlow = defineCollection({
  loader: glob({ base: singletonsBase, pattern: 'process-flow.yaml' }),
  schema: ({ image }) =>
    z.object({
      eyebrow: localized,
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

export const collections = { site, processFlow };
