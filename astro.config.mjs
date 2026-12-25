// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import fs from 'node:fs';

// Date de dernière vraie mise à jour (sitemap) : à compléter quand le contenu d'une page change.
const maj = (chemin) => {
  const p = chemin.replace(/^\/(en|de|it|es)(?=\/)/, '');
  const blog = p.match(/^\/blog\/([^/]+)\/$/);
  if (blog) {
    const t = fs.readFileSync(new URL(`./src/pages/blog/${blog[1]}.md`, import.meta.url), 'utf8');
    return (t.match(/^updated: "(.+)"/m) || t.match(/^date: "(.+)"/m))?.[1];
  }
  if (/^\/(chauffeur|itineraires|blog|infos-pratiques)\//.test(p) || p === '/guide/isalo/' || p === '/guide/nosy-be/') return '2026-12-25';
  if (/^\/(guide|que-voir)\/.+/.test(p)) return '2026-12-24';
  if (p === '/' || p === '/contact/') return '2026-12-23';
  return undefined;
};

// ⚠️ Remplacer par le domaine définitif quand il sera choisi.
export default defineConfig({
  site: 'https://chauffeurmadagascar.com',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'fr', locales: { fr: 'fr', en: 'en', de: 'de', it: 'it', es: 'es' } },
      serialize: (item) => { const d = maj(new URL(item.url).pathname); if (d) item.lastmod = new Date(d).toISOString(); return item; },
      // Pages techniques sans intérêt pour Google
      filter: (page) => !/\/(credits-photos|404)\/?$/.test(page),
    }),
  ],
});
