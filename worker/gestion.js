// Gestion de l'activité, réservée à Patrick et Alexandre (session ouverte dans admin.js) :
// - /admin : ce qu'il y a à faire aujourd'hui et les chiffres du mois
// - /admin/clients, /admin/client?id=… : fichier clients
// - /admin/voyages, /admin/voyage?id=… : devis, relances, planning, paiements
// - /admin/comptabilite : livre de caisse, bilan, export ; /admin/document : devis et reçus à imprimer
// Rien n'est envoyé automatiquement : les messages sont préparés, puis envoyés par WhatsApp ou e-mail.
import { clean, esc, vers, document } from './outils.js';
import { MODELES } from './modeles.js';
import { TEXTES, remplir } from './textes-gestion.js';
import { page, bouton, jour, joursEntre, aujourdhui, decaler, lireDate, entier, nombre, centimes, euros, champEuros, coordonnees, versMail, TARIF, PLACES, LANGUES } from './vues.js';

const ETAPES = { devis: 'devis envoyé', confirme: 'confirmé', termine: 'terminé', annule: 'perdu ou annulé' };
const DELAIS = [3, 7]; // jours avant la 1re relance, puis avant la 2e
const TAUX = 5000; // ariary pour 1 €, avant la première saisie
// Seuls « acompte » et « solde » comptent dans ce que le client a payé pour son voyage
const RECETTES = { acompte: 'Acompte', solde: 'Solde ou paiement du voyage', rembourse: 'Frais remboursés par le client', pourboire: 'Pourboire', autre_recette: 'Autre recette' };
const DEPENSES = { carburant: 'Carburant', peages: 'Péages et bacs', entretien: 'Entretien et réparations', pneus: 'Pneus et pièces', papiers: 'Assurance, visite technique, papiers', frais: 'Repas et hébergement de Patrick', commission: 'Commission', telephone: 'Téléphone et internet', autre_depense: 'Autre dépense' };
const CATEGORIES = { ...RECETTES, ...DEPENSES };
const MOYENS = ['Espèces', 'Virement', 'Mobile Money', 'PayPal', 'Wise', 'Carte', 'Autre'];
const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];

const PAYE = "(SELECT coalesce(sum(e.montant), 0) FROM ecritures e WHERE e.voyage_id = v.id AND e.categorie IN ('acompte', 'solde'))";
const VOYAGES = `SELECT v.*, c.nom, c.langue, c.email, c.tel, d.statut AS demande, d.jeton, ${PAYE} AS paye FROM voyages v JOIN clients c ON c.id = v.client_id LEFT JOIN devis d ON d.id = v.devis_id`;
const A_RELANCER = "v.etape = 'devis' AND v.relance_le <= ?1 AND coalesce(d.statut, '') <> 'nouveau'"; // si le voyageur a écrit, on lui répond d'abord

// « Claire Martin » → « Claire » ; « M. Martin » reste entier
const prenom = (nom) => { const [p] = nom.split(' '); return p.length > 2 && !p.endsWith('.') ? p : nom; };
const total = (v) => (v.jours || 0) * v.tarif + v.autres;
const badge = (e) => `<span class="badge ${e}">${ETAPES[e] || esc(e)}</span>`;
const periode = (v, style = 'medium') => (v.debut ? `${jour(v.debut, 'fr', style)}${v.fin ? ` – ${jour(v.fin, 'fr', style)}` : ''}` : 'dates à fixer');
const choix = (liste, actuel) => Object.entries(liste).map(([k, t]) => `<option value="${esc(k)}"${k === actuel ? ' selected' : ''}>${esc(t)}</option>`).join('');
const introuvable = (ctx) => page(ctx, 'Introuvable', '<p>Cette fiche a peut-être été supprimée. <a href="/admin">Retour à l’accueil</a></p>', '', 404);
const numero = (url, nom = 'id') => entier(url.searchParams.get(nom), 1, 1e9);
const fait = (url, texte = 'Enregistré.') => (url.searchParams.get('ok') ? `<p class="alerte" role="status">✅ ${texte}</p>` : '');
const reglage = async (env, cle) => (await env.DB.prepare('SELECT valeur FROM config WHERE cle = ?').bind(cle).first())?.valeur;
const regler = (env, cle, valeur) => env.DB.prepare('INSERT INTO config (cle, valeur) VALUES (?, ?) ON CONFLICT (cle) DO UPDATE SET valeur = excluded.valeur').bind(cle, valeur);

// Confidentialité : un simple demandeur est oublié au bout de 12 mois, comme annoncé sur le formulaire
export const oublier = (env) => [
  env.DB.prepare("DELETE FROM voyages WHERE etape IN ('devis', 'annule') AND cree < datetime('now', '-12 months') AND client_id IN (SELECT id FROM clients WHERE source = 'site') AND id NOT IN (SELECT voyage_id FROM ecritures WHERE voyage_id IS NOT NULL)"),
  env.DB.prepare("DELETE FROM clients WHERE source = 'site' AND cree < datetime('now', '-12 months') AND id NOT IN (SELECT client_id FROM voyages) AND id NOT IN (SELECT client_id FROM ecritures WHERE client_id IS NOT NULL)"),
];

// Ce qui occupe déjà Patrick entre deux dates : voyages confirmés et jours bloqués
export async function conflits(env, debut, fin, sauf) {
  if (!debut || !fin) return [];
  const [v, i] = await env.DB.batch([
    env.DB.prepare("SELECT v.debut, v.fin, c.nom FROM voyages v JOIN clients c ON c.id = v.client_id WHERE v.etape = 'confirme' AND v.debut <= ?1 AND v.fin >= ?2 AND v.id <> ?3 ORDER BY v.debut").bind(fin, debut, sauf || 0),
    env.DB.prepare('SELECT debut, fin, motif FROM indispos WHERE debut <= ?1 AND fin >= ?2 ORDER BY debut').bind(fin, debut),
  ]);
  return [...v.results.map((x) => `voyage de ${x.nom}, ${periode(x)}`), ...i.results.map((x) => `${x.motif || 'indisponible'}, ${periode(x)}`)];
}

async function trouverClient(env, { email, tel }) {
  if (!email && !tel) return null;
  return env.DB.prepare("SELECT id FROM clients WHERE (email = ?1 AND ?1 <> '') OR (tel = ?2 AND ?2 <> '') ORDER BY id LIMIT 1").bind(email || '', tel || '').first();
}

// Une demande à laquelle on vient de répondre entre dans le suivi : client, devis chiffré et date de relance
export async function suivreDevis(env, a, champs) {
  const lire = (k) => (typeof champs.get === 'function' ? champs.get(k) : undefined);
  const jours = entier(lire('jours'), 1, 120) || a.jours || joursEntre(a);
  const tarif = centimes(lire('tarif')) || TARIF * 100;
  const carburant = entier(lire('carburant'), 1, 100000);
  const relance = decaler(aujourdhui(), DELAIS[0]);
  const deja = await env.DB.prepare('SELECT id FROM voyages WHERE devis_id = ?').bind(a.id).first();
  if (deja) {
    await env.DB.prepare("UPDATE voyages SET jours = ?, tarif = ?, relance_le = ?, relances = 0 WHERE id = ? AND etape = 'devis'").bind(jours, tarif, relance, deja.id).run();
    return deja.id;
  }
  const { email, tel } = coordonnees(a.contact);
  const contact = { email: email.toLowerCase(), tel };
  const client = (await trouverClient(env, contact))
    || (await env.DB.prepare("INSERT INTO clients (source, nom, email, tel, langue) VALUES ('site', ?, ?, ?, ?) RETURNING id").bind(a.prenom, contact.email || null, tel || null, a.langue).first());
  const v = await env.DB.prepare('INSERT INTO voyages (client_id, devis_id, titre, debut, fin, jours, personnes, tarif, relance_le, notes) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?) RETURNING id')
    .bind(client.id, a.id, a.itineraire, a.debut, a.fin, jours, a.personnes, tarif, a.statut === 'classe' ? null : relance, carburant ? `Carburant estimé annoncé : ${carburant} €` : null).first();
  return v.id;
}

export async function gestion(request, env, url, ctx) {
  const post = request.method === 'POST' ? await request.formData() : null;
  if (ctx.chemin === '/admin') return accueil(env, ctx);
  if (ctx.chemin === '/admin/clients') return post ? creerClient(env, post) : clients(env, url, ctx);
  if (ctx.chemin === '/admin/client') return post ? modifierClient(env, post) : ficheClient(env, url, ctx);
  if (ctx.chemin === '/admin/voyages') return post ? planningPost(env, post) : voyages(env, url, ctx);
  if (ctx.chemin === '/admin/voyage') return post ? modifierVoyage(env, post, ctx) : ficheVoyage(env, url, ctx);
  if (ctx.chemin === '/admin/comptabilite') return post ? caissePost(env, post, ctx) : caisse(env, url, ctx);
  if (ctx.chemin === '/admin/comptabilite.csv') return exportCaisse(env, url);
  if (ctx.chemin === '/admin/clients.csv') return exportClients(env);
  if (ctx.chemin === '/admin/document') return documentClient(env, url, ctx);
  return vers('/admin');
}

/* ---------- Accueil ---------- */

const lienVoyage = (v, droite, detail = '') => `<div class="ligne"><div><a href="/admin/voyage?id=${v.id}"><b>${esc(v.nom)}</b></a> · ${esc(v.titre || 'circuit à définir')}<br><span class="petit">${esc(periode(v))}${detail ? ` · ${detail}` : ''}</span></div><div>${droite}</div></div>`;

async function accueil(env, ctx) {
  const j = aujourdhui();
  const mois = j.slice(0, 7);
  // Un voyage confirmé dont la date est passée devient « terminé »
  await env.DB.prepare("UPDATE voyages SET etape = 'termine' WHERE etape = 'confirme' AND fin < ?").bind(j).run();
  const [demandes, avis, relances, departs, encaisser, remercier, argent, annee, encours] = (await env.DB.batch([
    env.DB.prepare("SELECT id, prenom, cree, itineraire FROM devis WHERE statut = 'nouveau' ORDER BY cree LIMIT 50"),
    env.DB.prepare("SELECT count(*) AS n FROM avis WHERE statut = 'en_attente'"),
    env.DB.prepare(`${VOYAGES} WHERE ${A_RELANCER} ORDER BY v.relance_le LIMIT 50`).bind(j),
    env.DB.prepare(`${VOYAGES} WHERE v.etape = 'confirme' AND v.fin >= ?1 ORDER BY v.debut LIMIT 10`).bind(j),
    env.DB.prepare(`SELECT * FROM (${VOYAGES} WHERE v.etape IN ('confirme', 'termine')) WHERE paye < coalesce(jours, 0) * tarif + autres ORDER BY debut LIMIT 50`),
    env.DB.prepare(`${VOYAGES} WHERE v.etape = 'termine' AND v.avis_demande IS NULL AND v.fin BETWEEN ?1 AND ?2 ORDER BY v.fin LIMIT 20`).bind(decaler(j, -60), decaler(j, -2)),
    env.DB.prepare('SELECT sens, sum(montant) AS n FROM ecritures WHERE jour LIKE ? GROUP BY sens').bind(`${mois}-%`),
    env.DB.prepare('SELECT sens, sum(montant) AS n FROM ecritures WHERE jour LIKE ? GROUP BY sens').bind(`${j.slice(0, 4)}-%`),
    env.DB.prepare("SELECT count(*) AS n, coalesce(sum(coalesce(jours, 0) * tarif + autres), 0) AS somme FROM voyages WHERE etape = 'devis'"),
  ])).map((x) => x.results);
  const somme = (r, s) => r.find((x) => x.sens === s)?.n || 0;
  const reste = encaisser.reduce((n, v) => n + total(v) - v.paye, 0);
  const bloc = (titre, contenu) => (contenu ? `<section class="carte"><h2>${titre}</h2>${contenu}</section>` : '');
  const aFaire = [
    bloc('📩 Demandes à traiter', demandes.map((a) => `<div class="ligne"><div><a href="/admin/devis?id=${a.id}"><b>${esc(a.prenom)}</b></a> · ${esc(a.itineraire || 'circuit à définir')}</div><div><a class="lien" href="/admin/devis?id=${a.id}">Répondre</a></div></div>`).join('')),
    bloc('🔔 Devis à relancer', relances.map((v) => lienVoyage(v, `<a class="lien" href="/admin/voyage?id=${v.id}#message">Relancer</a>`, `${v.relances ? '2e relance' : '1re relance'}, prévue le ${jour(v.relance_le, 'fr', 'short')}`)).join('')),
    avis[0].n ? bloc('⭐ Avis à relire', `<div class="ligne"><div>${avis[0].n} avis en attente</div><div><a class="lien" href="/admin/avis">Relire</a></div></div>`) : '',
    bloc('💶 À encaisser', encaisser.map((v) => lienVoyage(v, `<b>${euros(total(v) - v.paye)}</b>`, badge(v.etape))).join('')),
    bloc('🙏 Avis à demander', remercier.map((v) => lienVoyage(v, `<a class="lien" href="/admin/voyage?id=${v.id}#message">Demander</a>`, 'voyage terminé')).join('')),
  ].join('');
  return page(ctx, `Bonjour ${ctx.auteur}`, `<div class="tuiles">
      <a class="tuile" href="/admin/comptabilite?annee=${j.slice(0, 4)}&amp;mois=${Number(j.slice(5, 7))}"><span class="petit">Reçu en ${MOIS[Number(j.slice(5, 7)) - 1]}</span><b class="plus">${euros(somme(argent, 'recette'))}</b></a>
      <a class="tuile" href="/admin/comptabilite"><span class="petit">Bénéfice ${j.slice(0, 4)}</span><b>${euros(somme(annee, 'recette') - somme(annee, 'depense'))}</b></a>
      <div class="tuile"><span class="petit">Reste à encaisser</span><b>${euros(reste)}</b></div>
      <a class="tuile" href="/admin/voyages?etape=devis"><span class="petit">Devis en attente</span><b>${encours[0].n}</b><span class="petit">${euros(encours[0].somme)}</span></a></div>
    <div class="b"><a class="lien" href="/admin/clients#nouveau">➕ Client</a><a class="lien" href="/admin/comptabilite#ajouter">➕ Recette ou dépense</a></div>
    ${aFaire || '<p class="carte">🎉 Rien à faire pour l’instant : aucune demande, relance ou facture en attente.</p>'}
    ${bloc('🚙 Prochains voyages', departs.map((v) => lienVoyage(v, v.debut <= j ? '<span class="badge confirme">en cours</span>' : `dans ${joursEntre({ debut: j, fin: v.debut }) - 1} j`, v.personnes ? `${v.personnes} pers.` : '')).join(''))}`);
}

/* ---------- Clients ---------- */

const champsClient = (c = {}) => `<div class="g"><label>Nom<input name="nom" maxlength="80" value="${esc(c.nom)}" required></label><label>Langue<select name="langue">${choix(LANGUES, c.langue || 'fr')}</select></label></div>
  <div class="g"><label>WhatsApp ou téléphone, avec l’indicatif<input name="tel" inputmode="tel" maxlength="30" placeholder="+33 6 12 34 56 78" value="${c.tel ? `+${esc(c.tel)}` : ''}"></label><label>E-mail<input name="email" type="email" maxlength="120" value="${esc(c.email)}"></label><label>Pays<input name="pays" maxlength="60" value="${esc(c.pays)}"></label></div>
  <label>Notes (visibles par vous deux seulement)<textarea name="notes" rows="2" maxlength="3000">${esc(c.notes)}</textarea></label>`;
function lireClient(f) {
  const { tel } = coordonnees(clean(f.get('tel'), 30));
  const email = clean(f.get('email'), 120).toLowerCase();
  return { nom: clean(f.get('nom'), 80), tel: tel || null, email: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) ? email : null, pays: clean(f.get('pays'), 60) || null, langue: Object.hasOwn(LANGUES, f.get('langue')) ? f.get('langue') : 'fr', notes: clean(f.get('notes'), 3000) || null };
}
const joindre = (c) => `${c.tel ? `<a class="lien" target="_blank" rel="noopener" href="https://wa.me/${esc(c.tel)}">💬 WhatsApp</a>` : ''}${c.email ? `<a class="lien" href="${versMail(c.email)}">✉️ E-mail</a>` : ''}`;

async function creerClient(env, f) {
  const c = lireClient(f);
  if (!c.nom) return vers('/admin/clients');
  const deja = await trouverClient(env, c);
  if (deja) return vers(`/admin/client?id=${deja.id}&existe=1`);
  const { id } = await env.DB.prepare('INSERT INTO clients (nom, email, tel, pays, langue, notes) VALUES (?, ?, ?, ?, ?, ?) RETURNING id').bind(c.nom, c.email, c.tel, c.pays, c.langue, c.notes).first();
  return vers(`/admin/client?id=${id}&ok=1`);
}

async function clients(env, url, ctx) {
  const q = clean(url.searchParams.get('q'), 60);
  const chiffres = q.replace(/\D/g, '').replace(/^0+/, '');
  const { results } = await env.DB.prepare(`SELECT c.*, (SELECT count(*) FROM voyages v WHERE v.client_id = c.id AND v.etape IN ('confirme', 'termine')) AS faits,
    (SELECT etape FROM voyages v WHERE v.client_id = c.id ORDER BY v.id DESC LIMIT 1) AS etape,
    (SELECT coalesce(sum(montant), 0) FROM ecritures e WHERE e.client_id = c.id AND e.sens = 'recette') AS recu
    FROM clients c WHERE ?1 = '' OR instr(lower(c.nom || ' ' || coalesce(c.email, '') || ' ' || coalesce(c.pays, '') || ' ' || coalesce(c.notes, '')), lower(?1)) > 0 OR (?2 <> '' AND instr(c.tel, ?2) > 0) ORDER BY c.nom COLLATE NOCASE LIMIT 500`).bind(q, chiffres.length >= 4 ? chiffres : '').all();
  const lignes = results.map((c) => `<div class="ligne"><div><a href="/admin/client?id=${c.id}"><b>${esc(c.nom)}</b></a>${c.pays ? ` · ${esc(c.pays)}` : ''} ${c.etape ? badge(c.etape) : ''}<br><span class="petit">${esc([c.tel && `+${c.tel}`, c.email].filter(Boolean).join(' · ') || 'aucune coordonnée')}</span></div><div>${c.recu ? euros(c.recu) : ''}</div></div>`).join('');
  return page(ctx, 'Clients', `<form class="carte" action="/admin/clients"><label>Chercher un nom, un e-mail, un numéro, un pays<input type="search" name="q" value="${esc(q)}"></label><button>Chercher</button>${q ? ' <a href="/admin/clients">Tout afficher</a>' : ''}</form>
    <section class="carte"><h2>${results.length} ${q ? 'résultat' : 'client'}${results.length > 1 ? 's' : ''}</h2>${lignes || `<p>${q ? 'Aucun client trouvé.' : 'Aucun client pour l’instant. Ils s’ajoutent seuls quand vous répondez à une demande du site.'}</p>`}</section>
    <section class="carte" id="nouveau"><h2>Nouveau client</h2><p class="petit">Pour un contact venu par WhatsApp, Facebook ou un ami.</p><form method="post">${champsClient()}<button class="fort">Créer la fiche</button></form></section>
    <p><a href="/admin/clients.csv">⬇️ Exporter tous les clients (Excel)</a></p>`);
}

async function modifierClient(env, f) {
  const id = entier(f.get('id'), 1, 1e9);
  const c = id && (await env.DB.prepare('SELECT id FROM clients WHERE id = ?').bind(id).first());
  if (!c) return vers('/admin/clients');
  if (f.get('action') === 'supprimer') {
    // Les montants restent en comptabilité, sans nom ni lien
    await env.DB.batch([
      env.DB.prepare('UPDATE ecritures SET client_id = NULL, voyage_id = NULL, libelle = NULL WHERE client_id = ?1 OR voyage_id IN (SELECT id FROM voyages WHERE client_id = ?1)').bind(id),
      env.DB.prepare('DELETE FROM voyages WHERE client_id = ?').bind(id),
      env.DB.prepare('DELETE FROM clients WHERE id = ?').bind(id),
    ]);
    return vers('/admin/clients');
  }
  if (f.get('action') === 'voyage') {
    const v = lireVoyage(f);
    const { id: voyage } = await env.DB.prepare('INSERT INTO voyages (client_id, titre, debut, fin, jours, personnes, tarif, autres, relance_le, notes) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?) RETURNING id')
      .bind(id, v.titre, v.debut, v.fin, v.jours, v.personnes, v.tarif, v.autres, decaler(aujourdhui(), DELAIS[0]), v.notes).first();
    return vers(`/admin/voyage?id=${voyage}&ok=1`);
  }
  const n = lireClient(f);
  if (n.nom) await env.DB.prepare('UPDATE clients SET nom = ?, email = ?, tel = ?, pays = ?, langue = ?, notes = ? WHERE id = ?').bind(n.nom, n.email, n.tel, n.pays, n.langue, n.notes, id).run();
  return vers(`/admin/client?id=${id}&ok=1`);
}

async function ficheClient(env, url, ctx) {
  const id = numero(url);
  const c = id && (await env.DB.prepare('SELECT * FROM clients WHERE id = ?').bind(id).first());
  if (!c) return introuvable(ctx);
  const { results } = await env.DB.prepare(`${VOYAGES} WHERE v.client_id = ? ORDER BY coalesce(v.debut, v.cree) DESC`).bind(id).all();
  const recu = results.reduce((n, v) => n + v.paye, 0);
  return page(ctx, c.nom, `${fait(url)}${url.searchParams.get('existe') ? '<p class="alerte">Ce client existait déjà (même e-mail ou même numéro) : voici sa fiche.</p>' : ''}
    <section class="carte"><dl>${c.pays ? `<dt>Pays</dt><dd>${esc(c.pays)}</dd>` : ''}<dt>Langue</dt><dd>${esc(LANGUES[c.langue])}</dd>${c.tel ? `<dt>Téléphone</dt><dd>+${esc(c.tel)}</dd>` : ''}${c.email ? `<dt>E-mail</dt><dd>${esc(c.email)}</dd>` : ''}<dt>Payé au total</dt><dd>${euros(recu)}</dd></dl>${c.notes ? `<div class="texte">${esc(c.notes)}</div>` : ''}<div class="b">${joindre(c)}</div></section>
    <section class="carte"><h2>Voyages</h2>${results.map((v) => lienVoyage(v, badge(v.etape), euros(total(v)))).join('') || '<p>Aucun voyage.</p>'}</section>
    <details class="carte"><summary>➕ Nouveau voyage ou devis</summary><form method="post"><input type="hidden" name="id" value="${id}">${champsVoyage()}<button class="fort" name="action" value="voyage">Créer</button></form></details>
    <details class="carte"><summary>✏️ Modifier la fiche</summary><form method="post"><input type="hidden" name="id" value="${id}">${champsClient(c)}<button class="fort" name="action" value="modifier">Enregistrer</button></form>
      <div class="b">${bouton(id, 'supprimer', '🗑 Supprimer ce client', `Supprimer définitivement ${c.nom} et ses voyages ? Les montants restent en comptabilité, sans son nom.`)}</div></details>`);
}

/* ---------- Voyages ---------- */

const champsVoyage = (v = {}) => `<label>Circuit<input name="titre" maxlength="120" placeholder="RN7 : Tana → Tuléar" value="${esc(v.titre)}"></label>
  <div class="g"><label>Arrivée<input type="date" name="debut" value="${esc(v.debut)}"></label><label>Départ<input type="date" name="fin" value="${esc(v.fin)}"></label></div>
  <div class="g"><label>Jours avec la voiture<input type="number" name="jours" min="1" max="120" value="${v.jours || ''}" placeholder="calculé"></label><label>Voyageurs<input type="number" name="personnes" min="1" max="50" value="${v.personnes || ''}"></label></div>
  <div class="g"><label>€ par jour<input name="tarif" inputmode="decimal" value="${champEuros(v.tarif ?? TARIF * 100)}" required></label><label>Autres frais facturés (€)<input name="autres" inputmode="decimal" value="${champEuros(v.autres)}" placeholder="carburant, péages…"></label></div>
  <label>Notes (visibles par vous deux seulement)<textarea name="notes" rows="2" maxlength="3000">${esc(v.notes)}</textarea></label>`;
function lireVoyage(f) {
  let debut = lireDate(f.get('debut'));
  let fin = lireDate(f.get('fin'));
  if (debut && fin && fin < debut) [debut, fin] = [fin, debut];
  return { titre: clean(f.get('titre'), 120) || null, debut, fin, jours: entier(f.get('jours'), 1, 120) || joursEntre({ debut, fin }), personnes: entier(f.get('personnes'), 1, 50), tarif: centimes(f.get('tarif')) ?? TARIF * 100, autres: centimes(f.get('autres')) || 0, notes: clean(f.get('notes'), 3000) || null };
}

async function planningPost(env, f) {
  if (f.get('action') === 'liberer') await env.DB.prepare('DELETE FROM indispos WHERE id = ?').bind(entier(f.get('id'), 1, 1e9)).run();
  const { debut, fin } = lireVoyage(f);
  if (f.get('action') === 'bloquer' && debut) await env.DB.prepare('INSERT INTO indispos (debut, fin, motif) VALUES (?, ?, ?)').bind(debut, fin || debut, clean(f.get('motif'), 80) || null).run();
  return vers('/admin/voyages');
}

async function voyages(env, url, ctx) {
  const j = aujourdhui();
  const etape = Object.hasOwn(ETAPES, url.searchParams.get('etape')) ? url.searchParams.get('etape') : '';
  const [liste, indispos] = (await env.DB.batch([
    env.DB.prepare(`${VOYAGES} WHERE ?1 = '' OR v.etape = ?1 ORDER BY CASE v.etape WHEN 'confirme' THEN 0 WHEN 'devis' THEN 1 WHEN 'termine' THEN 2 ELSE 3 END, CASE WHEN v.etape IN ('confirme', 'devis') THEN coalesce(v.debut, '9999') END, v.debut DESC LIMIT 300`).bind(etape),
    env.DB.prepare('SELECT * FROM indispos WHERE fin >= ? ORDER BY debut').bind(j),
  ])).map((x) => x.results);
  const confirmes = liste.filter((v) => v.etape === 'confirme');
  const chevauche = (v) => confirmes.some((x) => x.id !== v.id && v.debut && x.debut && v.fin && x.fin && x.debut <= v.fin && x.fin >= v.debut) || indispos.some((x) => v.debut && v.fin && x.debut <= v.fin && x.fin >= v.debut);
  const groupe = (e, titre) => {
    const g = liste.filter((v) => v.etape === e);
    return g.length ? `<section class="carte"><h2>${titre} (${g.length})</h2>${g.map((v) => lienVoyage(v, `${euros(total(v))}`, [v.personnes && `${v.personnes} pers.`, ['confirme', 'termine'].includes(e) && v.paye < total(v) && `reste ${euros(total(v) - v.paye)}`, e === 'devis' && v.relance_le && `relance le ${jour(v.relance_le, 'fr', 'short')}`, ['confirme', 'devis'].includes(e) && chevauche(v) && '⚠️ dates déjà prises'].filter(Boolean).join(' · '))).join('')}</section>` : '';
  };
  const filtres = `<p>${[['', 'Tout'], ...Object.entries({ devis: 'Devis', confirme: 'Confirmés', termine: 'Terminés', annule: 'Perdus' })].map(([k, t]) => (k === etape ? `<b>${t}</b>` : `<a href="/admin/voyages${k ? `?etape=${k}` : ''}">${t}</a>`)).join(' · ')}</p>`;
  return page(ctx, 'Voyages', `${filtres}${liste.length ? '' : '<p class="carte">Aucun voyage ici. Un devis entre dans la liste quand vous répondez à une demande, ou depuis la fiche d’un client.</p>'}
    ${groupe('confirme', '🚙 Confirmés')}${groupe('devis', '📝 Devis en attente')}${groupe('termine', '✅ Terminés')}${groupe('annule', '✖️ Perdus ou annulés')}
    <section class="carte"><h2>🚫 Jours où Patrick n’est pas libre</h2><p class="petit">Le site vous prévient quand une demande tombe sur ces dates ou sur un voyage confirmé.</p>
      ${indispos.map((x) => `<div class="ligne"><div>${esc(periode(x))}${x.motif ? ` · ${esc(x.motif)}` : ''}</div>${bouton(x.id, 'liberer', 'Libérer')}</div>`).join('')}
      <form method="post"><div class="g"><label>Du<input type="date" name="debut" required></label><label>Au<input type="date" name="fin"></label><label>Motif<input name="motif" maxlength="80" placeholder="famille, garage…"></label></div><button name="action" value="bloquer">Bloquer ces jours</button></form></section>`);
}

async function modifierVoyage(env, f, ctx) {
  const id = entier(f.get('id'), 1, 1e9);
  const v = id && (await env.DB.prepare(`${VOYAGES} WHERE v.id = ?`).bind(id).first());
  if (!v) return vers('/admin/voyages');
  const j = aujourdhui();
  const action = f.get('action');
  const maj = (sql, ...x) => env.DB.prepare(`UPDATE voyages SET ${sql} WHERE id = ?`).bind(...x, id);
  if (action === 'supprimer') {
    await env.DB.batch([env.DB.prepare('UPDATE ecritures SET voyage_id = NULL WHERE voyage_id = ?').bind(id), env.DB.prepare('DELETE FROM voyages WHERE id = ?').bind(id)]);
    return vers(`/admin/client?id=${v.client_id}`);
  }
  if (action === 'modifier') {
    const n = lireVoyage(f);
    await maj('titre = ?, debut = ?, fin = ?, jours = ?, personnes = ?, tarif = ?, autres = ?, notes = ?, relance_le = ?', n.titre, n.debut, n.fin, n.jours, n.personnes, n.tarif, n.autres, n.notes, f.has('relance_le') ? lireDate(f.get('relance_le')) : v.relance_le).run();
  }
  if (Object.hasOwn(ETAPES, action)) await maj('etape = ?, relance_le = ?', action, action === 'devis' ? decaler(j, DELAIS[0]) : null).run();
  if (action === 'relance') {
    const n = v.relances + 1;
    const suite = [maj('relances = ?, relance_faite = ?, relance_le = ?', n, j, DELAIS[n] ? decaler(j, DELAIS[n]) : null)];
    if (v.demande) suite.push(env.DB.prepare("INSERT INTO devis_suivi (devis_id, auteur, type, canal, texte) VALUES (?, ?, 'relance', ?, ?)").bind(v.devis_id, ctx.auteur, ['whatsapp', 'email'].includes(f.get('canal')) ? f.get('canal') : 'autre', clean(f.get('texte'), 6000)));
    await env.DB.batch(suite);
  }
  if (action === 'depart') await maj('depart_ecrit = ?', j).run();
  if (action === 'avis') await maj('avis_demande = ?', j).run();
  return vers(`/admin/voyage?id=${id}&ok=1`);
}

async function ficheVoyage(env, url, ctx) {
  const id = numero(url);
  const v = id && (await env.DB.prepare(`${VOYAGES} WHERE v.id = ?`).bind(id).first());
  if (!v) return introuvable(ctx);
  const [{ results: lignes }, occupe, taux] = await Promise.all([
    env.DB.prepare('SELECT * FROM ecritures WHERE voyage_id = ? ORDER BY jour, id').bind(id).all(), conflits(env, v.debut, v.fin, id), reglage(env, 'taux_ariary'),
  ]);
  const recettes = lignes.filter((e) => e.sens === 'recette').reduce((n, e) => n + e.montant, 0);
  const depenses = lignes.filter((e) => e.sens === 'depense').reduce((n, e) => n + e.montant, 0);
  const reste = total(v) - v.paye;
  const actif = ['devis', 'confirme'].includes(v.etape);
  const alertes = [
    ...(actif ? occupe.map((x) => `Patrick est déjà pris : ${x}.`) : []),
    v.personnes > PLACES && `${v.personnes} voyageurs : la voiture n’a que ${PLACES} places passagers.`,
    v.etape === 'confirme' && !v.debut && 'Voyage confirmé sans dates : ajoutez-les pour le planning.',
    v.jours && joursEntre(v) && v.jours !== joursEntre(v) && `${v.jours} jours facturés, mais les dates en couvrent ${joursEntre(v)}.`,
  ].filter(Boolean).map((x) => `<p class="alerte">⚠️ ${esc(x)}</p>`).join('');
  const etapes = { devis: [['confirme', '✅ Le client accepte'], ['annule', '✖️ Sans suite', 'Marquer ce devis comme perdu ? Les relances s’arrêtent.']], confirme: [['termine', '🏁 Voyage terminé'], ['devis', '↩︎ Remettre en devis'], ['annule', '✖️ Annulé', 'Marquer ce voyage comme annulé ?']], termine: [['confirme', '↩︎ Pas encore terminé']], annule: [['devis', '↩︎ Reprendre le devis']] }[v.etape] || [];
  return page(ctx, v.titre || `Voyage de ${v.nom}`, `${fait(url)}<section class="carte"><p>${badge(v.etape)} · <a href="/admin/client?id=${v.client_id}"><b>${esc(v.nom)}</b></a> · ${esc(LANGUES[v.langue])}${v.demande ? ` · <a href="/admin/devis?id=${v.devis_id}">sa demande</a>` : ''}</p>
      <dl><dt>Dates</dt><dd>${esc(periode(v, 'long'))}</dd>${v.personnes ? `<dt>Voyageurs</dt><dd>${v.personnes}</dd>` : ''}<dt>Prix</dt><dd>${v.jours ? `${v.jours} j × ${euros(v.tarif)}${v.autres ? ` + ${euros(v.autres)}` : ''} = <b>${euros(total(v))}</b>` : 'nombre de jours à préciser'}</dd><dt>Payé</dt><dd>${euros(v.paye)}${total(v) ? ` · ${reste > 0 ? `<b>reste ${euros(reste)}</b>` : 'soldé ✅'}` : ''}</dd></dl>
      ${v.notes ? `<div class="texte">${esc(v.notes)}</div>` : ''}${alertes}
      <div class="b">${etapes.map(([a, t, c]) => bouton(id, a, t, c)).join('')}</div><div class="b">${joindre(v)}<a class="lien" href="/admin/document?voyage=${id}&amp;type=devis">📄 Devis</a>${v.paye ? `<a class="lien" href="/admin/document?voyage=${id}&amp;type=recu">🧾 Reçu</a>` : ''}</div></section>
    ${messagerie(v, url, ctx)}
    <section class="carte"><h2>Argent de ce voyage</h2>${lignes.map((e) => ligneCaisse(e)).join('') || '<p>Aucun paiement ni dépense pour l’instant.</p>'}
      ${lignes.length ? `<p>Reçu ${euros(recettes)} − dépensé ${euros(depenses)} = <b>${euros(recettes - depenses)}</b></p>` : ''}
      <details${v.etape === 'confirme' && !lignes.length ? ' open' : ''}><summary>➕ Ajouter un paiement ou une dépense</summary>${formCaisse({ categorie: v.paye ? 'solde' : 'acompte', voyage_id: id, retour: 'voyage' }, taux)}</details></section>
    <details class="carte"><summary>✏️ Modifier le voyage</summary><form method="post"><input type="hidden" name="id" value="${id}">${champsVoyage(v)}${v.etape === 'devis' ? `<label>Prochaine relance (vide = aucune)<input type="date" name="relance_le" value="${esc(v.relance_le)}"></label>` : ''}<button class="fort" name="action" value="modifier">Enregistrer</button></form>
      <div class="b">${bouton(id, 'supprimer', '🗑 Supprimer ce voyage', 'Supprimer ce voyage ? Ses paiements restent en comptabilité.')}</div></details>`, MESSAGERIE);
}

// Le message utile à cette étape : relance, préparation du départ ou demande d'avis
function messagerie(v, url, ctx) {
  const j = aujourdhui();
  const t = TEXTES[v.langue] || TEXTES.en;
  const quel = { devis: v.relances ? 'relance2' : 'relance1', confirme: 'depart', termine: 'avis' }[v.etape];
  if (!quel) return '';
  const d = (x) => jour(x, v.langue);
  const texte = remplir(t[quel], { prenom: prenom(v.nom), auteur: ctx.auteur, dates: v.debut && v.fin ? ` (${d(v.debut)} – ${d(v.fin)})` : '', reponse: v.jeton ? remplir(t.lien, { lien: `${url.origin}/message/${v.jeton}` }) : t.simple });
  const objet = (MODELES[v.langue] || MODELES.en).objet;
  const passe = v.etape === 'devis' ? v.relance_faite : v.etape === 'confirme' ? v.depart_ecrit : v.avis_demande;
  const titre = { devis: v.demande === 'nouveau' ? 'Le client a écrit : répondez-lui d’abord' : v.relances ? 'Dernière relance' : 'Relancer le client', confirme: 'Préparer l’arrivée', termine: 'Demander un avis' }[v.etape];
  const info = v.etape === 'devis'
    ? [v.relance_le && (v.relance_le <= j ? `🔔 À faire maintenant (prévue le ${jour(v.relance_le)}).` : `Prévue le ${jour(v.relance_le)}.`), v.relances > 0 && `Déjà relancé ${v.relances} fois, la dernière le ${jour(v.relance_faite)}.`, v.relances >= DELAIS.length && 'Deux relances suffisent : sans réponse, classez ce devis « sans suite ».'].filter(Boolean).join(' ')
    : passe ? `Déjà envoyé le ${jour(passe)}.` : v.etape === 'confirme' ? 'À envoyer une à deux semaines avant le départ.' : '';
  const corps = `<form method="post"><input type="hidden" name="id" value="${v.id}"><input type="hidden" name="canal" id="canal" value="autre">${info ? `<p>${esc(info)}</p>` : ''}
    <label>Message, dans la langue du client (modifiable)<textarea name="texte" id="texte" rows="12" maxlength="6000" data-tel="${esc(v.tel)}" data-mail="${esc(v.email)}" data-objet="${esc(objet)}">${esc(texte)}</textarea></label>
    <div class="b">${v.tel ? '<a class="lien" id="wa" target="_blank" rel="noopener">💬 Ouvrir dans WhatsApp</a>' : ''}${v.email ? '<a class="lien" id="mail">✉️ Ouvrir dans l’e-mail</a>' : ''}<button type="button" id="copier">📋 Copier</button></div>
    <div class="b"><button name="action" value="${{ devis: 'relance', confirme: 'depart', termine: 'avis' }[v.etape]}">✅ Message envoyé : enregistrer</button></div></form>`;
  const ouvert = v.etape === 'devis' ? v.demande !== 'nouveau' && v.relance_le && v.relance_le <= j : !passe;
  return `<details class="carte" id="message"${ouvert ? ' open' : ''}><summary>${esc(titre)}</summary>${v.demande === 'nouveau' && v.etape === 'devis' ? `<p class="alerte"><a href="/admin/devis?id=${v.devis_id}">Lire et répondre à son message</a></p>` : ''}${corps}</details>`;
}
const MESSAGERIE = String.raw`(function(){var $=function(i){return document.getElementById(i)},t=$('texte');if(!t)return;if(location.hash==='#message')$('message').open=true;
  function liens(){var x=encodeURIComponent(t.value);if($('wa'))$('wa').href='https://wa.me/'+t.dataset.tel+'?text='+x;if($('mail'))$('mail').href='mailto:'+encodeURIComponent(t.dataset.mail).replace('%40','@')+'?subject='+encodeURIComponent(t.dataset.objet)+'&body='+encodeURIComponent(t.value.replace(/\r?\n/g,'\r\n'))}
  liens();t.addEventListener('input',liens);
  $('copier').addEventListener('click',function(){var b=this;navigator.clipboard.writeText(t.value).then(function(){b.textContent='✅ Copié'},function(){t.select();b.textContent='Texte sélectionné : copiez-le'})});
  ['wa','mail'].forEach(function(i){if($(i))$(i).addEventListener('click',function(){$('canal').value=i==='wa'?'whatsapp':'email'})})})();`;

/* ---------- Comptabilité ---------- */

const ligneCaisse = (e, avecNom = false) => `<div class="ligne"><div>${jour(e.jour, 'fr', 'medium')} · <b>${esc(CATEGORIES[e.categorie] || e.categorie)}</b>${avecNom && e.nom ? ` · ${e.voyage_id ? `<a href="/admin/voyage?id=${e.voyage_id}">${esc(e.nom)}</a>` : esc(e.nom)}` : ''}<br><span class="petit">${esc([e.libelle, e.moyen, e.ariary && `${new Intl.NumberFormat('fr-FR').format(e.ariary)} Ar`, `saisi par ${e.auteur}`].filter(Boolean).join(' · '))}</span></div><div class="nb"><b class="${e.sens === 'recette' ? 'plus' : 'moins'}">${e.sens === 'recette' ? '+' : '−'} ${euros(e.montant)}</b> <a href="/admin/comptabilite?modifier=${e.id}" aria-label="Modifier cette ligne">✏️</a></div></div>`;

function formCaisse(e, taux, voyagesOuverts) {
  const groupe = (titre, liste) => `<optgroup label="${titre}">${choix(liste, e.categorie)}</optgroup>`;
  const ariary = e.ariary || (!e.id && e.devise === 'MGA');
  return `<form method="post" action="/admin/comptabilite">${e.id ? `<input type="hidden" name="id" value="${e.id}">` : ''}${e.retour ? `<input type="hidden" name="retour" value="${e.retour}">` : ''}
    <label>Quoi ?<select name="categorie" required>${e.categorie ? '' : '<option value="">Choisir…</option>'}${groupe('Argent reçu', RECETTES)}${groupe('Argent dépensé', DEPENSES)}</select></label>
    <div class="g"><label>Montant<input name="montant" inputmode="decimal" required pattern="[0-9\\s.,\\u00a0\\u202f]+" title="Un nombre, par exemple 350 ou 45000" value="${e.ariary || champEuros(e.montant)}"></label><label>Monnaie<select name="devise"><option value="EUR">euros (€)</option><option value="MGA"${ariary ? ' selected' : ''}>ariary (Ar)</option></select></label><label>Date<input type="date" name="jour" value="${e.jour || aujourdhui()}" required></label></div>
    <div class="g"><label>Ariary pour 1 € (si ariary)<input name="taux" inputmode="decimal" value="${String(e.taux || taux || TAUX).replace('.', ',')}"></label><label>Payé par<select name="moyen">${MOYENS.map((m) => `<option${m === e.moyen ? ' selected' : ''}>${m}</option>`).join('')}</select></label></div>
    ${voyagesOuverts ? `<label>Voyage (facultatif)<select name="voyage_id"><option value="">Aucun</option>${voyagesOuverts.map((v) => `<option value="${v.id}"${v.id === e.voyage_id ? ' selected' : ''}>${esc(v.nom)} · ${esc(v.titre || 'voyage')}${v.debut ? ` · ${jour(v.debut, 'fr', 'short')}` : ''}</option>`).join('')}</select></label>` : `<input type="hidden" name="voyage_id" value="${e.voyage_id || ''}">`}
    <label>Détail (facultatif)<input name="libelle" maxlength="150" value="${esc(e.libelle)}" placeholder="plein à Antsirabe, 2 pneus…"></label><button class="fort">${e.id ? 'Enregistrer' : 'Ajouter'}</button></form>`;
}

async function caissePost(env, f, ctx) {
  const id = entier(f.get('id'), 1, 1e9);
  if (f.get('action') === 'mentions') {
    await regler(env, 'mentions', clean(f.get('mentions'), 400)).run();
    return vers('/admin/comptabilite?ok=1');
  }
  if (f.get('action') === 'supprimer') {
    const e = await env.DB.prepare('DELETE FROM ecritures WHERE id = ? RETURNING jour').bind(id).first();
    return vers(`/admin/comptabilite${e ? `?annee=${e.jour.slice(0, 4)}` : ''}`);
  }
  const categorie = f.get('categorie');
  const date = lireDate(f.get('jour'));
  const ar = f.get('devise') === 'MGA';
  const saisi = nombre(f.get('montant'));
  const taux = ar ? nombre(f.get('taux')) : null;
  const montant = ar ? (saisi && taux >= 100 ? Math.round((saisi / taux) * 100) : null) : centimes(f.get('montant'));
  if (!Object.hasOwn(CATEGORIES, categorie) || !date || !montant || montant > 1e9) {
    return page(ctx, 'Montant non enregistré', `<p class="alerte" role="alert">${ar && !(taux >= 100) ? 'Le taux doit être le nombre d’ariary pour 1 €, par exemple 5000.' : 'Vérifiez le type, la date et le montant (un nombre supérieur à zéro).'} Revenez en arrière pour corriger.</p><p><a href="/admin/comptabilite">Comptabilité</a></p>`, '', 400);
  }
  const voyage = entier(f.get('voyage_id'), 1, 1e9) && (await env.DB.prepare('SELECT id, client_id FROM voyages WHERE id = ?').bind(entier(f.get('voyage_id'), 1, 1e9)).first());
  const x = [date, Object.hasOwn(RECETTES, categorie) ? 'recette' : 'depense', categorie, montant, ar ? Math.round(saisi) : null, taux, MOYENS.includes(f.get('moyen')) ? f.get('moyen') : null, clean(f.get('libelle'), 150) || null, voyage?.id || null, voyage?.client_id || null];
  await env.DB.batch([
    id ? env.DB.prepare('UPDATE ecritures SET jour = ?, sens = ?, categorie = ?, montant = ?, ariary = ?, taux = ?, moyen = ?, libelle = ?, voyage_id = ?, client_id = ? WHERE id = ?').bind(...x, id)
      : env.DB.prepare('INSERT INTO ecritures (jour, sens, categorie, montant, ariary, taux, moyen, libelle, voyage_id, client_id, auteur) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)').bind(...x, ctx.auteur),
    ...(ar ? [regler(env, 'taux_ariary', String(taux))] : []),
  ]);
  return vers(f.get('retour') === 'voyage' && voyage ? `/admin/voyage?id=${voyage.id}&ok=1` : `/admin/comptabilite?annee=${date.slice(0, 4)}&ok=1`);
}

const LIGNES = 'SELECT e.*, c.nom FROM ecritures e LEFT JOIN clients c ON c.id = e.client_id';

async function caisse(env, url, ctx) {
  const ouverts = async (actuel) => (await env.DB.prepare(`SELECT v.id, v.titre, v.debut, c.nom FROM voyages v JOIN clients c ON c.id = v.client_id WHERE v.etape IN ('confirme', 'termine', 'devis') OR v.id = ? ORDER BY CASE v.etape WHEN 'confirme' THEN 0 WHEN 'termine' THEN 1 ELSE 2 END, v.debut DESC LIMIT 100`).bind(actuel || 0).all()).results;
  const taux = await reglage(env, 'taux_ariary');
  const id = numero(url, 'modifier');
  if (id) {
    const e = await env.DB.prepare('SELECT * FROM ecritures WHERE id = ?').bind(id).first();
    if (!e) return introuvable(ctx);
    return page(ctx, 'Modifier une ligne', `<section class="carte">${formCaisse(e, taux, await ouverts(e.voyage_id))}<div class="b">${bouton(id, 'supprimer', '🗑 Supprimer cette ligne', 'Supprimer définitivement cette ligne de comptabilité ?')}</div></section><p><a href="/admin/comptabilite">Annuler</a></p>`);
  }
  const annee = entier(url.searchParams.get('annee'), 2020, 2099) || Number(aujourdhui().slice(0, 4));
  const mois = entier(url.searchParams.get('mois'), 1, 12);
  const filtre = `${annee}-${mois ? String(mois).padStart(2, '0') : '%'}${mois ? '-%' : ''}`;
  const [lignes, parMois, parType, annees] = (await env.DB.batch([
    env.DB.prepare(`${LIGNES} WHERE e.jour LIKE ? ORDER BY e.jour DESC, e.id DESC LIMIT 1000`).bind(filtre),
    env.DB.prepare("SELECT substr(jour, 6, 2) AS m, sum(CASE sens WHEN 'recette' THEN montant ELSE 0 END) AS r, sum(CASE sens WHEN 'depense' THEN montant ELSE 0 END) AS d FROM ecritures WHERE jour LIKE ? GROUP BY m ORDER BY m").bind(`${annee}-%`),
    env.DB.prepare('SELECT categorie, sens, sum(montant) AS n FROM ecritures WHERE jour LIKE ? GROUP BY categorie, sens ORDER BY sens DESC, n DESC').bind(filtre),
    env.DB.prepare('SELECT DISTINCT substr(jour, 1, 4) AS a FROM ecritures ORDER BY a DESC'),
  ])).map((x) => x.results);
  const somme = (s) => parType.filter((x) => x.sens === s).reduce((n, x) => n + x.n, 0);
  const [r, d] = [somme('recette'), somme('depense')];
  const ans = [...new Set([Number(aujourdhui().slice(0, 4)), annee, ...annees.map((x) => Number(x.a))])].sort((a, b) => b - a);
  const mentions = await reglage(env, 'mentions');
  return page(ctx, 'Comptabilité', `${fait(url)}<p>${ans.map((a) => (a === annee && !mois ? `<b>${a}</b>` : `<a href="/admin/comptabilite?annee=${a}">${a}</a>`)).join(' · ')}${mois ? ` · <b>${MOIS[mois - 1]} ${annee}</b>` : ''}</p>
    <div class="tuiles"><div class="tuile"><span class="petit">Recettes</span><b class="plus">${euros(r)}</b></div><div class="tuile"><span class="petit">Dépenses</span><b class="moins">${euros(d)}</b></div><div class="tuile"><span class="petit">Bénéfice</span><b>${euros(r - d)}</b></div></div>
    <section class="carte" id="ajouter"><h2>Ajouter</h2>${formCaisse({}, taux, await ouverts())}</section>
    ${parMois.length ? `<section class="carte"><h2>Mois par mois, ${annee}</h2><div class="defile"><table><tr><th>Mois</th><th class="nb">Recettes</th><th class="nb">Dépenses</th><th class="nb">Bénéfice</th></tr>${parMois.map((x) => `<tr><td><a href="/admin/comptabilite?annee=${annee}&amp;mois=${Number(x.m)}">${MOIS[Number(x.m) - 1]}</a></td><td class="nb">${euros(x.r)}</td><td class="nb">${euros(x.d)}</td><td class="nb"><b>${euros(x.r - x.d)}</b></td></tr>`).join('')}</table></div></section>` : ''}
    ${parType.length ? `<section class="carte"><h2>Par type</h2><table>${parType.map((x) => `<tr><td>${esc(CATEGORIES[x.categorie] || x.categorie)}</td><td class="nb ${x.sens === 'recette' ? 'plus' : 'moins'}">${x.sens === 'recette' ? '+' : '−'} ${euros(x.n)}</td></tr>`).join('')}</table></section>` : ''}
    <section class="carte"><h2>Toutes les lignes${mois ? `, ${MOIS[mois - 1]}` : ''}</h2>${lignes.map((e) => ligneCaisse(e, true)).join('') || '<p>Rien d’enregistré sur cette période.</p>'}</section>
    <p><a href="/admin/comptabilite.csv?annee=${annee}">⬇️ Exporter ${annee} (Excel)</a></p>
    <details class="carte"><summary>Texte en bas des devis et reçus</summary><form method="post"><label>Par exemple l’adresse et les numéros NIF et STAT de Patrick<textarea name="mentions" rows="3" maxlength="400">${esc(mentions)}</textarea></label><button name="action" value="mentions">Enregistrer</button></form></details>
    <p class="petit">C’est un livre de caisse simple, pour savoir ce qui rentre et ce qui sort. Il ne remplace pas une comptabilité officielle ni une déclaration d’impôts.</p>`);
}

/* ---------- Exports ---------- */

// Point-virgule et BOM pour Excel en français ; une cellule ne peut pas devenir une formule
const csv = (nom, lignes) => new Response(`\ufeff${lignes.map((l) => l.map((v) => { const s = String(v ?? ''); return `"${(/^[=+\-@\t\r]/.test(s) ? `'${s}` : s).replace(/"/g, '""')}"`; }).join(';')).join('\r\n')}\r\n`, {
  headers: { 'content-type': 'text/csv; charset=utf-8', 'content-disposition': `attachment; filename="${nom}"`, 'cache-control': 'no-store', 'x-robots-tag': 'noindex', 'x-content-type-options': 'nosniff' },
});
const decimal = (c) => (c / 100).toFixed(2).replace('.', ',');

async function exportCaisse(env, url) {
  const annee = entier(url.searchParams.get('annee'), 2020, 2099) || Number(aujourdhui().slice(0, 4));
  const { results } = await env.DB.prepare(`${LIGNES} WHERE e.jour LIKE ? ORDER BY e.jour, e.id`).bind(`${annee}-%`).all();
  return csv(`comptabilite-${annee}.csv`, [['Date', 'Type', 'Catégorie', 'Détail', 'Client', 'Recette (€)', 'Dépense (€)', 'Montant en ariary', 'Ariary pour 1 €', 'Payé par', 'Saisi par'],
    ...results.map((e) => [e.jour, e.sens === 'recette' ? 'Recette' : 'Dépense', CATEGORIES[e.categorie] || e.categorie, e.libelle, e.nom, e.sens === 'recette' ? decimal(e.montant) : '', e.sens === 'depense' ? decimal(e.montant) : '', e.ariary, e.taux && String(e.taux).replace('.', ','), e.moyen, e.auteur])]);
}

async function exportClients(env) {
  const { results } = await env.DB.prepare("SELECT c.*, (SELECT count(*) FROM voyages v WHERE v.client_id = c.id AND v.etape IN ('confirme', 'termine')) AS faits, (SELECT coalesce(sum(montant), 0) FROM ecritures e WHERE e.client_id = c.id AND e.sens = 'recette') AS recu FROM clients c ORDER BY c.nom COLLATE NOCASE").all();
  return csv('clients.csv', [['Nom', 'Téléphone', 'E-mail', 'Pays', 'Langue', 'Voyages', 'Reçu (€)', 'Ajouté le', 'Notes'], ...results.map((c) => [c.nom, c.tel && `00${c.tel}`, c.email, c.pays, LANGUES[c.langue], c.faits, decimal(c.recu), c.cree.slice(0, 10), c.notes])]);
}

/* ---------- Devis et reçus à imprimer ou à enregistrer en PDF ---------- */

const STYLE_DOC = `*{box-sizing:border-box}body{font:16px/1.5 system-ui,sans-serif;max-width:720px;margin:auto;padding:1.5rem;color:#1f1a17;background:#fff}header{display:flex;flex-wrap:wrap;justify-content:space-between;gap:1rem;border-bottom:3px solid #b4441f;padding-bottom:1rem}h1{margin:0;font-size:1.6rem}table{width:100%;border-collapse:collapse;margin:1.2rem 0}td,th{text-align:left;padding:.5rem .3rem;border-bottom:1px solid #ddd}td:last-child{text-align:right;white-space:nowrap}.t td{font-weight:700;border-top:2px solid #1f1a17}dl{display:grid;grid-template-columns:auto 1fr;gap:.2rem 1rem}dt{color:#5b524b}dd{margin:0}.m{white-space:pre-wrap;color:#5b524b;font-size:.9rem;margin-top:2rem}.outils{background:#faf6f0;border-radius:10px;padding:.8rem 1rem;margin-bottom:1.5rem}button{font:inherit;min-height:44px;padding:.5rem 1rem;border-radius:8px;border:0;background:#24513f;color:#fff}@media print{.outils{display:none}body{padding:0}}`;

async function documentClient(env, url, ctx) {
  const id = numero(url, 'voyage');
  const v = id && (await env.DB.prepare(`${VOYAGES} WHERE v.id = ?`).bind(id).first());
  if (!v) return introuvable(ctx);
  const recu = url.searchParams.get('type') === 'recu';
  const t = TEXTES[v.langue] || TEXTES.en;
  const m = MODELES[v.langue] || MODELES.en;
  const e = (c) => euros(c, v.langue);
  const d = (x) => jour(x, v.langue);
  const paiements = recu ? (await env.DB.prepare("SELECT jour, montant FROM ecritures WHERE voyage_id = ? AND categorie IN ('acompte', 'solde') ORDER BY jour, id").bind(id).all()).results : [];
  const mentions = await reglage(env, 'mentions');
  const ligne = (a, b, classe = '') => `<tr${classe ? ` class="${classe}"` : ''}><td>${esc(a)}</td><td>${b}</td></tr>`;
  const reste = Math.max(0, total(v) - v.paye);
  const corps = `<div class="outils"><button id="imprimer">🖨 Imprimer ou enregistrer en PDF</button> <a href="/admin/voyage?id=${id}">Retour au voyage</a>${v.jours ? '' : '<p>⚠️ Le nombre de jours manque : complétez le voyage avant d’envoyer ce document.</p>'}</div>
    <header><div><h1>${esc(recu ? t.recu : t.devis)} n° ${v.cree.slice(0, 4)}-${String(id).padStart(3, '0')}</h1><div>${esc(remplir(t.du, { date: d(aujourdhui()) }))}</div></div><div><b>Patrick « Tripack »</b><br>WhatsApp +261 34 70 909 09<br>chauffeurmadagascar.com</div></header>
    <dl><dt>${esc(t.pour)}</dt><dd>${esc(v.nom)}</dd>${v.titre ? `<dt>${esc(t.voyage)}</dt><dd>${esc(v.titre)}</dd>` : ''}${v.debut ? `<dt>${esc(t.dates)}</dt><dd>${esc(d(v.debut))}${v.fin ? ` – ${esc(d(v.fin))}` : ''}</dd>` : ''}${v.personnes ? `<dt>${esc(t.voyageurs)}</dt><dd>${v.personnes}</dd>` : ''}</dl>
    <table>${ligne(remplir(t.voiture, { jours: v.jours || '…', tarif: e(v.tarif) }), e((v.jours || 0) * v.tarif))}${v.autres ? ligne(t.autres, e(v.autres)) : ''}${ligne(t.total, e(total(v)), 't')}${v.paye ? ligne(t.verse, e(v.paye)) + ligne(t.reste, e(reste), 't') : ''}</table>
    ${paiements.length ? `<h2>${esc(t.paiements)}</h2><table>${paiements.map((p) => ligne(d(p.jour), e(p.montant))).join('')}</table>` : ''}
    ${recu ? '' : `<p>${esc(m.compris)}</p>${v.autres ? '' : `<p>${esc(m.carburant)}</p>`}`}${mentions ? `<p class="m">${esc(mentions)}</p>` : ''}`;
  return document(v.langue, `${recu ? t.recu : t.devis} ${v.nom}`, STYLE_DOC, corps, "document.getElementById('imprimer').addEventListener('click',function(){print()})");
}
