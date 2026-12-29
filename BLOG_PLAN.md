# Plan éditorial du blog – 13 mois (nov. 2026 → nov. 2027)

Objectif : un article utile par mois, publié en 5 langues (français, anglais, allemand, italien, espagnol), pour faire monter chauffeurmadagascar.com sur Google.
Chaque article cible une requête que tapent les voyageurs, renvoie vers les pages itinéraires et mini-guide, et se termine par un appel à contacter Tripack.

Règles d'écriture (pour chaque article) :
- 900 à 1 400 mots, à la première personne (Patrick « Tripack », chauffeur-guide depuis 20 ans), ton chaleureux et concret.
- Un titre H1 avec le mot-clé principal, des intertitres H2, des listes courtes.
- Au moins 4 liens internes (itinéraires, fiches du mini-guide, infos pratiques, contact).
- Aucun chiffre inventé : prix, horaires, règles de visa, dates d'ouverture des parcs sont indiqués comme « à vérifier » ou appuyés sur une source récente.
- Fichier : `src/pages/blog/<slug>.md` avec le frontmatter :
  `layout: ../../layouts/Article.astro`, `title`, `description` (≈ 155 caractères), `date: "AAAA-MM-JJ"` (entre guillemets), `photo` (clé de `src/data/photos.ts`), `keywords` (liste).
- Traductions OBLIGATOIRES, même nom de fichier (slug français) dans `src/pages/en/blog/`, `src/pages/de/blog/`, `src/pages/it/blog/`, `src/pages/es/blog/`, avec `layout: ../../../layouts/Article.astro`, même `date` et même `photo`. Titre, description et mots-clés traduits et adaptés aux recherches de chaque langue (ex. « private driver Madagascar », « autista Madagascar », « chófer Madagascar », « Privatfahrer Madagaskar »). En allemand, vouvoiement (Sie) et préciser que Patrick répond en anglais ou en français (il ne parle pas allemand).
- Dans les traductions, les liens internes sont préfixés par la langue : `/en/itineraires/...`, `/de/guide/...`, `/it/guide/...`, `/es/contact/`. Les noms de chemin restent en français.
- Statut « prêt (drafts/blog/) » : l'article est déjà écrit dans `drafts/blog/{fr,en,de,it,es}/<slug>.md`. Ne le réécris pas : déplace les 5 fichiers vers `src/pages/blog/` et `src/pages/{en,de,it,es}/blog/`, mets la date du jour de publication, vérifie les faits (horaires, saisons) et corrige seulement ce qui a changé.
- Les 5 versions doivent être publiées ensemble (les balises hreflang supposent que les 5 existent).
- Pages à fort potentiel à citer dans chaque article quand c'est pertinent : `/que-voir/` (que voir à Madagascar) et `/carte/` (carte de Madagascar).
- Pages ville à citer quand c'est pertinent : `/chauffeur/antananarivo/`, `/chauffeur/aeroport-ivato/`, `/chauffeur/nosy-be/`, `/chauffeur/morondava/`, `/chauffeur/tulear/` (préfixées par la langue dans les traductions).

| # | Mois | Statut | Titre | Mot-clé principal | Photo | Liens internes clés |
|---|------|--------|-------|-------------------|-------|---------------------|
| 1 | nov. 2026 | publié | Combien coûte un chauffeur à Madagascar ? Prix et ce qui est inclus | prix chauffeur Madagascar | threepac-4x4 | /contact/, /itineraires/ |
| 2 | nov. 2026 | publié | La RN7 en 10 jours : l'itinéraire idéal de Tana à Tuléar avec chauffeur | RN7 itinéraire 10 jours | isalo | /itineraires/rn7-tana-tulear/ |
| 3 | déc. 2026 | publié | Anakao : le village vezo où finir la RN7 en beauté | Anakao | anakao | /guide/anakao/, /guide/ifaty/, /chauffeur/tulear/, /itineraires/rn7-tana-tulear/ |
| 4 | déc. 2026 | publié | Quand partir à Madagascar ? Le climat mois par mois, région par région | quand partir à Madagascar | coucher-soleil | /infos-pratiques/, les 4 itinéraires |
| 5 | janv. 2027 | à publier | Madagascar est-il dangereux ? Sécurité sur les routes et conseils d'un chauffeur | Madagascar sécurité / Madagascar dangereux (490 rech./mois FR, 1 400 UK, 460 DE). Sources officielles obligatoires (France Diplomatie, EDA) | tableau-de-bord | /infos-pratiques/, /tripack/, /guide/fort-dauphin/ |
| 6 | déc. 2026 | publié | Lémuriens de Madagascar : où les voir, route par route | lémuriens Madagascar (2 400 rech./mois FR, 1 000 UK, 880 DE) | ambalavao | /guide/ranomafana/, /guide/ambalavao/, /guide/kirindy/, /guide/ankarafantsika/ |
| 7 | févr. 2027 | à publier | Tsingy de Bemaraha : comment y aller, quand, et combien de jours prévoir | Tsingy de Bemaraha accès | tsingy-de-bemaraha | /guide/tsingy-de-bemaraha/, /itineraires/cote-ouest-tsingy/ |
| 8 | mars 2027 | à publier | Louer une voiture seul ou avec chauffeur à Madagascar : que choisir ? | location voiture Madagascar sans chauffeur | piste-rouge | /contact/, /infos-pratiques/ |
| 9 | avr. 2027 | à publier | Allée des Baobabs : meilleur moment, conseils photo et accès depuis Morondava | allée des baobabs Morondava | allee-des-baobabs | /guide/allee-des-baobabs/, /guide/morondava/, /guide/kirindy/ |
| 10 | mai 2027 | à publier | Que voir à Madagascar en 2 semaines : 3 itinéraires testés par un chauffeur | Madagascar 2 semaines itinéraire | sifaka-danseur | les 4 itinéraires |
| 11 | juin 2027 | à publier | De Tana à Nosy Be par la route : carnet de voyage sur la RN4 et la RN6 | Tana Nosy Be par la route | nosy-be | /itineraires/tana-nosy-be/, /guide/mahajanga/ |
| 12 | déc. 2026 | publié | Prix d'un voyage à Madagascar : le budget poste par poste (slug prix-voyage-madagascar) | prix voyage Madagascar (260 rech./mois FR) | taxi-brousse | /chauffeur/, /contact/, /blog/prix-chauffeur-madagascar/ |
| 17 | juil. 2027 | à publier | Voyager seul à Madagascar : chauffeur, budget, sécurité et rencontres (slug voyager-seul-madagascar) | voyager seul à Madagascar / solo travel Madagascar. Sources officielles obligatoires pour la sécurité ; ne rien promettre sur la disponibilité d'autres voyageurs | piste-rouge | /partager-chauffeur/, /blog/prix-voyage-madagascar/, /contact/, /itineraires/rn7-tana-tulear/ |
| 13 | août 2027 | à publier | Canal des Pangalanes et train FCE : le Sud-Est authentique de Madagascar | canal des Pangalanes | canal-des-pangalanes | /itineraires/sud-est-manakara-pangalanes/, /guide/manakara/ |
| 14 | sept. 2027 | à publier | Belo-sur-Mer, le village des goélettes : pourquoi s'y arrêter sur la côte Ouest | Belo-sur-Mer | jardin-bord-de-mer | /guide/belo-sur-mer/, visitbelosurmer.com |
| 15 | oct. 2027 | à publier | Visa pour Madagascar : prix, durée et démarches | visa Madagascar (880 rech./mois FR). Site officiel obligatoire | baie-pirogues | /infos-pratiques/, /chauffeur/aeroport-ivato/ |
| 16 | déc. 2026 | publié | Distances et temps de route à Madagascar (slug distances-temps-de-route-madagascar), à mettre à jour avec Patrick tous les 1 à 2 mois (champ updated) | distance Madagascar | piste-rouge | /chauffeur/, /itineraires/, /contact/ |

(Ordre revu le 22/12/2026 d'après les volumes de recherche OpenSEO : les sujets les plus cherchés passent en premier.)
