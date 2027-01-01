// Inscrit les avis publiés dans le HTML de la page Avis, pour Google et les navigateurs sans JavaScript.
// Les textes traduits et les libellés sont lus sur la balise [data-avis-live] produite par src/components/AvisLive.astro ;
// ce composant remplace ensuite ces fiches par les siennes (bouton « original », photos agrandies) : garder les deux identiques.
import { esc } from './outils.js';

export const PAGE_AVIS = /^\/(?:(?:en|de|it|es)\/)?avis\/$/;
const LANGUES = ['fr', 'en', 'de', 'it', 'es'];
const PAYS = ['FR', 'ES', 'DE', 'IT', 'BE', 'CH', 'GB', 'US', 'CA', 'AT', 'NL', 'PT', 'IE', 'LU', 'MG', 'RE', 'MU', 'AU', 'PL', 'CZ', 'SE', 'DK', 'NO'];
const decoder = (s) => String(s ?? '').replace(/&(?:#34|quot);/g, '"').replace(/&(?:#39|apos);/g, "'").replace(/&(?:#60|lt);/g, '<').replace(/&(?:#62|gt);/g, '>').replace(/&(?:#38|amp);/g, '&');

function nomPays(pays, lang) {
  const ici = new Intl.DisplayNames([lang], { type: 'region' });
  if (/^[A-Z]{2}$/.test(pays)) return ici.of(pays) || pays;
  for (const l of LANGUES) {
    const noms = new Intl.DisplayNames([l], { type: 'region' });
    const code = PAYS.find((c) => noms.of(c)?.toLowerCase() === pays.trim().toLowerCase());
    if (code) return ici.of(code);
  }
  return pays;
}

export function rendreAvis(avis, attribut) {
  const lire = (nom, defaut) => { try { return JSON.parse(decoder(attribut(nom))); } catch { return defaut; } };
  const texte = (nom) => decoder(attribut(nom));
  const lang = texte('data-lang') || 'fr';
  const trads = lire('data-trad', {}) ?? {};
  const notes = lire('data-notes', {});
  const mois = lire('data-months', []);
  const sauf = lire('data-sauf', []);
  return avis.filter((a) => !sauf.includes(a.id)).slice(0, Number(texte('data-max')) || 100).map((a) => {
    const t = a.langue !== lang ? trads[a.id] : undefined;
    const [an, m] = String(a.mois || '').split('-');
    const details = [trads[a.id]?.voyage ?? a.voyage, m ? `${mois[Number(m) - 1]} ${an}` : ''].filter(Boolean).join(', ');
    const photos = (a.photos || []).map((p, i) => `<a href="/photos-avis/${Number(p.id)}.jpg"><img src="/photos-avis/${Number(p.id)}-mini.jpg" width="160" height="160" loading="lazy" alt="${esc(`${texte('data-photo')} ${a.prenom} (${i + 1})`)}"></a>`).join('');
    return `<figure class="avis-card"><blockquote style="white-space:pre-line" lang="${t ? lang : esc(a.langue)}">${a.note ? `${'★'.repeat(a.note)} ` : ''}« ${esc((t ? t.texte : a.texte).trim())} »</blockquote>${photos ? `<div class="avis-photos">${photos}</div>` : ''}`
      + `<figcaption><strong>${esc(a.prenom)}</strong>, ${esc(nomPays(a.pays, lang))}<span class="muted">${a.mention === 'createur' ? ` · ${esc(texte('data-createur'))}` : ''}${details ? ` · ${esc(texte('data-trip'))} : ${esc(details)}` : ''}</span></figcaption>`
      + `${t ? `<p class="avis-trad muted">${esc(notes[a.langue] ?? '')}</p>` : ''}</figure>`;
  }).join('');
}

export async function pageAvis(request, env, lireAvis) {
  // Pas de réponse « 304 inchangé » : la page change quand un avis est publié, même si le fichier est le même
  const entetes = new Headers(request.headers);
  entetes.delete('if-none-match'); entetes.delete('if-modified-since');
  const [page, avis] = await Promise.all([env.ASSETS.fetch(new Request(request, { headers: entetes })), lireAvis(env).catch(() => [])]);
  if (page.status !== 200 || !avis.length) return page;
  const reponse = new Response(page.body, page);
  reponse.headers.delete('etag'); reponse.headers.delete('last-modified');
  return new HTMLRewriter()
    .on('[data-avis-live]', { element(e) { try { e.append(rendreAvis(avis, (n) => e.getAttribute(n)), { html: true }); } catch (x) { console.error('avis', x); } } })
    .on('#avis-vide', { element(e) { e.remove(); } })
    .transform(reponse);
}
