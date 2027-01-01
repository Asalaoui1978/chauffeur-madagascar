// Test de l'espace de gestion sur une base vide en mémoire : ne touche jamais à la vraie base.
// node scripts/test-gestion.mjs          → vérifications
// node scripts/test-gestion.mjs serveur  → espace de démonstration sur http://localhost:8790/admin (données inventées)
import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs';
import http from 'node:http';
import assert from 'node:assert/strict';
import worker from '../worker/index.js';
import { sha } from '../worker/outils.js';

const db = new DatabaseSync(':memory:');
db.exec(fs.readFileSync(new URL('../worker/schema.sql', import.meta.url), 'utf8').replace(/^CREATE UNIQUE INDEX IF NOT EXISTS devis_jeton.*$/m, ''));
db.exec('ALTER TABLE avis ADD COLUMN mention TEXT; ALTER TABLE avis ADD COLUMN jeton TEXT;');
// Imite la base Cloudflare D1
const prepare = (sql, args = []) => {
  const executer = (lecture) => { const s = db.prepare(sql); return lecture || s.columns().length ? { results: s.all(...args).map((x) => ({ ...x })) } : (s.run(...args), { results: [] }); };
  return { bind: (...a) => { assert(a.every((x) => x !== undefined), `valeur absente : ${sql}`); return prepare(sql, a); }, all: async () => executer(true), run: async () => executer(false), first: async () => executer(true).results[0] ?? null, faire: () => executer(false) };
};
const DB = { prepare: (s) => prepare(s), batch: async (l) => { db.exec('BEGIN'); try { const r = l.map((x) => x.faire()); db.exec('COMMIT'); return r; } catch (e) { db.exec('ROLLBACK'); throw e; } } };
const env = { DB, ASSETS: { fetch: async () => new Response('site', { status: 404 }) } };
const H = 'https://chauffeurmadagascar.com';
const cle = 'a'.repeat(48);
db.exec("INSERT INTO comptes VALUES ('Alexandre', 'alex', 1, 's', 'e')");
db.prepare("INSERT INTO sessions VALUES (?, 'Alexandre', datetime('now', '+1 day'))").run(await sha(cle));
const aller = (chemin, post, session = true, entetes = {}) => worker.fetch(new Request(H + chemin, { method: post ? 'POST' : 'GET', redirect: 'manual', headers: { ...(session ? { cookie: `session=${cle}` } : {}), ...(post ? { 'sec-fetch-site': 'same-origin' } : {}), ...entetes }, body: post ? new URLSearchParams(post) : undefined }), env);
const lire = async (chemin) => { const r = await aller(chemin); assert.equal(r.status, 200, `${chemin} → ${r.status}`); return (await r.text()).replace(/[\u202f\u00a0]/g, ' '); };
const poster = async (chemin, post) => { const r = await aller(chemin, post); assert.equal(r.status, 303, `${chemin} ${JSON.stringify(post)} → ${r.status} ${await r.clone().text()}`); return r.headers.get('location'); };
const un = (sql, ...a) => db.prepare(sql).get(...a);
const plus = (n) => new Date(Date.now() + n * 864e5).toISOString().slice(0, 10);
const demander = async (d) => assert((await (await worker.fetch(new Request(`${H}/api/devis`, { method: 'POST', body: JSON.stringify(d) }), env)).json()).ok);

// 1. Rien n'est visible sans connexion, ni modifiable depuis un autre site
for (const c of ['', '/clients', '/client?id=1', '/voyages', '/voyage?id=1', '/comptabilite', '/comptabilite.csv', '/clients.csv', '/document?voyage=1']) assert.equal((await aller(`/admin${c}`, null, false)).status, 401, c);
assert.equal((await aller('/admin/clients', { nom: 'x' }, false)).status, 401);
assert.equal((await aller('/admin/clients', { nom: 'x' }, true, { 'sec-fetch-site': 'cross-site' })).status, 403);
for (const c of ['', '/clients', '/voyages', '/comptabilite', '/devis', '/avis', '/compte']) await lire(`/admin${c}`);

// 2. Une demande du site devient client + devis suivi dès qu'on y répond
await demander({ prenom: 'Léa <b>', contact: 'Lea@Example.com', personnes: 2, debut: plus(60), fin: plus(69), jours: 10, itineraire: 'RN7', message: 'Bonjour', langue: 'fr' });
assert((await lire('/admin')).includes('Demandes à traiter'));
await poster('/admin/devis?id=1', { id: 1, action: 'message', texte: 'Voici le prix', jours: 10, tarif: 70, carburant: 120 });
let v = un('SELECT * FROM voyages');
assert.deepEqual([v.jours, v.tarif, v.etape, v.relances], [10, 7000, 'devis', 0]);
assert(v.relance_le >= plus(2) && v.relance_le <= plus(4));
assert.equal(un('SELECT email FROM clients').email, 'lea@example.com');
assert(!(await lire('/admin/clients')).includes('<b>\u200b') && (await lire('/admin/clients')).includes('Léa &lt;b&gt;'));
await poster('/admin/devis?id=1', { id: 1, action: 'message', texte: 'Nouveau prix', jours: 9, tarif: 65 });
assert.equal(un('SELECT count(*) AS n FROM voyages').n, 1); assert.equal(un('SELECT jours * tarif AS t FROM voyages').t, 58500);

// 3. Relances : 3 jours, puis 7, puis plus rien ; et on répond d'abord si le voyageur a écrit
assert(!(await lire('/admin')).includes('Devis à relancer'));
db.prepare('UPDATE voyages SET relance_le = ?').run(plus(-1));
assert((await lire('/admin')).includes('Devis à relancer'));
const secret = un('SELECT jeton FROM devis').jeton;
assert((await lire('/admin/voyage?id=1')).includes(`/message/${secret}`));
await aller(`/message/${secret}`, { texte: 'Une question' }, false);
assert(!(await lire('/admin')).includes('Devis à relancer'));
db.exec("UPDATE devis SET statut = 'repondu'");
await poster('/admin/voyage?id=1', { id: 1, action: 'relance', canal: 'whatsapp', texte: 'Coucou' });
v = un('SELECT * FROM voyages'); assert.equal(v.relances, 1); assert(v.relance_le >= plus(6));
assert(!(await (await aller(`/message/${secret}`, null, false)).text()).includes('Coucou'), 'les relances restent internes');
await poster('/admin/voyage?id=1', { id: 1, action: 'relance', texte: 'Dernière' });
assert.equal(un('SELECT relance_le FROM voyages').relance_le, null);

// 4. Voyage confirmé, paiements, solde, conflit de dates
await poster('/admin/voyage?id=1', { id: 1, action: 'confirme' });
await poster('/admin/comptabilite', { categorie: 'acompte', montant: '200,50', devise: 'EUR', jour: plus(0), voyage_id: 1, moyen: 'Virement', retour: 'voyage' });
await poster('/admin/comptabilite', { categorie: 'carburant', montant: '250 000', devise: 'MGA', taux: '5000', jour: plus(0), voyage_id: 1 });
await poster('/admin/comptabilite', { categorie: 'pourboire', montant: '20', devise: 'EUR', jour: plus(0), voyage_id: 1 });
assert.equal(un("SELECT montant FROM ecritures WHERE categorie = 'carburant'").montant, 5000);
let h = await lire('/admin/voyage?id=1');
assert(h.includes('reste 384,50 €'), 'le pourboire ne réduit pas le solde'); assert(h.includes('170,50 €'));
await demander({ prenom: 'Bob', contact: '+44 7700 900123', debut: plus(65), fin: plus(70), langue: 'en' });
assert((await lire('/admin/devis?id=2')).includes('Patrick est déjà pris'));
await poster('/admin/voyages', { action: 'bloquer', debut: plus(200), fin: plus(205), motif: 'famille' });
assert((await lire('/admin/voyages')).includes('famille'));

// 5. Saisies refusées
for (const x of [{ montant: '0' }, { montant: '-5' }, { montant: 'abc' }, { montant: '10', categorie: 'pirate' }, { montant: '10', jour: '2027-02-31' }, { montant: '1000', devise: 'MGA', taux: '0' }]) assert.equal((await aller('/admin/comptabilite', { categorie: 'solde', devise: 'EUR', jour: plus(0), ...x })).status, 400, JSON.stringify(x));
assert.equal(un('SELECT count(*) AS n FROM ecritures').n, 3);

// 6. Modifier, supprimer, exporter
await poster('/admin/comptabilite', { id: 1, categorie: 'acompte', montant: '300', devise: 'EUR', jour: plus(0), voyage_id: 1 });
assert.equal(un('SELECT montant FROM ecritures WHERE id = 1').montant, 30000);
await poster('/admin/client?id=1', { id: 1, action: 'modifier', nom: '=CMD()', email: 'lea@example.com', tel: '', pays: 'France', langue: 'de', notes: 'a;"b"' });
const export1 = await lire('/admin/clients.csv'); assert(export1.includes(`"'=CMD()"`) && export1.includes('"a;""b"""'));
assert((await lire(`/admin/comptabilite.csv?annee=${plus(0).slice(0, 4)}`)).includes('"300,00"'));
assert((await lire('/admin/document?voyage=1&type=recu')).includes('Quittung'));
for (const l of ['fr', 'en', 'de', 'it', 'es']) { db.prepare('UPDATE clients SET langue = ?').run(l); for (const e of ['devis', 'confirme', 'termine']) { db.prepare('UPDATE voyages SET etape = ?').run(e); h = await lire('/admin/voyage?id=1'); assert(!/undefined|\{\w+\}|NaN|null/.test(h.split('<main>')[1].split('<script')[0]), `${l} ${e}`); } h = await lire('/admin/document?voyage=1&type=devis'); assert(!/undefined|\{\w+\}|NaN/.test(h.split('<body>')[1].split('<script')[0]), l); }
assert((await poster('/admin/clients', { nom: 'Doublon', tel: '+44 7700 900123', email: 'LEA@example.com' })).includes('existe=1'));
assert((await lire('/admin/clients?q=100%25')).includes('Aucun client trouvé'));
for (const q of ['=cmd', 'FRANCE', '00 33 6']) await lire(`/admin/clients?q=${encodeURIComponent(q)}`);
assert((await lire('/admin/clients?q=france')).includes('1 résultat<'));

// 7. Un voyage passé se termine tout seul, puis on demande l'avis
db.prepare("UPDATE voyages SET etape = 'confirme', debut = ?, fin = ?").run(plus(-20), plus(-5));
assert((await lire('/admin')).includes('Avis à demander')); assert.equal(un('SELECT etape FROM voyages').etape, 'termine');
await poster('/admin/voyage?id=1', { id: 1, action: 'avis' }); assert(!(await lire('/admin')).includes('Avis à demander'));

// 8. Confidentialité : suppression d'un client, oubli des simples demandeurs au bout de 12 mois
await poster('/admin/client?id=1', { id: 1, action: 'supprimer' });
assert.equal(un('SELECT count(*) AS n FROM voyages').n, 0); assert.equal(un('SELECT count(*) AS n FROM ecritures WHERE client_id IS NULL AND voyage_id IS NULL').n, 3);
await poster('/admin/devis?id=2', { id: 2, action: 'suivre' });
await poster('/admin/clients', { nom: 'Ami de Patrick', tel: '+33 6 12 34 56 78' });
db.exec("UPDATE clients SET cree = datetime('now', '-13 months'); UPDATE voyages SET cree = datetime('now', '-13 months')");
await demander({ prenom: 'Zoé', contact: 'zoe@example.com', langue: 'fr' });
assert.deepEqual(db.prepare('SELECT nom FROM clients').all().map((x) => x.nom), ['Ami de Patrick']);
console.log('GESTION OK');

if (process.argv[2] === 'serveur') {
  db.exec('DELETE FROM clients; DELETE FROM voyages; DELETE FROM ecritures; DELETE FROM devis; DELETE FROM devis_suivi; DELETE FROM indispos; DELETE FROM sqlite_sequence');
  const c = (...x) => db.prepare('INSERT INTO clients (nom, email, tel, pays, langue, notes) VALUES (?, ?, ?, ?, ?, ?)').run(...x);
  c('Claire Exemple', 'claire@example.com', '33600000001', 'France', 'fr', 'Aime la randonnée. Allergie aux arachides.'); c('John Example', 'john@example.com', '447700900001', 'Royaume-Uni', 'en', null); c('Familie Beispiel', 'beispiel@example.com', null, 'Allemagne', 'de', null); c('Giulia Esempio', null, '393000000001', 'Italie', 'it', null);
  const y = (...x) => db.prepare('INSERT INTO voyages (client_id, etape, titre, debut, fin, jours, personnes, relance_le, relances, relance_faite) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)').run(...x);
  y(1, 'confirme', 'RN7 : Tana → Tuléar', plus(12), plus(23), 12, 2, null, 0, null); y(2, 'devis', 'Côte Ouest et Tsingy', plus(160), plus(172), 13, 4, plus(-1), 1, plus(-8)); y(3, 'devis', 'Tana → Nosy Be', plus(20), plus(29), 10, 2, plus(2), 0, null); y(4, 'termine', 'Sud-Est : Manakara', plus(-19), plus(-10), 10, 3, null, 0, null);
  const e = (...x) => db.prepare('INSERT INTO ecritures (jour, sens, categorie, montant, ariary, taux, moyen, libelle, voyage_id, client_id, auteur) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)').run(...x);
  e(plus(-3), 'recette', 'acompte', 25000, null, null, 'Virement', null, 1, 1, 'Alexandre'); e(plus(-10), 'recette', 'solde', 70000, null, null, 'Espèces', null, 4, 4, 'Patrick'); e(plus(-12), 'depense', 'carburant', 7000, 350000, 5000, 'Espèces', 'plein à Fianarantsoa', 4, 4, 'Patrick'); e(plus(0), 'depense', 'entretien', 4500, 225000, 5000, 'Mobile Money', 'vidange', null, null, 'Patrick');
  await demander({ prenom: 'Sofia', contact: 'sofia@example.com', personnes: 2, debut: plus(15), fin: plus(24), jours: 10, itineraire: 'RN7 : Tana → Tuléar', message: 'Hola, ¿está disponible?', langue: 'es' });
  http.createServer(async (q, r) => {
    const corps = []; for await (const x of q) corps.push(x);
    const rep = await worker.fetch(new Request(H + q.url, { method: q.method, redirect: 'manual', headers: { ...Object.fromEntries(Object.entries(q.headers).filter(([k]) => ['content-type', 'sec-fetch-site'].includes(k))), cookie: `session=${cle}` }, body: corps.length ? Buffer.concat(corps) : undefined }), env);
    r.writeHead(rep.status, Object.fromEntries(rep.headers)); r.end(Buffer.from(await rep.arrayBuffer()));
  }).listen(8790, () => console.log('http://localhost:8790/admin'));
}
