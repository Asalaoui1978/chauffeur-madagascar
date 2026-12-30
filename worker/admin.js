// Espace d'administration de Patrick et Alexandre.
// - /admin/devis : demandes et statistiques ; /admin/devis?id=5 : fiche, réponse, notes
// - /admin/avis : modération des avis ; /admin/acces : lien personnel de Patrick (Alexandre seulement)
// Chacun ouvre une fois son lien (?cle=...) : la clé passe dans un cookie, puis disparaît de l'adresse.
import { clean, esc, sha, sameKey } from './outils.js';
import { MODELES } from './modeles.js';

const TARIF = 50; // € par jour, comme tarifJour dans src/data/site.ts
const PLACES = 4;
const WHATSAPP_PATRICK = '261347090909';
const COMPTES = { admin_hash: 'Alexandre', admin_hash_patrick: 'Patrick' };
const STATUTS = { nouveau: 'à traiter', repondu: 'répondu', classe: 'classé' };
const LANGUES = { fr: 'français', en: 'anglais', de: 'allemand', it: 'italien', es: 'espagnol' };
const QUESTIONS = { vols: 'Dates et heures de vol', jours: 'Nombre de jours', groupe: 'Adultes, enfants, bagages', route: 'Étapes souhaitées', hotels: 'Budget hôtels' };

const STYLE = `*{box-sizing:border-box}body{font:16px/1.5 system-ui,sans-serif;max-width:760px;margin:auto;padding:1rem;background:#faf6f0;color:#1f1a17}nav{display:flex;flex-wrap:wrap;gap:.4rem 1rem;align-items:center}nav span{margin-left:auto}a{color:#24513f}h1{line-height:1.2}
article,.carte{background:#fff;border-radius:12px;padding:1rem;margin:1rem 0}article{border-left:6px solid #e0a03a}article.publie,article.repondu{border-color:#2e7d4f}article.refuse,article.classe{opacity:.7;border-color:#999}
blockquote,.texte{margin:.5rem 0;white-space:pre-wrap;overflow-wrap:anywhere}.b{display:flex;gap:.5rem;flex-wrap:wrap;margin-top:.7rem}button,.lien{font:inherit;min-height:44px;padding:.5rem .9rem;border-radius:8px;border:1px solid #8a8178;background:#fff;color:#1f1a17;text-decoration:none;cursor:pointer}.lien,.fort{background:#24513f;color:#fff;border-color:#24513f}
:focus-visible{outline:3px solid #e0a03a;outline-offset:2px}label{display:block;margin:.6rem 0;font-weight:600}label.c{font-weight:400;display:flex;gap:.5rem;align-items:center;margin:.2rem 0;min-height:36px}input:not([type=checkbox]),select,textarea{display:block;width:100%;font:inherit;font-weight:400;padding:.6rem;border:1px solid #8a8178;border-radius:8px;background:#fff;color:inherit}input[type=checkbox]{width:20px;height:20px}fieldset{border:0;padding:0;margin:.8rem 0}legend{font-weight:600;padding:0}
.g{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:0 1rem}.alerte{background:#fdf0d5;border-radius:8px;padding:.6rem .8rem}.petit{font-size:.9rem;color:#5b524b}table{border-collapse:collapse;width:100%;margin-bottom:1rem}td,th{text-align:left;padding:.3rem .5rem;border-bottom:1px solid #e6ddd2;overflow-wrap:anywhere}[hidden]{display:none!important}`;

function page(ctx, titre, corps, script = '', status = 200) {
  const nonce = crypto.randomUUID();
  return new Response(`<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${esc(titre)} – Tripack</title><style>${STYLE}</style></head>
<body>${ctx.auteur ? `<nav><a href="/admin/devis">Demandes de devis</a><a href="/admin/avis">Avis</a>${ctx.chef ? '<a href="/admin/acces">Accès de Patrick</a>' : ''}<span>${ctx.auteur} · <a href="/admin/sortir">Se déconnecter</a></span></nav>` : ''}<main><h1>${esc(titre)}</h1>${corps}</main>
<script nonce="${nonce}">try{localStorage.setItem('interne','1')}catch(e){}document.addEventListener('submit',function(e){var q=e.submitter&&e.submitter.dataset.confirmer;if(q&&!confirm(q))e.preventDefault()});${script}</script></body></html>`, {
    status,
    headers: {
      'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex', 'referrer-policy': 'no-referrer',
      'content-security-policy': `default-src 'none'; style-src 'unsafe-inline'; script-src 'nonce-${nonce}'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'`,
    },
  });
}

const vers = (adresse, cookie) => new Response(null, { status: 303, headers: { location: adresse, 'cache-control': 'no-store', 'referrer-policy': 'no-referrer', ...(cookie ? { 'set-cookie': cookie } : {}) } });
const cookie = (valeur, duree) => `acces=${encodeURIComponent(valeur)}; Path=/admin; Max-Age=${duree}; HttpOnly; Secure; SameSite=Lax`;
const bouton = (id, action, texte, confirmer = '') => `<form method="post"><input type="hidden" name="id" value="${id}"><button name="action" value="${action}"${confirmer ? ` data-confirmer="${esc(confirmer)}"` : ''}>${texte}</button></form>`;
const quand = (utc) => new Intl.DateTimeFormat('fr-FR', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Indian/Antananarivo' }).format(new Date(`${utc.replace(' ', 'T')}Z`));
const jour = (d) => new Intl.DateTimeFormat('fr-FR', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(`${d}T00:00:00Z`));
const joursEntre = (a) => (a.debut && a.fin && a.fin >= a.debut ? Math.round((Date.parse(a.fin) - Date.parse(a.debut)) / 864e5) + 1 : null);

// Le voyageur écrit parfois son e-mail et son numéro dans le même champ
export function coordonnees(contact) {
  const email = (contact.match(/[^\s@,;<>()]+@[^\s@,;<>()]+\.[^\s@,;<>()]{2,}/) || [''])[0];
  const brut = (contact.replace(email, ' ').match(/\+?\d[\d\s().\/-]{6,}\d/) || [''])[0].replace(/\(0\)/, '').trim();
  let tel = brut.replace(/\D/g, '').replace(/^00/, '');
  if (/^03[2-9]\d{7}$/.test(tel)) tel = `261${tel.slice(1)}`; // mobile malgache
  return { email, tel, indicatif: !tel || !tel.startsWith('0') };
}

async function identifier(cle, env) {
  if (!cle) return null;
  const empreinte = await sha(cle);
  const { results } = await env.DB.prepare("SELECT cle, valeur FROM config WHERE cle IN ('admin_hash', 'admin_hash_patrick')").all();
  const trouve = results.find((r) => sameKey(empreinte, r.valeur));
  return trouve ? { auteur: COMPTES[trouve.cle], chef: trouve.cle === 'admin_hash' } : null;
}

export async function admin(request, env, url) {
  const parAdresse = url.searchParams.get('cle') || '';
  let parCookie = '';
  try { parCookie = decodeURIComponent((request.headers.get('cookie') || '').match(/(?:^|;\s*)acces=([^;]*)/)?.[1] || ''); } catch { /* cookie illisible : ignoré */ }
  const ctx = await identifier(parAdresse || parCookie, env);
  if (!ctx) return page({}, 'Accès refusé', '<p>Ouvrez votre lien personnel. S’il ne marche plus, demandez-en un nouveau à Alexandre.</p>', '', 403);
  if (request.method === 'POST' && !['same-origin', null].includes(request.headers.get('sec-fetch-site'))) return new Response('Refusé', { status: 403 });
  if (url.pathname === '/admin/sortir') return vers('/', cookie('', 0));
  if (parAdresse && request.method === 'GET') {
    url.searchParams.delete('cle');
    return vers(url.pathname + url.search, cookie(parAdresse, 31536000));
  }
  if (url.pathname === '/admin/avis') return avis(request, env, ctx);
  if (url.pathname === '/admin/acces' && ctx.chef) return acces(request, env, url, ctx);
  if (url.pathname === '/admin/devis') {
    if (request.method === 'POST') return modifierDevis(request, env, url, ctx);
    const id = parseInt(url.searchParams.get('id'), 10);
    return id ? fiche(env, id, ctx) : liste(env, ctx);
  }
  return vers('/admin/devis');
}

async function avis(request, env, ctx) {
  if (request.method === 'POST') {
    const f = await request.formData();
    const id = parseInt(f.get('id'), 10);
    const action = f.get('action');
    if (id && ['publie', 'refuse', 'en_attente'].includes(action)) await env.DB.prepare('UPDATE avis SET statut = ? WHERE id = ?').bind(action, id).run();
    if (id && action === 'supprimer') await env.DB.prepare('DELETE FROM avis WHERE id = ?').bind(id).run();
    return vers('/admin/avis');
  }
  const { results } = await env.DB.prepare("SELECT * FROM avis ORDER BY CASE statut WHEN 'en_attente' THEN 0 WHEN 'publie' THEN 1 ELSE 2 END, cree DESC LIMIT 200").all();
  const lignes = results.map((a) => `<article class="${esc(a.statut)}">
    <p><b>${esc(a.prenom)}</b>, ${esc(a.pays)} · ${esc(a.voyage || '')} ${esc(a.mois || '')} · ${a.note ? '★'.repeat(a.note) : ''} · <i>${esc(a.langue)}</i> · reçu le ${quand(a.cree)} · <b>${esc(a.statut.replace('_', ' '))}</b></p>
    <blockquote>${esc(a.texte)}</blockquote>
    <div class="b">${a.statut !== 'publie' ? bouton(a.id, 'publie', '✅ Publier') : bouton(a.id, 'en_attente', '↩︎ Retirer du site')}${a.statut !== 'refuse' ? bouton(a.id, 'refuse', '🚫 Refuser') : ''}${bouton(a.id, 'supprimer', '🗑 Supprimer', 'Supprimer définitivement cet avis ?')}</div>
  </article>`).join('') || '<p>Aucun avis pour l’instant.</p>';
  return page(ctx, 'Avis des voyageurs', `<p>Un avis n’apparaît sur le site qu’après « Publier ». Il s’affiche alors sur la page Avis dans les 5 minutes.</p>${lignes}`);
}

async function acces(request, env, url, ctx) {
  if (request.method === 'POST') {
    const action = (await request.formData()).get('action');
    if (action === 'retirer') await env.DB.prepare("DELETE FROM config WHERE cle = 'admin_hash_patrick'").run();
    if (action === 'creer') {
      const cle = [...crypto.getRandomValues(new Uint8Array(24))].map((x) => x.toString(16).padStart(2, '0')).join('');
      await env.DB.prepare("INSERT INTO config (cle, valeur) VALUES ('admin_hash_patrick', ?) ON CONFLICT (cle) DO UPDATE SET valeur = excluded.valeur").bind(await sha(cle)).run();
      const lien = `${url.origin}/admin/devis?cle=${cle}`;
      const message = `Bonjour Patrick, voici ton lien personnel pour répondre aux demandes de devis. Garde-le pour toi et ajoute la page à tes favoris : ${lien}`;
      return page(ctx, 'Lien de Patrick', `<div class="carte"><p>Ce lien ne s’affiche qu’une fois : envoyez-le maintenant.</p><p class="texte"><b>${esc(lien)}</b></p><div class="b"><a class="lien" target="_blank" rel="noopener" href="https://wa.me/${WHATSAPP_PATRICK}?text=${encodeURIComponent(message)}">💬 L’envoyer à Patrick sur WhatsApp</a></div><p>N’ouvrez pas ce lien ici : vous seriez connecté à la place de Patrick.</p></div>`);
    }
    return vers('/admin/acces');
  }
  const actif = await env.DB.prepare("SELECT 1 AS oui FROM config WHERE cle = 'admin_hash_patrick'").first();
  return page(ctx, 'Accès de Patrick', `<div class="carte"><p>${actif ? 'Patrick a un lien personnel actif.' : 'Patrick n’a pas encore de lien.'} Il voit les demandes et les avis, et ses réponses portent son nom.</p>
    <form method="post" class="b"><button class="fort" name="action" value="creer"${actif ? ' data-confirmer="L’ancien lien de Patrick ne marchera plus. Continuer ?"' : ''}>${actif ? 'Créer un nouveau lien' : 'Créer le lien de Patrick'}</button>${actif ? '<button name="action" value="retirer" data-confirmer="Retirer l’accès de Patrick ?">Retirer l’accès</button>' : ''}</form></div>`);
}

async function modifierDevis(request, env, url, ctx) {
  const f = await request.formData();
  const id = parseInt(f.get('id'), 10);
  const action = f.get('action');
  const existe = id && (await env.DB.prepare('SELECT id FROM devis WHERE id = ?').bind(id).first());
  if (!existe) return vers('/admin/devis');
  const suivi = (type, canal, texte) => env.DB.prepare('INSERT INTO devis_suivi (devis_id, auteur, type, canal, texte) VALUES (?, ?, ?, ?, ?)').bind(id, ctx.auteur, type, canal, texte);
  const statut = (s) => env.DB.prepare('UPDATE devis SET statut = ? WHERE id = ?').bind(s, id);
  if (action === 'supprimer') {
    await env.DB.batch([env.DB.prepare('DELETE FROM devis_suivi WHERE devis_id = ?').bind(id), env.DB.prepare('DELETE FROM devis WHERE id = ?').bind(id)]);
    return vers('/admin/devis');
  }
  if (Object.hasOwn(STATUTS, action)) await statut(action).run();
  if (action === 'prise') await suivi('prise', null, null).run();
  const texte = clean(f.get('texte'), 6000);
  if (action === 'note' && texte) await suivi('note', null, texte).run();
  if (action === 'reponse' && texte) {
    const canal = ['whatsapp', 'email'].includes(f.get('canal')) ? f.get('canal') : 'autre';
    await env.DB.batch([suivi('reponse', canal, texte), statut('repondu')]);
    return vers(`/admin/devis?id=${id}&enregistre=1`);
  }
  return vers(`/admin/devis?id=${id}`);
}

function resume(a) {
  const n = a.jours || joursEntre(a);
  return [a.personnes && `${a.personnes} pers.`, a.debut && `du ${jour(a.debut)}`, a.fin && `au ${jour(a.fin)}`, n && `${n} j × ${TARIF} € = ${n * TARIF} €`, a.itineraire].filter(Boolean).map(esc).join(' · ');
}

async function liste(env, ctx) {
  const [demandes, totaux, pages, sources] = (await env.DB.batch([
    env.DB.prepare(`SELECT d.*, (SELECT auteur FROM devis_suivi s WHERE s.devis_id = d.id AND s.type = 'prise' ORDER BY s.id DESC LIMIT 1) AS pris,
      (SELECT auteur FROM devis_suivi s WHERE s.devis_id = d.id AND s.type = 'reponse' ORDER BY s.id DESC LIMIT 1) AS repondant
      FROM devis d ORDER BY CASE statut WHEN 'nouveau' THEN 0 WHEN 'repondu' THEN 1 ELSE 2 END, cree DESC LIMIT 200`),
    env.DB.prepare("SELECT type, sum(n) AS n FROM compteur WHERE jour > date('now', '-30 days') GROUP BY type"),
    env.DB.prepare("SELECT page, sum(CASE type WHEN 'vue' THEN n ELSE 0 END) AS vues, sum(CASE type WHEN 'whatsapp' THEN n ELSE 0 END) AS wa FROM compteur WHERE jour > date('now', '-30 days') GROUP BY page ORDER BY wa DESC, vues DESC LIMIT 15"),
    env.DB.prepare("SELECT source, sum(n) AS n FROM compteur WHERE type = 'vue' AND source <> 'interne' AND jour > date('now', '-30 days') GROUP BY source ORDER BY n DESC"),
  ])).map((x) => x.results);
  const lignes = demandes.map((a) => `<article class="${esc(a.statut)}">
    <p><b>${esc(a.prenom)}</b> · ${esc(LANGUES[a.langue] || a.langue)} · reçu le ${quand(a.cree)} · <b>${STATUTS[a.statut] || esc(a.statut)}${a.statut === 'repondu' && a.repondant ? ` par ${esc(a.repondant)}` : ''}</b></p>
    <p>${resume(a)}</p>${a.statut === 'nouveau' && a.pris ? `<p>👤 ${esc(a.pris)} s’en occupe</p>` : ''}
    <div class="b"><a class="lien" href="/admin/devis?id=${a.id}">${a.statut === 'nouveau' ? 'Lire et répondre' : 'Ouvrir'}</a></div>
  </article>`).join('') || '<p>Aucune demande pour l’instant.</p>';
  const t = Object.fromEntries(totaux.map((x) => [x.type, x.n]));
  const attente = demandes.filter((a) => a.statut === 'nouveau').length;
  return page(ctx, 'Demandes de devis', `<p><b>${attente}</b> à traiter</p>${lignes}<h2>30 derniers jours</h2><p><b>${t.vue || 0}</b> pages vues · <b>${t.whatsapp || 0}</b> clics WhatsApp · <b>${t.devis || 0}</b> demandes envoyées</p>
    <table><tr><th>D’où viennent les visites</th><th>Arrivées</th></tr>${sources.map((x) => `<tr><td>${esc(x.source)}</td><td>${x.n}</td></tr>`).join('')}</table>
    <table><tr><th>Page</th><th>Vues</th><th>WhatsApp</th></tr>${pages.map((x) => `<tr><td>${esc(x.page)}</td><td>${x.vues}</td><td>${x.wa}</td></tr>`).join('')}</table>`);
}

async function fiche(env, id, ctx) {
  const a = await env.DB.prepare('SELECT * FROM devis WHERE id = ?').bind(id).first();
  if (!a) return page(ctx, 'Demande introuvable', '<p>Elle a peut-être été supprimée. <a href="/admin/devis">Voir les demandes</a></p>', '', 404);
  const { results: suivi } = await env.DB.prepare('SELECT * FROM devis_suivi WHERE devis_id = ? ORDER BY id DESC').bind(id).all();
  const { email, tel, indicatif } = coordonnees(a.contact);
  const calcul = joursEntre(a);
  const pris = suivi.find((s) => s.type === 'prise');
  const alertes = [
    a.jours && calcul && a.jours !== calcul && `Le voyageur indique ${a.jours} jours, mais ses dates en couvrent ${calcul}. À vérifier avec lui.`,
    a.personnes > PLACES && `${a.personnes} voyageurs : la voiture n’a que ${PLACES} places passagers.`,
    !indicatif && 'Le numéro n’a pas d’indicatif de pays : WhatsApp risque de ne pas le trouver.',
  ].filter(Boolean).map((x) => `<p class="alerte">⚠️ ${esc(x)}</p>`).join('');
  const titres = { reponse: 'a répondu', note: 'a noté', prise: 's’occupe de cette demande' };
  const canaux = { whatsapp: ' sur WhatsApp', email: ' par e-mail', autre: '' };
  const historique = suivi.map((s) => `<div class="carte"><p><b>${esc(s.auteur)}</b> ${titres[s.type] || ''}${canaux[s.canal] || ''} · <span class="petit">${quand(s.cree)}</span></p>${s.texte ? `<div class="texte">${esc(s.texte)}</div>` : ''}</div>`).join('');
  const options = Object.entries(LANGUES).map(([k, v]) => `<option value="${k}"${k === a.langue ? ' selected' : ''}>${v}</option>`).join('');
  const corps = `<article class="${esc(a.statut)}"><p><b>${STATUTS[a.statut] || esc(a.statut)}</b> · ${esc(LANGUES[a.langue] || a.langue)} · reçu le ${quand(a.cree)} (heure de Madagascar)</p>
    <p>${resume(a)}</p><p>Contact : <b class="texte">${esc(a.contact)}</b></p>${a.message ? `<blockquote>${esc(a.message)}</blockquote>` : ''}${alertes}${pris ? `<p>👤 ${esc(pris.auteur)} s’en occupe</p>` : ''}
    <div class="b">${a.statut === 'nouveau' && pris?.auteur !== ctx.auteur ? bouton(id, 'prise', '👤 Je m’en occupe') : ''}${a.statut !== 'nouveau' ? bouton(id, 'nouveau', '↩︎ Remettre à traiter') : ''}${a.statut !== 'classe' ? bouton(id, 'classe', '📁 Classer') : ''}${bouton(id, 'supprimer', '🗑 Supprimer', 'Supprimer définitivement cette demande et son historique ?')}</div></article>
  <section class="carte"><h2>Répondre</h2>
    <div id="reglages"><div class="g"><label>Langue<select id="langue">${options}</select></label><label>Jours<input id="jours" type="number" min="1" max="120" value="${a.jours || calcul || ''}"></label><label>€ par jour<input id="tarif" type="number" min="1" value="${TARIF}"></label><label>Carburant estimé (€)<input id="carburant" type="number" min="0" placeholder="facultatif"></label></div>
    <label class="c"><input type="checkbox" id="dispo"> Disponibilité vérifiée : la confirmer dans le message</label>
    <label>Visites et activités (facultatif, une par ligne, dans la langue du voyageur)<textarea id="visites" rows="3"></textarea></label>
    <fieldset><legend>Questions à poser</legend>${Object.entries(QUESTIONS).map(([k, v]) => `<label class="c"><input type="checkbox" data-q="${k}"${k === 'vols' || (k === 'jours' && a.jours && calcul && a.jours !== calcul) || (k === 'route' && !a.itineraire) ? ' checked' : ''}> ${v}</label>`).join('')}</fieldset></div>
    <form method="post" id="envoi"><input type="hidden" name="id" value="${id}"><input type="hidden" name="action" value="reponse"><input type="hidden" name="canal" id="canal" value="autre">
      <label>Message (modifiable)<textarea name="texte" id="texte" rows="16" maxlength="6000" required></textarea></label>
      <p id="modifie" class="petit" hidden>Vous avez modifié le texte : les réglages ne le changent plus. <button type="button" id="refaire">Refaire le message</button></p>
      <div class="b">${tel ? '<a class="lien" id="wa" target="_blank" rel="noopener">💬 Ouvrir dans WhatsApp</a>' : ''}${email ? '<a class="lien" id="mail">✉️ Ouvrir dans l’e-mail</a>' : ''}<button type="button" id="copier">📋 Copier</button></div>
      <p class="petit">Rien ne part tout seul : vous envoyez le message depuis WhatsApp ou votre messagerie, puis vous l’enregistrez ici.</p>
      <div class="b"><button class="fort" id="fait">✅ Message envoyé : enregistrer</button></div></form></section>
  <section class="carte"><h2>Note interne</h2><form method="post"><input type="hidden" name="id" value="${id}"><label>Visible seulement par vous deux<textarea name="texte" rows="2" maxlength="6000" required></textarea></label><button name="action" value="note">Ajouter la note</button></form></section>
  <h2>Historique</h2>${historique || '<p>Rien pour l’instant.</p>'}`;
  const donnees = JSON.stringify({ id, prenom: a.prenom, auteur: ctx.auteur, tel, email, modeles: MODELES }).replace(/</g, '\\u003c');
  return page(ctx, a.prenom, corps, `(${client})(${donnees});`);
}

// Exécuté dans le navigateur : compose le message à partir des réglages, garde le brouillon sur l'appareil
const client = String.raw`function(D){
  var $=function(i){return document.getElementById(i)},texte=$('texte'),cle='devis-brouillon-'+D.id,libre=false;
  function garder(v){try{v===null?localStorage.removeItem(cle):localStorage.setItem(cle,v)}catch(e){}}
  function met(s,o){return s.replace(/\{(\w+)\}/g,function(_,k){return o[k]})}
  function composer(){
    var m=D.modeles[$('langue').value],j=+$('jours').value,t=+$('tarif').value,c=+$('carburant').value,v=$('visites').value.trim(),p=[met(m.bonjour,D),m.merci+($('dispo').checked?' '+m.dispo:'')];
    if(j>0&&t>0)p.push(met(m.prix,{jours:j,tarif:t,total:j*t}));
    p.push(m.compris+'\n'+(c>0?met(m.estime,{montant:c}):m.carburant));
    if(v)p.push(m.visites+'\n'+v.split('\n').filter(Boolean).map(function(l){return '- '+l.replace(/^-\s*/,'')}).join('\n'));
    var q=[].slice.call(document.querySelectorAll('[data-q]:checked')).map(function(x){return '- '+m.q[x.dataset.q]});
    if(q.length)p.push(m.questions+'\n'+q.join('\n'));
    if(!$('dispo').checked)p.push(m.suite);
    p.push(m.fin+'\n'+D.auteur);texte.value=p.join('\n\n');liens();
  }
  function liens(){
    var x=encodeURIComponent(texte.value);
    if($('wa'))$('wa').href='https://wa.me/'+D.tel+'?text='+x;
    if($('mail'))$('mail').href='mailto:'+encodeURIComponent(D.email).replace('%40','@')+'?subject='+encodeURIComponent(D.modeles[$('langue').value].objet)+'&body='+encodeURIComponent(texte.value.replace(/\r?\n/g,'\r\n'));
  }
  function mode(l){libre=l;$('modifie').hidden=!l}
  if(/[?&]enregistre=1/.test(location.search)){garder(null);history.replaceState(null,'','/admin/devis?id='+D.id)}
  var b=null;try{b=localStorage.getItem(cle)}catch(e){}
  if(b){texte.value=b;mode(true);liens()}else composer();
  $('reglages').addEventListener('input',function(){libre?liens():composer()});
  texte.addEventListener('input',function(){mode(true);garder(texte.value);liens()});
  $('refaire').addEventListener('click',function(){if(confirm('Remplacer votre texte par le message automatique ?')){garder(null);mode(false);composer()}});
  $('copier').addEventListener('click',function(){var t=this;navigator.clipboard.writeText(texte.value).then(function(){t.textContent='✅ Copié'},function(){texte.select();t.textContent='Texte sélectionné : copiez-le'})});
  ['wa','mail'].forEach(function(i){if($(i))$(i).addEventListener('click',function(){$('canal').value=i==='wa'?'whatsapp':'email';garder(texte.value)})});
}`;
