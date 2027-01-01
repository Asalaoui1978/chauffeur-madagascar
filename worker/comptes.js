// Connexion à l'administration : identifiant et mot de passe, sessions, invitations.
// Le navigateur transforme le mot de passe (PBKDF2, 600 000 tours) : le serveur ne reçoit jamais le mot de passe
// et n'enregistre qu'une empreinte salée du résultat.
import { esc, jeton, sameKey, sha, vers } from './outils.js';

const JOURS = 30;
const WHATSAPP_PATRICK = '261347090909';
const ID_VALIDE = /^[a-z0-9._-]{3,30}$/;
const PREUVE = /^[0-9a-f]{64}$/;
const biscuit = (nom, valeur, duree) => `${nom}=${valeur}; Path=/admin; Max-Age=${duree}; HttpOnly; Secure; SameSite=Lax`;
const lire = (request, nom) => (request.headers.get('cookie') || '').match(new RegExp(`(?:^|;\\s*)${nom}=([^;]*)`))?.[1] || '';

// Calcule la preuve dans le navigateur, juste avant l'envoi. data-mdp / data-preuve relient les champs entre eux.
const DERIVER = String.raw`document.querySelectorAll('form[data-secret]').forEach(function(f){var pret=false;f.addEventListener('submit',async function(e){
  if(pret)return;e.preventDefault();var b=f.querySelector('button'),err=f.querySelector('[role=alert]'),id=f.elements.identifiant.value.trim().toLowerCase();
  var c=f.querySelector('[data-confirme]');if(c&&c.value!==f.querySelector('[data-mdp=preuve]').value){err.textContent='Les deux mots de passe sont différents.';err.hidden=false;c.focus();return}
  b.disabled=true;b.textContent='Un instant…';
  for(const m of f.querySelectorAll('[data-mdp]')){var k=await crypto.subtle.importKey('raw',new TextEncoder().encode(m.value.normalize('NFC')),'PBKDF2',false,['deriveBits']);
    var r=await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',iterations:600000,salt:new TextEncoder().encode('chauffeurmadagascar.com:'+id)},k,256);
    f.elements[m.dataset.mdp].value=Array.from(new Uint8Array(r)).map(function(x){return x.toString(16).padStart(2,'0')}).join('')}
  pret=true;f.submit()})});`;
const alerte = (texte) => `<p class="alerte" role="alert"${texte ? '' : ' hidden'}>${esc(texte)}</p>`;
const champNouveau = `<label>Mot de passe (10 caractères minimum)<input type="password" data-mdp="preuve" minlength="10" maxlength="200" autocomplete="new-password" required></label><label>Le même, encore une fois<input type="password" data-confirme minlength="10" autocomplete="new-password" required></label><input type="hidden" name="preuve">`;

async function nouvelleSession(env, nom) {
  const secret = jeton();
  await env.DB.batch([
    env.DB.prepare("DELETE FROM sessions WHERE expire < datetime('now')"),
    env.DB.prepare(`INSERT INTO sessions (empreinte, nom, expire) VALUES (?, ?, datetime('now', '+${JOURS} days'))`).bind(await sha(secret), nom),
  ]);
  return biscuit('session', secret, JOURS * 86400);
}

export async function ouvrirSession(request, env, url) {
  const session = lire(request, 'session');
  if (session) {
    const c = await env.DB.prepare("SELECT c.nom, c.identifiant, c.chef FROM sessions s JOIN comptes c ON c.nom = s.nom WHERE s.empreinte = ? AND s.expire > datetime('now')").bind(await sha(session)).first();
    if (c) return { auteur: c.nom, identifiant: c.identifiant, chef: !!c.chef };
  }
  return null;
}

// Ancien lien ?cle=... d'Alexandre : il mène une dernière fois à la création de son compte
async function ancienLien(request, env, url) {
  const cle = url.searchParams.get('cle') || lire(request, 'acces');
  const ref = cle && (await env.DB.prepare("SELECT valeur FROM config WHERE cle = 'admin_hash'").first());
  if (!ref || !sameKey(await sha(cle), ref.valeur)) return null;
  const code = jeton();
  await env.DB.prepare("INSERT INTO invitations (empreinte, nom, chef, expire) VALUES (?, 'Alexandre', 1, datetime('now', '+1 day'))").bind(await sha(code)).run();
  return vers(`/admin/inscription?code=${code}`);
}

export async function connexion(request, env, url, page) {
  if (request.method === 'GET') {
    const ancien = await ancienLien(request, env, url);
    if (ancien) return ancien;
  }
  let suite = url.pathname + url.search;
  let identifiant = '';
  let erreur = '';
  let status = 401;
  if (request.method === 'POST' && url.pathname === '/admin/connexion') {
    const f = await request.formData();
    suite = String(f.get('suite') || '');
    identifiant = String(f.get('identifiant') || '').trim().toLowerCase().slice(0, 60);
    const preuve = String(f.get('preuve') || '');
    const ip = `ip:${(await sha((request.headers.get('cf-connecting-ip') || '') + (env.SEL || 'tripack'))).slice(0, 16)}`;
    const { n, m } = await env.DB.prepare("SELECT coalesce(sum(qui = ?1), 0) AS n, coalesce(sum(qui = ?2), 0) AS m FROM essais WHERE qui IN (?1, ?2) AND cree > datetime('now', '-15 minutes')").bind(ip, `id:${identifiant}`).first();
    if (n >= 10 || m >= 30) { erreur = 'Trop d’essais. Attendez 15 minutes.'; status = 429; } else {
      const c = await env.DB.prepare('SELECT nom, sel, empreinte FROM comptes WHERE identifiant = ?').bind(identifiant).first();
      const calcul = await sha(`${c?.sel || 'aucun'}:${preuve}`);
      if (c && PREUVE.test(preuve) && sameKey(calcul, c.empreinte)) return vers(/^\/admin(\/(devis|avis|compte|clients?|voyages?|comptabilite|document))?(\?|$)/.test(suite) ? suite : '/admin', await nouvelleSession(env, c.nom));
      await env.DB.batch([
        env.DB.prepare("DELETE FROM essais WHERE cree < datetime('now', '-1 day')"),
        env.DB.prepare('INSERT INTO essais (qui) VALUES (?), (?)').bind(ip, `id:${identifiant}`),
      ]);
      erreur = 'Identifiant ou mot de passe incorrect.';
    }
  }
  return page({}, 'Connexion', `<form method="post" action="/admin/connexion" class="carte" data-secret>${alerte(erreur)}<input type="hidden" name="suite" value="${esc(suite)}">
    <label>Identifiant<input name="identifiant" value="${esc(identifiant)}" autocomplete="username" autocapitalize="none" spellcheck="false" required></label>
    <label>Mot de passe<input type="password" data-mdp="preuve" autocomplete="current-password" required></label><input type="hidden" name="preuve"><button class="fort">Se connecter</button></form>
    <p class="petit">Mot de passe oublié ? Patrick demande un nouveau lien à Alexandre.</p>`, DERIVER, status);
}

export async function inscription(request, env, url, page) {
  const f = request.method === 'POST' ? await request.formData() : null;
  const code = String((f ? f.get('code') : url.searchParams.get('code')) || '');
  const empreinte = await sha(code);
  const inv = code && (await env.DB.prepare("SELECT nom, chef FROM invitations WHERE empreinte = ? AND expire > datetime('now')").bind(empreinte).first());
  if (!inv) return page({}, 'Lien expiré', '<p>Ce lien a déjà servi ou n’est plus valable. <a href="/admin/devis">Se connecter</a></p>', '', 403);
  let erreur = '';
  let identifiant = '';
  if (f) {
    identifiant = String(f.get('identifiant') || '').trim().toLowerCase();
    const preuve = String(f.get('preuve') || '');
    const pris = await env.DB.prepare('SELECT 1 AS oui FROM comptes WHERE identifiant = ? AND nom <> ?').bind(identifiant, inv.nom).first();
    if (!ID_VALIDE.test(identifiant)) erreur = 'Identifiant : 3 à 30 lettres sans accent, chiffres, points ou tirets.';
    else if (pris) erreur = 'Cet identifiant est déjà utilisé.';
    else if (!PREUVE.test(preuve)) erreur = 'Le mot de passe n’a pas pu être lu. Réessayez.';
    else {
      const sel = jeton();
      await env.DB.batch([
        env.DB.prepare('INSERT INTO comptes (nom, identifiant, chef, sel, empreinte) VALUES (?, ?, ?, ?, ?) ON CONFLICT (nom) DO UPDATE SET identifiant = excluded.identifiant, sel = excluded.sel, empreinte = excluded.empreinte')
          .bind(inv.nom, identifiant, inv.chef, sel, await sha(`${sel}:${preuve}`)),
        env.DB.prepare('DELETE FROM invitations WHERE nom = ?').bind(inv.nom),
        env.DB.prepare('DELETE FROM sessions WHERE nom = ?').bind(inv.nom),
        ...(inv.chef ? [env.DB.prepare("DELETE FROM config WHERE cle IN ('admin_hash', 'admin_hash_patrick')")] : []),
      ]);
      return vers('/admin', await nouvelleSession(env, inv.nom));
    }
  }
  return page({}, `Bienvenue ${inv.nom}`, `<p>Choisissez votre identifiant et votre mot de passe.</p><form method="post" action="/admin/inscription" class="carte" data-secret>${alerte(erreur)}<input type="hidden" name="code" value="${esc(code)}">
    <label>Identifiant<input name="identifiant" value="${esc(identifiant || inv.nom.toLowerCase())}" pattern="[A-Za-z0-9._\\-]{3,30}" title="3 à 30 lettres sans accent, chiffres, points ou tirets" autocomplete="username" autocapitalize="none" spellcheck="false" required></label>${champNouveau}<button class="fort">Créer mon accès</button></form>`, DERIVER, erreur ? 400 : 200);
}

export async function compte(request, env, url, ctx, page) {
  let info = '';
  if (request.method === 'POST') {
    const f = await request.formData();
    const action = f.get('action') || 'mdp';
    if (action === 'mdp') {
      const c = await env.DB.prepare('SELECT sel, empreinte FROM comptes WHERE nom = ?').bind(ctx.auteur).first();
      const preuve = String(f.get('preuve') || '');
      if (!PREUVE.test(preuve) || !sameKey(await sha(`${c.sel}:${f.get('ancien')}`), c.empreinte)) info = 'Ancien mot de passe incorrect.';
      else {
        const sel = jeton();
        await env.DB.batch([env.DB.prepare('UPDATE comptes SET sel = ?, empreinte = ? WHERE nom = ?').bind(sel, await sha(`${sel}:${preuve}`), ctx.auteur), env.DB.prepare('DELETE FROM sessions WHERE nom = ?').bind(ctx.auteur)]);
        return vers('/admin/compte?ok=1', await nouvelleSession(env, ctx.auteur));
      }
    }
    if (action === 'retirer' && ctx.chef) {
      await env.DB.batch(['sessions', 'invitations', 'comptes'].map((t) => env.DB.prepare(`DELETE FROM ${t} WHERE nom = 'Patrick'`)));
      return vers('/admin/compte');
    }
    if (action === 'inviter' && ctx.chef) {
      const code = jeton();
      await env.DB.batch([env.DB.prepare("DELETE FROM invitations WHERE nom = 'Patrick'"), env.DB.prepare("INSERT INTO invitations (empreinte, nom, chef, expire) VALUES (?, 'Patrick', 0, datetime('now', '+7 days'))").bind(await sha(code))]);
      const lien = `${url.origin}/admin/inscription?code=${code}`;
      return page(ctx, 'Lien pour Patrick', `<div class="carte"><p>Avec ce lien, Patrick choisit son identifiant et son mot de passe. Il marche une seule fois, pendant 7 jours.</p><p class="texte"><b>${esc(lien)}</b></p><div class="b"><a class="lien" target="_blank" rel="noopener" href="https://wa.me/${WHATSAPP_PATRICK}?text=${encodeURIComponent(`Bonjour Patrick, crée ton accès pour répondre aux demandes de devis : ${lien}`)}">💬 L’envoyer à Patrick sur WhatsApp</a></div></div>`);
    }
  }
  if (url.searchParams.get('ok')) info = 'Mot de passe changé.';
  const patrick = ctx.chef && (await env.DB.prepare("SELECT identifiant FROM comptes WHERE nom = 'Patrick'").first());
  const equipe = ctx.chef ? `<section class="carte"><h2>Accès de Patrick</h2><p>${patrick ? `Patrick a un compte (identifiant : <b>${esc(patrick.identifiant)}</b>).` : 'Patrick n’a pas encore de compte.'}</p>
    <form method="post" class="b"><button class="fort" name="action" value="inviter">${patrick ? 'Mot de passe oublié : nouveau lien' : 'Inviter Patrick'}</button>${patrick ? '<button name="action" value="retirer" data-confirmer="Retirer l’accès de Patrick ?">Retirer son accès</button>' : ''}</form></section>` : '';
  const mdp = `<section class="carte"><h2>Changer mon mot de passe</h2><form method="post" data-secret>${alerte(info)}<input type="hidden" name="identifiant" value="${esc(ctx.identifiant)}">
    <label>Mot de passe actuel<input type="password" data-mdp="ancien" autocomplete="current-password" required></label><input type="hidden" name="ancien">${champNouveau}<button class="fort">Changer</button></form></section>`;
  return page(ctx, 'Compte', equipe + mdp, DERIVER);
}

export async function sortir(request, env) {
  const s = lire(request, 'session');
  if (s) await env.DB.prepare('DELETE FROM sessions WHERE empreinte = ?').bind(await sha(s)).run();
  const r = vers('/admin/devis', biscuit('session', '', 0));
  r.headers.append('set-cookie', biscuit('acces', '', 0));
  return r;
}
