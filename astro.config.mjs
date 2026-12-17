// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// ⚠️ Remplacer par le domaine définitif quand il sera choisi.
export default defineConfig({
  site: 'https://chauffeurmadagascar.com',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'fr', locales: { fr: 'fr', en: 'en', de: 'de', it: 'it', es: 'es' } },
      // Pages techniques sans intérêt pour Google
      filter: (page) => !/\/(credits-photos|404)\/?$/.test(page),
    }),
  ],
});
