// Worker du site : sert les pages statiques (dist/) et gère les avis des voyageurs.
// - POST /api/avis : dépôt d'un avis (mis en attente, jamais publié sans validation)
// - GET  /api/avis : avis validés (affichés sur la page Avis)
// - /admin/avis?cle=... : page de modération (empreinte de la clé dans la table config)

const HOTE = 'chauffeurmadagascar.com';
const ANCIENS_HOTES = ['www.chauffeurmadagascar.com', 'chauffeur.visitbelosurmer.com'];
const LANGS = ['fr', 'en', 'de', 'it', 'es'];
const json = (data, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
const clean = (v, max) => String(v ?? '').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').trim().slice(0, max);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

async function sha(text) {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('');
}

function sameKey(a, b) {
  if (!a || !b || a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}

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
  await env.DB.prepare('INSERT INTO avis (prenom, pays, voyage, mois, note, texte, langue, ip_hash) VALUES (?, ?, ?, ?, ?, ?, ?, ?)')
    .bind(avis.prenom, avis.pays, avis.voyage || null, avis.mois || null, avis.note, avis.texte, avis.langue, ipHash).run();
  return json({ ok: true });
}

async function publies(env) {
  const { results } = await env.DB.prepare("SELECT id, prenom, pays, voyage, mois, note, texte, langue, mention FROM avis WHERE statut = 'publie' ORDER BY cree DESC LIMIT 100").all();
  return new Response(JSON.stringify(results), { headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'public, max-age=300' } });
}

async function admin(request, env, url) {
  // La clé n'est jamais stockée en clair : on compare son empreinte SHA-256 à celle de la table config
  const cle = url.searchParams.get('cle') || '';
  const ref = await env.DB.prepare("SELECT valeur FROM config WHERE cle = 'admin_hash'").first();
  if (!cle || !ref || !sameKey(await sha(cle), ref.valeur)) return new Response('Accès refusé', { status: 403 });
  if (request.method === 'POST') {
    const f = await request.formData();
    const id = parseInt(f.get('id'), 10);
    const action = f.get('action');
    if (id && ['publie', 'refuse', 'en_attente'].includes(action)) await env.DB.prepare('UPDATE avis SET statut = ? WHERE id = ?').bind(action, id).run();
    if (id && action === 'supprimer') await env.DB.prepare('DELETE FROM avis WHERE id = ?').bind(id).run();
    return Response.redirect(url.toString(), 303);
  }
  const { results } = await env.DB.prepare("SELECT * FROM avis ORDER BY CASE statut WHEN 'en_attente' THEN 0 WHEN 'publie' THEN 1 ELSE 2 END, cree DESC LIMIT 200").all();
  const bouton = (id, action, texte) => `<form method="post"><input type="hidden" name="id" value="${id}"><button name="action" value="${action}">${texte}</button></form>`;
  const lignes = results.map((a) => `<article class="${a.statut}">
    <p><b>${esc(a.prenom)}</b>, ${esc(a.pays)} · ${esc(a.voyage || '')} ${esc(a.mois || '')} · ${a.note ? '★'.repeat(a.note) : ''} · <i>${esc(a.langue)}</i> · reçu le ${esc(a.cree)} · <b>${esc(a.statut.replace('_', ' '))}</b></p>
    <blockquote>${esc(a.texte)}</blockquote>
    <div class="b">${a.statut !== 'publie' ? bouton(a.id, 'publie', '✅ Publier') : bouton(a.id, 'en_attente', '↩︎ Retirer du site')}${a.statut !== 'refuse' ? bouton(a.id, 'refuse', '🚫 Refuser') : ''}${bouton(a.id, 'supprimer', '🗑 Supprimer')}</div>
  </article>`).join('') || '<p>Aucun avis pour l’instant.</p>';
  return new Response(`<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Modération des avis – Tripack</title>
<style>body{font:16px/1.5 system-ui,sans-serif;max-width:760px;margin:auto;padding:1rem;background:#faf6f0}article{background:#fff;border-radius:12px;padding:1rem;margin:1rem 0;border-left:6px solid #e0a03a}article.publie{border-color:#2e7d4f}article.refuse{opacity:.55;border-color:#999}blockquote{margin:.5rem 0;white-space:pre-wrap}.b{display:flex;gap:.5rem;flex-wrap:wrap}button{font:inherit;padding:.5rem .8rem;border-radius:8px;border:1px solid #ccc;background:#fff}</style></head>
<body><h1>Avis des voyageurs</h1><p>Un avis n’apparaît sur le site qu’après « Publier ». Il s’affiche alors sur la page Avis dans les 5 minutes.</p>${lignes}</body></html>`,
    { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex' } });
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
      if (url.pathname === '/admin/avis') return await admin(request, env, url);
    } catch (e) {
      return json({ ok: false, erreur: 'serveur' }, 500);
    }
    return env.ASSETS.fetch(request);
  },
};
