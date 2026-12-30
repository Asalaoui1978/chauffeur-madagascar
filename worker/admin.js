// Espace d'administration de Patrick et Alexandre.
// - /admin/devis : demandes et statistiques ; /admin/devis?id=5 : fiche, réponse, notes
// - /admin/avis : modération des avis ; connexion, invitations et mots de passe : voir comptes.js
import { clean, esc, sha, jeton, document, vers, STYLE } from './outils.js';
import { photoAdmin } from './photos.js';
import { MODELES } from './modeles.js';
import { ouvrirSession, connexion, inscription, compte, sortir } from './comptes.js';

const TARIF = 50; // € par jour, comme tarifJour dans src/data/site.ts
const PLACES = 4;
const STATUTS = { nouveau: 'à traiter', repondu: 'répondu', classe: 'classé' };
const LANGUES = { fr: 'français', en: 'anglais', de: 'allemand', it: 'italien', es: 'espagnol' };
const QUESTIONS = { vols: 'Dates et heures de vol', jours: 'Nombre de jours', groupe: 'Adultes, enfants, bagages', route: 'Étapes souhaitées', hotels: 'Budget hôtels' };

function page(ctx, titre, corps, script = '', status = 200) {
  const nav = ctx.auteur ? `<nav><a href="/admin/devis">Demandes de devis</a><a href="/admin/avis">Avis</a><a href="/admin/compte">Compte</a><span>${esc(ctx.auteur)} · <a href="/admin/sortir">Se déconnecter</a></span></nav>` : '';
  return document('fr', titre, STYLE, `${nav}<main><h1>${esc(titre)}</h1>${corps}</main>`,
    `try{localStorage.setItem('interne','1')}catch(e){}document.addEventListener('submit',function(e){var q=e.submitter&&e.submitter.dataset.confirmer;if(q&&!confirm(q))e.preventDefault()});${script}`, status);
}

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

export async function admin(request, env, url) {
  if (request.method === 'POST' && !['same-origin', null].includes(request.headers.get('sec-fetch-site'))) return new Response('Refusé', { status: 403 });
  if (url.pathname === '/admin/inscription') return inscription(request, env, url, page);
  if (url.pathname === '/admin/connexion' && request.method === 'POST') return connexion(request, env, url, page);
  if (url.pathname === '/admin/sortir') return sortir(request, env);
  const ctx = await ouvrirSession(request, env, url);
  if (!ctx) return connexion(request, env, url, page);
  if (url.pathname.startsWith('/admin/photo/')) return photoAdmin(env, url);
  if (url.pathname === '/admin/avis') return avis(request, env, ctx);
  if (url.pathname === '/admin/compte') return compte(request, env, url, ctx, page);
  if (url.pathname === '/admin/devis') {
    if (request.method === 'POST') return modifierDevis(request, env, url, ctx);
    const id = parseInt(url.searchParams.get('id'), 10);
    return id ? fiche(env, url, id, ctx) : liste(env, ctx);
  }
  return vers('/admin/devis');
}

async function avis(request, env, ctx) {
  if (request.method === 'POST') {
    const f = await request.formData();
    const id = parseInt(f.get('id'), 10);
    const action = f.get('action');
    if (id && ['publie', 'refuse', 'en_attente'].includes(action)) await env.DB.prepare('UPDATE avis SET statut = ? WHERE id = ?').bind(action, id).run();
    if (id && action === 'supprimer') await env.DB.batch([env.DB.prepare('DELETE FROM avis_photos WHERE avis_id = ?').bind(id), env.DB.prepare('DELETE FROM avis WHERE id = ?').bind(id)]);
    if (id && action === 'photo') await env.DB.prepare('DELETE FROM avis_photos WHERE id = ?').bind(id).run();
    return vers('/admin/avis');
  }
  const { results } = await env.DB.prepare("SELECT * FROM avis ORDER BY CASE statut WHEN 'en_attente' THEN 0 WHEN 'publie' THEN 1 ELSE 2 END, cree DESC LIMIT 200").all();
  const { results: photos } = await env.DB.prepare('SELECT id, avis_id FROM avis_photos ORDER BY id').all();
  const galerie = (a) => photos.filter((p) => p.avis_id === a.id).map((p, i) => `<figure><a href="/admin/photo/${p.id}.jpg" target="_blank" rel="noopener"><img src="/admin/photo/${p.id}-mini.jpg" alt="Photo ${i + 1} de ${esc(a.prenom)}" loading="lazy"></a>${bouton(p.id, 'photo', '🗑 Retirer', 'Supprimer définitivement cette photo ?')}</figure>`).join('');
  const lignes = results.map((a) => `<article class="${esc(a.statut)}">
    <p><b>${esc(a.prenom)}</b>, ${esc(a.pays)} · ${esc(a.voyage || '')} ${esc(a.mois || '')} · ${a.note ? '★'.repeat(a.note) : ''} · <i>${esc(a.langue)}</i> · reçu le ${quand(a.cree)} · <b>${esc(a.statut.replace('_', ' '))}</b></p>
    <blockquote>${esc(a.texte)}</blockquote><div class="b">${galerie(a)}</div>
    <div class="b">${a.statut !== 'publie' ? bouton(a.id, 'publie', '✅ Publier') : bouton(a.id, 'en_attente', '↩︎ Retirer du site')}${a.statut !== 'refuse' ? bouton(a.id, 'refuse', '🚫 Refuser') : ''}${bouton(a.id, 'supprimer', '🗑 Supprimer', 'Supprimer définitivement cet avis ?')}</div>
  </article>`).join('') || '<p>Aucun avis pour l’instant.</p>';
  return page(ctx, 'Avis des voyageurs', `<p>Un avis n’apparaît sur le site qu’après « Publier ». Il s’affiche alors sur la page Avis dans les 5 minutes, avec ses photos. Retirez d’abord les photos à ne pas montrer, par exemple si un enfant est reconnaissable et que vous avez un doute sur l’accord des parents.</p>${lignes}`);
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
  if (action === 'message' && texte) {
    await env.DB.batch([suivi('message', 'site', texte), statut('repondu')]);
    return vers(`/admin/devis?id=${id}&enregistre=1&prevenir=1`);
  }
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
      (SELECT auteur FROM devis_suivi s WHERE s.devis_id = d.id AND s.type IN ('reponse', 'message') ORDER BY s.id DESC LIMIT 1) AS repondant,
      (SELECT type FROM devis_suivi s WHERE s.devis_id = d.id AND s.type IN ('reponse', 'message', 'recu') ORDER BY s.id DESC LIMIT 1) AS dernier
      FROM devis d ORDER BY CASE statut WHEN 'nouveau' THEN 0 WHEN 'repondu' THEN 1 ELSE 2 END, cree DESC LIMIT 200`),
    env.DB.prepare("SELECT type, sum(n) AS n FROM compteur WHERE jour > date('now', '-30 days') GROUP BY type"),
    env.DB.prepare("SELECT page, sum(CASE type WHEN 'vue' THEN n ELSE 0 END) AS vues, sum(CASE type WHEN 'whatsapp' THEN n ELSE 0 END) AS wa FROM compteur WHERE jour > date('now', '-30 days') GROUP BY page ORDER BY wa DESC, vues DESC LIMIT 15"),
    env.DB.prepare("SELECT source, sum(n) AS n FROM compteur WHERE type = 'vue' AND source <> 'interne' AND jour > date('now', '-30 days') GROUP BY source ORDER BY n DESC"),
  ])).map((x) => x.results);
  const lignes = demandes.map((a) => `<article class="${esc(a.statut)}">
    <p><b>${esc(a.prenom)}</b> · ${esc(LANGUES[a.langue] || a.langue)} · reçu le ${quand(a.cree)} · <b>${STATUTS[a.statut] || esc(a.statut)}${a.statut === 'repondu' && a.repondant ? ` par ${esc(a.repondant)}` : ''}</b></p>
    <p>${resume(a)}</p>${a.dernier === 'recu' && a.statut === 'nouveau' ? '<p>💬 <b>Nouveau message du voyageur</b></p>' : ''}${a.statut === 'nouveau' && a.pris ? `<p>👤 ${esc(a.pris)} s’en occupe</p>` : ''}
    <div class="b"><a class="lien" href="/admin/devis?id=${a.id}">${a.statut === 'nouveau' ? 'Lire et répondre' : 'Ouvrir'}</a></div>
  </article>`).join('') || '<p>Aucune demande pour l’instant.</p>';
  const t = Object.fromEntries(totaux.map((x) => [x.type, x.n]));
  const attente = demandes.filter((a) => a.statut === 'nouveau').length;
  return page(ctx, 'Demandes de devis', `<p><b>${attente}</b> à traiter</p>${lignes}<h2>30 derniers jours</h2><p><b>${t.vue || 0}</b> pages vues · <b>${t.whatsapp || 0}</b> clics WhatsApp · <b>${t.devis || 0}</b> demandes envoyées</p>
    <table><tr><th>D’où viennent les visites</th><th>Arrivées</th></tr>${sources.map((x) => `<tr><td>${esc(x.source)}</td><td>${x.n}</td></tr>`).join('')}</table>
    <table><tr><th>Page</th><th>Vues</th><th>WhatsApp</th></tr>${pages.map((x) => `<tr><td>${esc(x.page)}</td><td>${x.vues}</td><td>${x.wa}</td></tr>`).join('')}</table>`);
}

async function fiche(env, url, id, ctx) {
  const a = await env.DB.prepare('SELECT * FROM devis WHERE id = ?').bind(id).first();
  if (!a) return page(ctx, 'Demande introuvable', '<p>Elle a peut-être été supprimée. <a href="/admin/devis">Voir les demandes</a></p>', '', 404);
  const { results: suivi } = await env.DB.prepare('SELECT * FROM devis_suivi WHERE devis_id = ? ORDER BY id').bind(id).all();
  if (!a.jeton) {
    await env.DB.prepare('UPDATE devis SET jeton = ? WHERE id = ? AND jeton IS NULL').bind(jeton(), id).run();
    a.jeton = (await env.DB.prepare('SELECT jeton FROM devis WHERE id = ?').bind(id).first()).jeton;
  }
  const lien = `${url.origin}/message/${a.jeton}`;
  const { email, tel, indicatif } = coordonnees(a.contact);
  const calcul = joursEntre(a);
  const pris = suivi.findLast((s) => s.type === 'prise');
  const alertes = [
    a.jours && calcul && a.jours !== calcul && `Le voyageur indique ${a.jours} jours, mais ses dates en couvrent ${calcul}. À vérifier avec lui.`,
    a.personnes > PLACES && `${a.personnes} voyageurs : la voiture n’a que ${PLACES} places passagers.`,
    !indicatif && 'Le numéro n’a pas d’indicatif de pays : WhatsApp risque de ne pas le trouver.',
  ].filter(Boolean).map((x) => `<p class="alerte">⚠️ ${esc(x)}</p>`).join('');
  const titres = { reponse: 'a répondu', message: 'a répondu', recu: 'a écrit', note: 'a noté', prise: 's’occupe de cette demande' };
  const canaux = { whatsapp: ' sur WhatsApp', email: ' par e-mail', site: ' sur le site', autre: '' };
  const historique = suivi.map((s) => `<div class="carte ${s.type === 'recu' ? 'eux' : s.type === 'message' ? 'moi' : ''}"><p><b>${esc(s.auteur)}</b> ${titres[s.type] || ''}${canaux[s.canal] || ''} · <span class="petit">${quand(s.cree)}</span></p>${s.texte ? `<div class="texte">${esc(s.texte)}</div>` : ''}</div>`).join('');
  const m = MODELES[a.langue] || MODELES.en;
  const annonce = m.annonce.replace('{prenom}', a.prenom).replace('{lien}', lien);
  const prevenir = `<section class="carte moi"><h2>${url.searchParams.get('prevenir') ? 'Réponse enregistrée sur le site' : 'Conversation sur le site'}</h2>
    <p>${url.searchParams.get('prevenir') ? `Dernière étape : prévenez ${esc(a.prenom)}. Le site n’envoie pas d’alerte tout seul.` : `Page privée de ${esc(a.prenom)}, pour lire vos réponses et vous écrire.`}</p>
    <div class="b">${tel ? `<a class="lien" target="_blank" rel="noopener" href="https://wa.me/${tel}?text=${encodeURIComponent(annonce)}">💬 Envoyer le lien sur WhatsApp</a>` : ''}${email ? `<a class="lien" href="mailto:${encodeURIComponent(email).replace('%40', '@')}?subject=${encodeURIComponent(m.objet)}&amp;body=${encodeURIComponent(annonce)}">✉️ Envoyer le lien par e-mail</a>` : ''}</div>
    <p class="petit texte">${esc(lien)}</p></section>`;
  const options = Object.entries(LANGUES).map(([k, v]) => `<option value="${k}"${k === a.langue ? ' selected' : ''}>${v}</option>`).join('');
  const corps = `<article class="${esc(a.statut)}"><p><b>${STATUTS[a.statut] || esc(a.statut)}</b> · ${esc(LANGUES[a.langue] || a.langue)} · reçu le ${quand(a.cree)} (heure de Madagascar)</p>
    <p>${resume(a)}</p><p>Contact : <b class="texte">${esc(a.contact)}</b></p>${a.message ? `<blockquote>${esc(a.message)}</blockquote>` : ''}${alertes}${pris ? `<p>👤 ${esc(pris.auteur)} s’en occupe</p>` : ''}
    <div class="b">${a.statut === 'nouveau' && pris?.auteur !== ctx.auteur ? bouton(id, 'prise', '👤 Je m’en occupe') : ''}${a.statut !== 'nouveau' ? bouton(id, 'nouveau', '↩︎ Remettre à traiter') : ''}${a.statut !== 'classe' ? bouton(id, 'classe', '📁 Classer') : ''}${bouton(id, 'supprimer', '🗑 Supprimer', 'Supprimer définitivement cette demande et son historique ?')}</div></article>
  ${url.searchParams.get('prevenir') ? prevenir : ''}
  ${historique ? `<h2>Échanges</h2>${historique}` : ''}
  <section class="carte"><h2>Répondre</h2>
    <div id="reglages"><div class="g"><label>Langue<select id="langue">${options}</select></label><label>Jours<input id="jours" type="number" min="1" max="120" value="${a.jours || calcul || ''}"></label><label>€ par jour<input id="tarif" type="number" min="1" value="${TARIF}"></label><label>Carburant estimé (€)<input id="carburant" type="number" min="0" placeholder="facultatif"></label></div>
    <label class="c"><input type="checkbox" id="dispo"> Disponibilité vérifiée : la confirmer dans le message</label>
    <label>Visites et activités (facultatif, une par ligne, dans la langue du voyageur)<textarea id="visites" rows="3"></textarea></label>
    <fieldset><legend>Questions à poser</legend>${Object.entries(QUESTIONS).map(([k, v]) => `<label class="c"><input type="checkbox" data-q="${k}"${k === 'vols' || (k === 'jours' && a.jours && calcul && a.jours !== calcul) || (k === 'route' && !a.itineraire) ? ' checked' : ''}> ${v}</label>`).join('')}</fieldset></div>
    <form method="post" id="envoi"><input type="hidden" name="id" value="${id}"><input type="hidden" name="canal" id="canal" value="autre">
      <label>Message (modifiable)<textarea name="texte" id="texte" rows="16" maxlength="6000" required></textarea></label>
      <p id="modifie" class="petit" hidden>Vous avez modifié le texte : les réglages ne le changent plus. <button type="button" id="refaire">Refaire le message</button></p>
      <div class="b"><button class="fort" id="site" name="action" value="message">📨 Répondre sur le site</button></div>
      <p class="petit">Le voyageur lit la réponse sur sa page privée et peut vous répondre. Vous lui envoyez ensuite le lien.</p>
      <details><summary>Ou répondre par WhatsApp ou e-mail</summary><div class="b">${tel ? '<a class="lien" id="wa" target="_blank" rel="noopener">💬 Ouvrir dans WhatsApp</a>' : ''}${email ? '<a class="lien" id="mail">✉️ Ouvrir dans l’e-mail</a>' : ''}<button type="button" id="copier">📋 Copier</button></div>
      <p class="petit">Rien ne part tout seul : vous envoyez le message depuis WhatsApp ou votre messagerie, puis vous l’enregistrez ici.</p>
      <div class="b"><button id="fait" name="action" value="reponse">✅ Message envoyé : enregistrer</button></div></details></form></section>
  ${url.searchParams.get('prevenir') ? '' : prevenir}
  <section class="carte"><h2>Note interne</h2><form method="post"><input type="hidden" name="id" value="${id}"><label>Visible seulement par vous deux<textarea name="texte" rows="2" maxlength="6000" required></textarea></label><button name="action" value="note">Ajouter la note</button></form></section>
`;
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
