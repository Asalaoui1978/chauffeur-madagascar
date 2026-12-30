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
  // Tarif passé de 50 à 70 € par jour le 30 décembre 2026
  if (/^\/(chauffeur|itineraires|partager-chauffeur|contact)\//.test(p) || p === '/') return '2026-12-30';
  if (p === '/guide/andavadoaka/') return '2026-12-28';
  if (/^\/(blog|infos-pratiques)\//.test(p) || p === '/guide/isalo/' || p === '/guide/nosy-be/') return '2026-12-25';
  if (/^\/(guide|que-voir)\/.+/.test(p)) return '2026-12-24';
  if (p === '/avis/') return '2026-12-30';
  return undefined;
};

// Photos affichées sur chaque page, lues dans le HTML généré : signalées à Google Images par le sitemap.
const imagesDe = (chemin) => {
  try {
    const html = fs.readFileSync(new URL(`./dist${decodeURI(chemin)}index.html`, import.meta.url), 'utf8');
    const vues = [...html.matchAll(/<img[^>]*?\ssrc="(\/images\/[^"]+\.jpg)"/g)].map((m) => m[1]).filter((u) => !u.includes('og-default'));
    return [...new Set(vues)].map((u) => ({ url: `https://chauffeurmadagascar.com${u}` }));
  } catch { return []; }
};

// ⚠️ Remplacer par le domaine définitif quand il sera choisi.
export default defineConfig({
  site: 'https://chauffeurmadagascar.com',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'fr', locales: { fr: 'fr', en: 'en', de: 'de', it: 'it', es: 'es' } },
      serialize: (item) => { const d = maj(new URL(item.url).pathname); if (d) item.lastmod = new Date(d).toISOString(); const img = imagesDe(new URL(item.url).pathname); if (img.length) item.img = img; return item; },
      // Pages techniques sans intérêt pour Google
      filter: (page) => !/\/(credits-photos|404)\/?$/.test(page),
    }),
  ],
});
