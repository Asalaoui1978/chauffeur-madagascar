// Worker du site : sert les pages statiques (dist/) et gère les avis des voyageurs.
// - POST /api/avis : dépôt d'un avis (mis en attente, jamais publié sans validation)
// - GET  /api/avis : avis validés (affichés sur la page Avis)
// - POST /api/devis : demande de devis (table devis, effacée après 12 mois) ; POST /api/compteur : visites anonymes
// - /admin/avis et /admin/devis?cle=... : modération des avis, suivi des demandes et des visites (empreinte de la clé dans la table config)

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
  await env.DB.batch([
    env.DB.prepare('INSERT INTO devis (prenom, contact, personnes, debut, fin, jours, itineraire, message, langue, page, ip_hash) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)')
      .bind(x.prenom, x.contact, x.personnes, x.debut, x.fin, x.jours, x.itineraire || null, x.message || null, x.langue, x.page || null, ipHash),
    env.DB.prepare("DELETE FROM devis WHERE cree < datetime('now', '-12 months')"),
  ]);
  return json({ ok: true });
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

async function publies(env) {
  const { results } = await env.DB.prepare("SELECT id, prenom, pays, voyage, mois, note, texte, langue, mention FROM avis WHERE statut = 'publie' ORDER BY cree DESC LIMIT 100").all();
  return new Response(JSON.stringify(results), { headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'public, max-age=300' } });
}

const STYLE = `body{font:16px/1.5 system-ui,sans-serif;max-width:760px;margin:auto;padding:1rem;background:#faf6f0}nav a{margin-right:1rem}article{background:#fff;border-radius:12px;padding:1rem;margin:1rem 0;border-left:6px solid #e0a03a}article.publie,article.repondu{border-color:#2e7d4f}article.refuse,article.classe{opacity:.55;border-color:#999}blockquote{margin:.5rem 0;white-space:pre-wrap}.b{display:flex;gap:.5rem;flex-wrap:wrap}button,.lien{font:inherit;padding:.5rem .8rem;border-radius:8px;border:1px solid #ccc;background:#fff;color:#1f1a17;text-decoration:none}.lien{background:#24513f;color:#fff}table{border-collapse:collapse;width:100%}td,th{text-align:left;padding:.3rem .5rem;border-bottom:1px solid #e6ddd2}`;
const pageAdmin = (titre, cle, corps) => new Response(`<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${titre} – Tripack</title><style>${STYLE}</style></head>
<body><nav><a href="/admin/devis?cle=${encodeURIComponent(cle)}">Demandes de devis</a><a href="/admin/avis?cle=${encodeURIComponent(cle)}">Avis</a></nav><h1>${titre}</h1>${corps}<script>try{localStorage.setItem('interne','1')}catch(e){}</script></body></html>`,
  { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex', 'referrer-policy': 'no-referrer' } });
const bouton = (id, action, texte) => `<form method="post"><input type="hidden" name="id" value="${id}"><button name="action" value="${action}">${texte}</button></form>`;

async function admin(request, env, url) {
  // La clé n'est jamais stockée en clair : on compare son empreinte SHA-256 à celle de la table config
  const cle = url.searchParams.get('cle') || '';
  const ref = await env.DB.prepare("SELECT valeur FROM config WHERE cle = 'admin_hash'").first();
  if (!cle || !ref || !sameKey(await sha(cle), ref.valeur)) return new Response('Accès refusé', { status: 403 });
  return url.pathname === '/admin/devis' ? adminDevis(request, env, url, cle) : adminAvis(request, env, url, cle);
}

async function adminAvis(request, env, url, cle) {
  if (request.method === 'POST') {
    const f = await request.formData();
    const id = parseInt(f.get('id'), 10);
    const action = f.get('action');
    if (id && ['publie', 'refuse', 'en_attente'].includes(action)) await env.DB.prepare('UPDATE avis SET statut = ? WHERE id = ?').bind(action, id).run();
    if (id && action === 'supprimer') await env.DB.prepare('DELETE FROM avis WHERE id = ?').bind(id).run();
    return Response.redirect(url.toString(), 303);
  }
  const { results } = await env.DB.prepare("SELECT * FROM avis ORDER BY CASE statut WHEN 'en_attente' THEN 0 WHEN 'publie' THEN 1 ELSE 2 END, cree DESC LIMIT 200").all();
  const lignes = results.map((a) => `<article class="${a.statut}">
    <p><b>${esc(a.prenom)}</b>, ${esc(a.pays)} · ${esc(a.voyage || '')} ${esc(a.mois || '')} · ${a.note ? '★'.repeat(a.note) : ''} · <i>${esc(a.langue)}</i> · reçu le ${esc(a.cree)} · <b>${esc(a.statut.replace('_', ' '))}</b></p>
    <blockquote>${esc(a.texte)}</blockquote>
    <div class="b">${a.statut !== 'publie' ? bouton(a.id, 'publie', '✅ Publier') : bouton(a.id, 'en_attente', '↩︎ Retirer du site')}${a.statut !== 'refuse' ? bouton(a.id, 'refuse', '🚫 Refuser') : ''}${bouton(a.id, 'supprimer', '🗑 Supprimer')}</div>
  </article>`).join('') || '<p>Aucun avis pour l’instant.</p>';
  return pageAdmin('Avis des voyageurs', cle, `<p>Un avis n’apparaît sur le site qu’après « Publier ». Il s’affiche alors sur la page Avis dans les 5 minutes.</p>${lignes}`);
}

async function adminDevis(request, env, url, cle) {
  if (request.method === 'POST') {
    const f = await request.formData();
    const id = parseInt(f.get('id'), 10);
    const action = f.get('action');
    if (id && ['nouveau', 'repondu', 'classe'].includes(action)) await env.DB.prepare('UPDATE devis SET statut = ? WHERE id = ?').bind(action, id).run();
    if (id && action === 'supprimer') await env.DB.prepare('DELETE FROM devis WHERE id = ?').bind(id).run();
    return Response.redirect(url.toString(), 303);
  }
  const [demandes, totaux, pages, sources] = await env.DB.batch([
    env.DB.prepare("SELECT * FROM devis ORDER BY CASE statut WHEN 'nouveau' THEN 0 WHEN 'repondu' THEN 1 ELSE 2 END, cree DESC LIMIT 200"),
    env.DB.prepare("SELECT type, sum(n) AS n FROM compteur WHERE jour > date('now', '-30 days') GROUP BY type"),
    env.DB.prepare("SELECT page, sum(CASE type WHEN 'vue' THEN n ELSE 0 END) AS vues, sum(CASE type WHEN 'whatsapp' THEN n ELSE 0 END) AS wa FROM compteur WHERE jour > date('now', '-30 days') GROUP BY page ORDER BY wa DESC, vues DESC LIMIT 15"),
    env.DB.prepare("SELECT source, sum(n) AS n FROM compteur WHERE type = 'vue' AND source <> 'interne' AND jour > date('now', '-30 days') GROUP BY source ORDER BY n DESC"),
  ]).then((r) => r.map((x) => x.results));
  const lien = (c) => {
    if (c.includes('@')) return `<a class="lien" href="mailto:${encodeURIComponent(c)}?subject=${encodeURIComponent('Votre voyage à Madagascar / Your trip to Madagascar')}">✉️ Répondre par e-mail</a>`;
    return `<a class="lien" href="https://wa.me/${c.replace(/\D/g, '').replace(/^00/, '')}">💬 Répondre sur WhatsApp</a>`;
  };
  const lignes = demandes.map((a) => `<article class="${a.statut}">
    <p><b>${esc(a.prenom)}</b> · ${esc(a.contact)} · <i>${esc(a.langue)}</i> · reçu le ${esc(a.cree)} (heure UTC) · <b>${esc(a.statut)}</b></p>
    <p>${a.personnes ? `${a.personnes} pers. · ` : ''}${a.debut ? `du ${esc(a.debut)} ` : ''}${a.fin ? `au ${esc(a.fin)} · ` : ''}${a.jours ? `${a.jours} j × 50 € = ${a.jours * 50} € · ` : ''}${esc(a.itineraire || '')}</p>
    ${a.message ? `<blockquote>${esc(a.message)}</blockquote>` : ''}
    <div class="b">${lien(a.contact)}${a.statut !== 'repondu' ? bouton(a.id, 'repondu', '✅ Répondu') : ''}${a.statut !== 'classe' ? bouton(a.id, 'classe', '📁 Classer') : bouton(a.id, 'nouveau', '↩︎ Rouvrir')}${bouton(a.id, 'supprimer', '🗑 Supprimer')}</div>
  </article>`).join('') || '<p>Aucune demande pour l’instant.</p>';
  const t = Object.fromEntries(totaux.map((x) => [x.type, x.n]));
  const stats = `<h2>30 derniers jours</h2><p><b>${t.vue || 0}</b> pages vues · <b>${t.whatsapp || 0}</b> clics WhatsApp · <b>${t.devis || 0}</b> demandes envoyées</p>
    <table><tr><th>D’où viennent les visites</th><th>Arrivées</th></tr>${sources.map((x) => `<tr><td>${esc(x.source)}</td><td>${x.n}</td></tr>`).join('')}</table>
    <table><tr><th>Page</th><th>Vues</th><th>WhatsApp</th></tr>${pages.map((x) => `<tr><td>${esc(x.page)}</td><td>${x.vues}</td><td>${x.wa}</td></tr>`).join('')}</table>`;
  return pageAdmin('Demandes de devis', cle, lignes + stats);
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
      if (url.pathname === '/api/devis' && request.method === 'POST') return await devis(request, env);
      if (url.pathname === '/api/compteur' && request.method === 'POST') return await compter(request, env);
      if (url.pathname === '/admin/avis' || url.pathname === '/admin/devis') return await admin(request, env, url);
    } catch (e) {
      return json({ ok: false, erreur: 'serveur' }, 500);
    }
    return env.ASSETS.fetch(request);
  },
};
