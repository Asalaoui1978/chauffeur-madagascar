// Conversation privée d'un voyageur : /message/<jeton>. Le lien secret suffit, sans compte.
import { clean, document, esc, vers, STYLE } from './outils.js';
import { MODELES } from './modeles.js';

const MAX_PAR_JOUR = 20;

export async function message(request, env, url) {
  const secret = url.pathname.slice('/message/'.length).replace(/\/$/, '');
  const a = /^[0-9a-f]{48}$/.test(secret) ? await env.DB.prepare('SELECT id, prenom, cree, message, itineraire, langue FROM devis WHERE jeton = ?').bind(secret).first() : null;
  if (!a) {
    const x = MODELES[(request.headers.get('accept-language') || '').slice(0, 2)] || MODELES.en;
    return document('en', x.absent, STYLE, `<main><h1>${x.absent}</h1><p>${x.absentP}</p><p><a href="/">chauffeurmadagascar.com</a></p></main>`, '', 404);
  }
  const m = MODELES[a.langue] || MODELES.en;
  let texte = '';
  let erreur = '';
  if (request.method === 'POST') {
    if (!['same-origin', null].includes(request.headers.get('sec-fetch-site'))) return new Response(null, { status: 403 });
    texte = clean((await request.formData()).get('texte'), 3000);
    const { n } = await env.DB.prepare("SELECT count(*) AS n FROM devis_suivi WHERE devis_id = ? AND type = 'recu' AND cree > datetime('now', '-1 day')").bind(a.id).first();
    if (n >= MAX_PAR_JOUR) erreur = m.limite;
    else {
      // La demande redevient « à traiter » : elle remonte dans la liste et dans l'alerte
      if (texte) await env.DB.batch([
        env.DB.prepare("INSERT INTO devis_suivi (devis_id, auteur, type, canal, texte) VALUES (?, ?, 'recu', 'site', ?)").bind(a.id, a.prenom, texte),
        env.DB.prepare("UPDATE devis SET statut = 'nouveau' WHERE id = ?").bind(a.id),
      ]);
      return vers(`/message/${secret}${texte ? '?ok=1#ok' : ''}`);
    }
  }
  // Seuls les échanges faits sur le site sont montrés : jamais les notes internes
  const { results } = await env.DB.prepare("SELECT auteur, type, cree, texte FROM devis_suivi WHERE devis_id = ? AND type IN ('message', 'recu') ORDER BY id").bind(a.id).all();
  const quand = (utc) => new Intl.DateTimeFormat(a.langue, { dateStyle: 'medium', timeZone: 'UTC' }).format(new Date(`${utc.replace(' ', 'T')}Z`));
  const bulle = (qui, date, t, classe) => `<div class="carte ${classe}"><p><b>${esc(qui)}</b> · <span class="petit">${quand(date)}</span></p><div class="texte">${esc(t)}</div></div>`;
  const corps = `<main><p><a href="/">chauffeurmadagascar.com</a></p><h1>${esc(m.titre)}</h1><p class="petit">${esc(m.prive)}</p>
    ${bulle(m.demande, a.cree, [a.itineraire, a.message].filter(Boolean).join('\n\n'), 'eux')}
    ${results.map((s) => bulle(s.type === 'recu' ? m.vous : s.auteur, s.cree, s.texte, s.type === 'recu' ? 'eux' : 'moi')).join('')}
    ${url.searchParams.get('ok') ? `<p class="alerte" id="ok" role="status"><b>${esc(m.recu)}</b> ${esc(m.recuP)}</p>` : ''}${erreur ? `<p class="alerte" role="alert">${esc(erreur)}</p>` : ''}
    <form method="post" action="/message/${secret}" class="carte"><label>${esc(m.champ)}<textarea name="texte" rows="6" maxlength="3000" required>${esc(texte)}</textarea></label><button class="fort">${esc(m.envoyer)}</button></form></main>`;
  return document(a.langue, m.titre, STYLE, corps, '', erreur ? 429 : 200);
}
