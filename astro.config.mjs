// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';
import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';
import keystatic from '@keystatic/astro';

// https://astro.build/config
export default defineConfig({
  site: 'https://bintangmatrixindonesia.com',

  // Indonesian only since 2026-12-14; the old /id/ and /en/ addresses redirect (src/pages/id, src/pages/en).
  integrations: [react(), keystatic(), sitemap()],

  adapter: vercel(),

  vite: {
    plugins: [tailwindcss()],
  },
});
