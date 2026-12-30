// Photos jointes aux avis. Le navigateur les réduit et les réencode en JPEG (ce qui efface la position GPS) ;
// ici on vérifie, on enregistre, et on ne montre que celles des avis publiés.
import { sameKey } from './outils.js';

const MAX_PAR_AVIS = 4;
const MAX_GRANDE = 700_000; // caractères base64, environ 520 Ko
const MAX_MINI = 110_000;
const MAX_TOTAL = 300_000_000; // la base gratuite est limitée à 500 Mo
const reponse = (ok, erreur, status = 200) => Response.json(ok ? { ok } : { ok, erreur }, { status, headers: { 'cache-control': 'no-store' } });

// JPEG en base64, sans bloc « Exif » (position GPS, modèle d'appareil)
function jpegPropre(v, max) {
  if (typeof v !== 'string' || v.length < 200 || v.length > max || v.length % 4 || !v.startsWith('/9j/') || !/^[A-Za-z0-9+/]+={0,2}$/.test(v)) return false;
  return !atob(v.slice(0, 4000)).includes('Exif');
}

export async function ajouterPhoto(request, env) {
  if (Number(request.headers.get('content-length')) > 900_000) return reponse(false, 'taille', 413);
  let d;
  try { d = await request.json(); } catch { return reponse(false, 'format', 400); }
  const cote = (v) => (Number.isInteger(v) && v > 0 && v <= 2000 ? v : 0);
  if (d.accord !== true || !cote(d.largeur) || !cote(d.hauteur) || !jpegPropre(d.grande, MAX_GRANDE) || !jpegPropre(d.mini, MAX_MINI)) return reponse(false, 'format', 400);
  const secret = String(d.jeton || '');
  const a = await env.DB.prepare("SELECT id, jeton, (SELECT count(*) FROM avis_photos WHERE avis_id = avis.id) AS n FROM avis WHERE jeton = ? AND statut = 'en_attente' AND cree > datetime('now', '-1 hour')").bind(secret).first();
  if (!a || !sameKey(secret, a.jeton)) return reponse(false, 'avis', 403);
  const { total } = await env.DB.prepare('SELECT coalesce(sum(octets), 0) AS total FROM avis_photos').first();
  const octets = d.grande.length + d.mini.length;
  if (a.n >= MAX_PAR_AVIS || total + octets > MAX_TOTAL) return reponse(false, 'limite', 429);
  await env.DB.prepare('INSERT INTO avis_photos (avis_id, grande, mini, largeur, hauteur, octets) VALUES (?, ?, ?, ?, ?, ?)').bind(a.id, d.grande, d.mini, d.largeur, d.hauteur, octets).run();
  return reponse(true);
}

const image = (base64, cache) => new Response(Uint8Array.from(atob(base64), (c) => c.charCodeAt(0)), {
  headers: { 'content-type': 'image/jpeg', 'x-content-type-options': 'nosniff', 'x-robots-tag': 'noindex', 'cache-control': cache },
});

async function charger(env, url, condition, cache) {
  const [, id, mini] = url.pathname.match(/\/(\d{1,9})(-mini)?\.jpg$/) || [];
  const p = id && (await env.DB.prepare(`SELECT p.${mini ? 'mini' : 'grande'} AS image FROM avis_photos p JOIN avis a ON a.id = p.avis_id WHERE p.id = ? ${condition}`).bind(Number(id)).first());
  return p ? image(p.image, cache) : new Response('Introuvable', { status: 404, headers: { 'cache-control': 'no-store' } });
}
export const photoPublique = (env, url) => charger(env, url, "AND a.statut = 'publie'", 'public, max-age=3600');
export const photoAdmin = (env, url) => charger(env, url, '', 'private, no-store');
