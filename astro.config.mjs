// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // GitHub Pages project hosting: the site is served from a sub-path.
  // (For the custom domain europe.genextlogistics.com later: set site back to it,
  //  remove `base`, and add a public/CNAME file.)
  site: 'https://sukritbirmani.github.io',
  base: '/genext-austria-site',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'de'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [
    sitemap({
      // Inner pages are English-only for v1; the homepage is bilingual.
      i18n: {
        defaultLocale: 'en',
        locales: { en: 'en', de: 'de' },
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
