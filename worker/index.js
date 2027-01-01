// Worker du site : sert les pages statiques (dist/) et gère les avis des voyageurs.
// - POST /api/avis : dépôt d'un avis (mis en attente, jamais publié sans validation)
// - GET  /api/avis : avis validés (affichés sur la page Avis)
// - POST /api/avis/photo, GET /photos-avis/<id>.jpg : photos jointes aux avis (worker/photos.js)
// - POST /api/devis : demande de devis (table devis, effacée après 12 mois) ; POST /api/compteur : visites anonymes
// - /message/<jeton> : conversation privée avec un voyageur (worker/message.js)
// - /admin/... : espace de Patrick et Alexandre, voir worker/admin.js (devis, avis, accès) et worker/gestion.js (clients, voyages, comptabilité)

import { clean, jeton, sha } from './outils.js';
import { admin } from './admin.js';
import { ajouterPhoto, photoPublique } from './photos.js';
import { PAGE_AVIS, pageAvis } from './avis-page.js';
import { message } from './message.js';
import { oublier } from './gestion.js';

const HOTE = 'chauffeurmadagascar.com';
const ANCIENS_HOTES = ['www.chauffeurmadagascar.com', 'chauffeur.visitbelosurmer.com'];
const LANGS = ['fr', 'en', 'de', 'it', 'es'];
const json = (data, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
async function deposer(request, env) {
  let d;
  try { d = await request.json(); } catch { return json({ ok: false, erreur: 'format' }, 400); }
  // Pièges à robots : champ caché rempli, ou formulaire envoyé en moins de 4 secondes
  if (d.site || (Number(d.t) && Date.now() - Number(d.t) < 4000)) return json({ ok: true });
  const avis = {
    prenom: clean(d.prenom, 40), pays: clean(d.pays, 60), voyage: clean(d.voyage, 80),
    mois: /^\d{4}-\d{2}$/.test(d.mois || '') ? d.mois : '',
    note: Math.min(5, Math.max(1, parseInt(d.note, 10) || 0)) || null,
    texte: clean(d.texte, 2000), langue: LANGS.includes(d.langue) ? d.langue : 'fr',
  };
  if (!avis.prenom || !avis.pays || avis.texte.length < 10 || d.accord !== true) return json({ ok: false, erreur: 'champs' }, 400);
  const ip = request.headers.get('cf-connecting-ip') || '';
  const ipHash = (await sha(ip + (env.SEL || 'tripack'))).slice(0, 16);
  const { n } = await env.DB.prepare("SELECT count(*) AS n FROM avis WHERE ip_hash = ? AND cree > datetime('now', '-1 day')").bind(ipHash).first();
  if (n >= 5) return json({ ok: false, erreur: 'limite' }, 429);
  const secret = jeton();
  await env.DB.prepare('INSERT INTO avis (prenom, pays, voyage, mois, note, texte, langue, ip_hash, jeton) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)')
    .bind(avis.prenom, avis.pays, avis.voyage || null, avis.mois || null, avis.note, avis.texte, avis.langue, ipHash, secret).run();
  return json({ ok: true, photos: secret });
}

// Demande de devis : enregistrée dans la base, effacée au bout de 12 mois
async function devis(request, env) {
  let d;
  try { d = await request.json(); } catch { return json({ ok: false, erreur: 'format' }, 400); }
  if (d.site || (Number(d.t) && Date.now() - Number(d.t) < 3000)) return json({ ok: true });
  const date = (v) => (/^\d{4}-\d{2}-\d{2}$/.test(v || '') ? v : null);
  const entier = (v, max) => Math.min(max, Math.max(1, parseInt(v, 10) || 0)) || null;
  const x = {
    prenom: clean(d.prenom, 60), contact: clean(d.contact, 120), personnes: entier(d.personnes, 50), debut: date(d.debut), fin: date(d.fin),
    jours: entier(d.jours, 120), itineraire: clean(d.itineraire, 120), message: clean(d.message, 3000),
    langue: LANGS.includes(d.langue) ? d.langue : 'fr', page: clean(d.page, 120),
  };
  const joignable = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(x.contact) || x.contact.replace(/\D/g, '').length >= 8;
  if (!x.prenom || !joignable) return json({ ok: false, erreur: 'champs' }, 400);
  const ipHash = (await sha((request.headers.get('cf-connecting-ip') || '') + (env.SEL || 'tripack'))).slice(0, 16);
  const { n } = await env.DB.prepare("SELECT count(*) AS n FROM devis WHERE ip_hash = ? AND cree > datetime('now', '-1 day')").bind(ipHash).first();
  if (n >= 5) return json({ ok: false, erreur: 'limite' }, 429);
  const secret = jeton();
  await env.DB.batch([
    env.DB.prepare('INSERT INTO devis (prenom, contact, personnes, debut, fin, jours, itineraire, message, langue, page, ip_hash, jeton) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)')
      .bind(x.prenom, x.contact, x.personnes, x.debut, x.fin, x.jours, x.itineraire || null, x.message || null, x.langue, x.page || null, ipHash, secret),
    env.DB.prepare("DELETE FROM devis WHERE cree < datetime('now', '-12 months')"),
    env.DB.prepare('DELETE FROM devis_suivi WHERE devis_id NOT IN (SELECT id FROM devis)'),
    ...oublier(env),
  ]);
  return json({ ok: true, suivi: `/message/${secret}` });
}

// Compteur anonyme : un total par jour, par page et par origine. Ni cookie, ni adresse IP, ni identifiant.
async function compter(request, env) {
  if (!['same-origin', null].includes(request.headers.get('sec-fetch-site'))) return new Response(null, { status: 204 });
  // Les robots ne comptent pas comme des visites
  if (/bot|crawl|spider|headless|lighthouse|preview|scan|python|curl|axios|google-inspection/i.test(request.headers.get('user-agent') || 'bot')) return new Response(null, { status: 204 });
  let d;
  try { d = await request.json(); } catch { return new Response(null, { status: 204 }); }
  const type = ['vue', 'whatsapp', 'devis'].includes(d.type) ? d.type : null;
  const page = /^\/[a-z0-9\-/]{0,90}$/.test(d.page || '') ? d.page : null;
  const source = ['google', 'bing', 'autre-moteur', 'facebook', 'ia', 'interne', 'direct', 'autre-site'].includes(d.source) ? d.source : 'direct';
  if (type && page) await env.DB.prepare("INSERT INTO compteur (jour, type, page, source) VALUES (date('now'), ?, ?, ?) ON CONFLICT (jour, type, page, source) DO UPDATE SET n = n + 1").bind(type, page, source).run();
  return new Response(null, { status: 204 });
}

async function lireAvis(env) {
  const [{ results }, photos] = await env.DB.batch([
    env.DB.prepare("SELECT id, prenom, pays, voyage, mois, note, texte, langue, mention FROM avis WHERE statut = 'publie' ORDER BY cree DESC LIMIT 100"),
    env.DB.prepare("SELECT p.id, p.avis_id, p.largeur, p.hauteur FROM avis_photos p JOIN avis a ON a.id = p.avis_id WHERE a.statut = 'publie' ORDER BY p.id"),
  ]);
  for (const a of results) a.photos = photos.results.filter((p) => p.avis_id === a.id).map((p) => ({ id: p.id, l: p.largeur, h: p.hauteur }));
  return results;
}

async function publies(env) {
  const results = await lireAvis(env);
  return new Response(JSON.stringify(results), { headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'public, max-age=300' } });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    // Une seule adresse pour Google : www, l'ancien sous-domaine et http renvoient vers https://chauffeurmadagascar.com
    const doublon = ANCIENS_HOTES.includes(url.hostname) || (url.hostname === HOTE && url.protocol === 'http:');
    if (doublon && ['GET', 'HEAD'].includes(request.method)) {
      return Response.redirect(`https://${HOTE}${url.pathname}${url.search}`, 301);
    }
    try {
      if (url.pathname === '/api/avis' && request.method === 'POST') return await deposer(request, env);
      if (url.pathname === '/api/avis' && request.method === 'GET') return await publies(env);
      if (url.pathname === '/api/avis/photo' && request.method === 'POST') return await ajouterPhoto(request, env);
      if (url.pathname.startsWith('/photos-avis/')) return await photoPublique(env, url);
      if (url.pathname === '/api/devis' && request.method === 'POST') return await devis(request, env);
      if (url.pathname === '/api/compteur' && request.method === 'POST') return await compter(request, env);
      if (request.method === 'GET' && PAGE_AVIS.test(url.pathname)) return await pageAvis(request, env, lireAvis);
      if (url.pathname.startsWith('/message/')) return await message(request, env, url);
      if (/^\/admin(\/|$)/.test(url.pathname)) return await admin(request, env, url);
    } catch (e) {
      console.error(url.pathname, e?.stack || e);
      return json({ ok: false, erreur: 'serveur' }, 500);
    }
    return env.ASSETS.fetch(request);
  },
};
