-- Avis des voyageurs déposés sur le site (base Cloudflare D1 « avis-tripack »)
CREATE TABLE IF NOT EXISTS avis (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  cree TEXT NOT NULL DEFAULT (datetime('now')),
  statut TEXT NOT NULL DEFAULT 'en_attente', -- en_attente | publie | refuse
  prenom TEXT NOT NULL,
  pays TEXT NOT NULL,
  voyage TEXT,
  mois TEXT,
  note INTEGER,
  texte TEXT NOT NULL,
  langue TEXT NOT NULL,
  ip_hash TEXT
);
CREATE INDEX IF NOT EXISTS avis_statut ON avis (statut, cree);

-- Réglages : admin_hash = empreinte SHA-256 de la clé de la page /admin/avis
CREATE TABLE IF NOT EXISTS config (cle TEXT PRIMARY KEY, valeur TEXT NOT NULL);

-- Lien de l'auteur avec le projet, affiché à côté du nom ('createur' = créateur du site)
-- ALTER TABLE avis ADD COLUMN mention TEXT;

-- Demandes de devis envoyées depuis la page Contact (effacées au bout de 12 mois)
CREATE TABLE IF NOT EXISTS devis (id INTEGER PRIMARY KEY AUTOINCREMENT, cree TEXT NOT NULL DEFAULT (datetime('now')), statut TEXT NOT NULL DEFAULT 'nouveau', -- nouveau | repondu | classe
  prenom TEXT NOT NULL, contact TEXT NOT NULL, personnes INTEGER, debut TEXT, fin TEXT, jours INTEGER, itineraire TEXT, message TEXT, langue TEXT NOT NULL, page TEXT, ip_hash TEXT, jeton TEXT);
CREATE INDEX IF NOT EXISTS devis_statut ON devis (statut, cree);

-- Compteur anonyme de visites et de clics (total par jour, page et origine)
CREATE TABLE IF NOT EXISTS compteur (jour TEXT NOT NULL, type TEXT NOT NULL, page TEXT NOT NULL, source TEXT NOT NULL, n INTEGER NOT NULL DEFAULT 1, PRIMARY KEY (jour, type, page, source));

-- Suivi d'une demande de devis : réponses envoyées, notes internes, prise en charge (effacé avec la demande)
CREATE TABLE IF NOT EXISTS devis_suivi (id INTEGER PRIMARY KEY AUTOINCREMENT, devis_id INTEGER NOT NULL, cree TEXT NOT NULL DEFAULT (datetime('now')),
  auteur TEXT NOT NULL, type TEXT NOT NULL, -- reponse | note | prise
  canal TEXT, texte TEXT); -- canal : whatsapp | email | autre
CREATE INDEX IF NOT EXISTS devis_suivi_devis ON devis_suivi (devis_id, cree);
-- type : aussi « message » (réponse envoyée sur le site) et « recu » (message du voyageur) ; canal « site »
-- Conversation privée du voyageur : /message/<jeton>
-- ALTER TABLE devis ADD COLUMN jeton TEXT;
CREATE UNIQUE INDEX IF NOT EXISTS devis_jeton ON devis (jeton);

-- Comptes de l'administration. Le mot de passe est transformé dans le navigateur (PBKDF2) : seule une empreinte salée arrive ici.
CREATE TABLE IF NOT EXISTS comptes (nom TEXT PRIMARY KEY, identifiant TEXT NOT NULL UNIQUE, chef INTEGER NOT NULL DEFAULT 0, sel TEXT NOT NULL, empreinte TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS sessions (empreinte TEXT PRIMARY KEY, nom TEXT NOT NULL, expire TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS invitations (empreinte TEXT PRIMARY KEY, nom TEXT NOT NULL, chef INTEGER NOT NULL DEFAULT 0, expire TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS essais (qui TEXT NOT NULL, cree TEXT NOT NULL DEFAULT (datetime('now')));
CREATE INDEX IF NOT EXISTS essais_qui ON essais (qui, cree);
-- config.admin_hash : ancien lien ?cle=..., supprimé dès qu'Alexandre a créé son compte

-- Photos jointes à un avis (réduites et débarrassées de leurs données GPS par le navigateur, JPEG en base64). Visibles seulement si l'avis est publié.
-- jeton : autorise l'ajout de photos juste après l'envoi de l'avis
-- ALTER TABLE avis ADD COLUMN jeton TEXT;
CREATE TABLE IF NOT EXISTS avis_photos (id INTEGER PRIMARY KEY AUTOINCREMENT, avis_id INTEGER NOT NULL, cree TEXT NOT NULL DEFAULT (datetime('now')), -- cree = date de l'accord du voyageur
  grande TEXT NOT NULL, mini TEXT NOT NULL, largeur INTEGER NOT NULL, hauteur INTEGER NOT NULL, octets INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS avis_photos_avis ON avis_photos (avis_id);
