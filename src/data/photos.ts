import wmLocal from './wm-local.json';
import { photosAlt } from './i18n/photos-alt';

// Photos d'illustration libres de droits (Wikimedia Commons, licences Creative Commons ou domaine public).
// Elles sont affichées directement depuis Wikimedia, avec le nom de l'auteur, comme l'exigent les licences.
// Pour mettre vos propres photos : déposez-les dans public/images/ et remplacez `file` par `src: '/images/...'`.

export type Photo = {
  file?: string; // nom exact du fichier sur Wikimedia Commons
  src?: string; // ou chemin d'une photo locale (prioritaire)
  author: string;
  alt: string;
};

export const photos: Record<string, Photo> = {
  // ——— Photos de Tripack (libres de droits, fournies par le propriétaire du site) ———
  'threepac-portrait': { src: '/images/threepac/threepac-portrait.jpg', author: '', alt: 'Patrick « Tripack », chauffeur-guide à Madagascar' },
  'pirogue-riviere': { src: '/images/threepac/pirogue-riviere.jpg', author: '', alt: 'Pirogue chargée de bois au bord d\'une rivière, dans la forêt' },
  'sportage-noir': { src: '/images/threepac/sportage-4x4-noir.jpg', author: '', alt: 'Le Kia Sportage 4x4 noir de Tripack, pare-buffle et phares longue portée, en pleine nature à Madagascar' },
  'coffre-sportage': { src: '/images/threepac/coffre-sportage.jpg', author: '', alt: 'Trois grandes valises dans le coffre du Kia Sportage de Tripack' },
  'allee-baobabs-pousse': { src: '/images/threepac/allee-baobabs-pousse.jpg', author: '', alt: "Pousse-pousse sur la piste de l'Allée des Baobabs, près de Morondava" },
  'pirogue-fleuve': { src: '/images/threepac/pirogue-fleuve.jpg', author: '', alt: 'Pirogue et vélo sur un large fleuve, vus depuis le bac' },
  'baobabs-amoureux': { src: '/images/threepac/baobabs-amoureux.jpg', author: '', alt: 'Les Baobabs amoureux, deux troncs enlacés près de Morondava' },
  anakao: { src: '/images/threepac/anakao-pirogues.jpg', author: '', alt: 'Pirogues à balancier des pêcheurs vezo sur la plage d\'Anakao' },
  'anakao-vezo': { src: '/images/threepac/anakao-vezo.jpg', author: '', alt: '« Anakao Vezo » peint sur un bateau tiré sur le sable, pirogues à l\'arrière' },
  'piste-sable-sud-ouest': { src: '/images/threepac/piste-sable-sud-ouest.jpg', author: '', alt: 'Piste de sable blanc dans le bush du Sud-Ouest, vue à travers le pare-brise' },
  'threepac-4x4': { src: '/images/threepac/threepac-4x4.jpg', author: '', alt: 'Le 4x4 de Tripack, prêt pour la route, au-dessus de Tana' },
  'interieur-vehicule': { src: '/images/threepac/interieur-4x4-propre.jpg', author: '', alt: "L'intérieur du véhicule de Tripack" },
  'tableau-de-bord': { src: '/images/threepac/tableau-de-bord.jpg', author: '', alt: 'Le poste de conduite de Tripack' },
  'piste-rouge': { src: '/images/threepac/piste-rouge.jpg', author: '', alt: "Piste de terre rouge dans le Sud de Madagascar" },
  'sifaka-danseur': { src: '/images/threepac/sifaka-danseur-piste-rouge.jpg', author: '', alt: 'Un sifaka traverse la piste rouge en dansant' },
  andasibe: { src: '/images/threepac/andasibe.jpg', author: '', alt: "Cascade et bassin dans la forêt humide d'Andasibe" },
  'sifaka-et-son-petit': { src: '/images/threepac/sifaka-et-son-petit.jpg', author: '', alt: 'Une maman sifaka et son petit dans la forêt sèche' },
  kirindy: { src: '/images/threepac/sifaka-et-son-petit.jpg', author: '', alt: 'Une maman sifaka et son petit dans la forêt sèche de l\'Ouest' },
  'microcebe': { src: '/images/threepac/microcebe-nuit.jpg', author: '', alt: 'Un microcèbe observé pendant une balade de nuit' },
  'lemurien-nuit': { src: '/images/threepac/lemurien-nuit.jpg', author: '', alt: 'Lémurien nocturne dans les branches' },
  'taxi-brousse': { src: '/images/threepac/taxi-brousse-fort-dauphin.jpg', author: '', alt: 'Taxi-brousse en partance pour Fort-Dauphin, dans le grand Sud' },
  'jardin-bord-de-mer': { src: '/images/threepac/jardin-bord-de-mer.jpg', author: '', alt: 'Jardin de plantes du Sud face à la mer' },
  'cote-vagues': { src: '/images/threepac/cote-vagues.jpg', author: '', alt: 'Côte sauvage et rouleaux de l\'océan' },
  'cabane-ocean': { src: '/images/threepac/cabane-ocean.jpg', author: '', alt: 'Bungalow face à l\'océan' },
  'jardin-baleine': { src: '/images/threepac/jardin-baleine-ocean.jpg', author: '', alt: 'Jardin de cactus et squelette de baleine face à la mer' },
  'baie-pirogues': { src: '/images/threepac/baie-pirogues.jpg', author: '', alt: 'Baie et village de pêcheurs avec ses pirogues' },
  'coucher-soleil': { src: '/images/threepac/coucher-soleil-mer.jpg', author: '', alt: 'Coucher de soleil sur la mer' },

  antananarivo: { file: 'Rova Manjakamiadana, Antananarivo Madagascar.jpg', author: 'Tsiterilalana', alt: 'Le palais de la Reine (Rova de Manjakamiadana), sur les hauteurs d\'Antananarivo' },
  ambatolampy: { file: 'Ambatolampy madagascar.JPG', author: 'Lemurbaby', alt: 'Les maisons d\'Ambatolampy au soleil rasant, sur les Hautes Terres' },
  'plateau-horombe': { file: 'Horombe plateau (4990810710).jpg', author: 'Paolo Crosetto', alt: 'Le plateau de l\'Horombe, vaste savane sous un ciel bleu' },
  ilakaka: { file: 'Madagascar, Nationale 7 (548576565).jpg', author: 'Jean-Louis Vandevivère', alt: 'La RN7 qui descend vers Ilakaka, la ville du saphir' },
  zombitse: { file: 'Hubbards sportive lemur 2.JPG', author: 'SurreyJohn', alt: 'Lépilémur de Hubbard entre deux troncs, dans le parc national Zombitse-Vohibasia' },
  ifaty: { file: 'Ifaty beach Madagascar.jpg', author: 'Bernard Gagnon', alt: 'Cocotiers et parasols de paille sur la plage de Mangily, près d\'Ifaty' },
  andavadoaka: { file: 'Pêche aux pieds des géants.jpg', author: 'Anai171', alt: 'Baobabs au bord de l\'eau, dans les environs d\'Andavadoaka' },
  morombe: { file: 'Three Brothers Baobab Andombiry Morombe Madagascar - panoramio.jpg', author: 'Hiroki Ogawa', alt: 'Les « Trois Frères », baobabs de la forêt d\'Andombiry, près de Morombe' },
  'belo-sur-tsiribihina': { file: 'Tsiribihina, near Belo sur Tsirihibina 17.JPG', author: 'Heinonlein', alt: 'Des 4x4 débarquent du bac sur la Tsiribihina, près de Belo-sur-Tsiribihina' },
  antsohihy: { file: 'Fisherman in Antsohihy, Madagascar.jpg', author: 'Kevin.szmir', alt: 'Bateau amarré au quai d\'Antsohihy' },
  ambanja: { file: 'AMBANJA.jpg', author: 'Claudia Rahary Soa', alt: 'Le panneau « Tiako Ambanja » (J\'aime Ambanja) à côté du pont, à l\'entrée de la ville' },
  'fort-dauphin': { file: 'The Port of Wrecks 01- Tolagnaro.jpg', author: 'Thelezifor', alt: 'L\'ancien port de Fort-Dauphin (Tôlanaro), la baie et les montagnes' },
  tmp0: { file: 'Andavadoaka 01.jpg', author: 'x', alt: 'x' },
  tmp1: { file: 'Andavadoaka 02.jpg', author: 'x', alt: 'x' },
  tmp2: { file: 'Andavadoaka 04.jpg', author: 'x', alt: 'x' },
  tmp3: { file: 'Andavadoaka 05.jpg', author: 'x', alt: 'x' },
  tmp4: { file: 'Andavadoaka 07.jpg', author: 'x', alt: 'x' },
  tmp5: { file: 'Andavadoaka 09.jpg', author: 'x', alt: 'x' },
  tmp6: { file: 'Andavadoaka 10.jpg', author: 'x', alt: 'x' },
  tmp7: { file: 'Baobab Forest Andavadoaka Madagascar - panoramio.jpg', author: 'x', alt: 'x' },
  tmp8: { file: 'Baobab taillé à Andavadoaka, région Atsimo-Andrefana, Madagascar.jpg', author: 'x', alt: 'x' },
  tmp9: { file: 'Paysage à Andavadoaka, Baobab et végétation xérophyte, région Atsimo-Andrefana, Madagascar.jpg', author: 'x', alt: 'x' },
  'belo-sur-mer': { file: 'Boutre, Belo sur Mer, Madagascar (25965101002).jpg', author: 'krishna naudin', alt: 'Boutre à la coque bleue, voilier traditionnel, au mouillage à Belo-sur-Mer' },
  'allee-des-baobabs': { file: 'Allée des baobabs Morondava Madagascar.jpg', author: 'Cactus0625', alt: "L'Allée des Baobabs au lever du jour, près de Morondava" },
  morondava: { file: 'Walking the Avenue of the Baobabs.jpg', author: 'Gavin Evans', alt: "Habitants marchant sur l'Allée des Baobabs à Morondava" },
  'tsingy-de-bemaraha': { file: 'Tsingy de Bemaraha, Madagascar.jpg', author: 'Cactus0625', alt: 'Les pics calcaires des Tsingy de Bemaraha' },
  'tsingy-circuit': { file: 'Circuit Andamozavaky, Tsingy de Bemaraha, Madagascar.jpg', author: 'Cactus0625', alt: 'Circuit Andamozavaky dans les Tsingy de Bemaraha' },
  isalo: { file: 'Isalo National Park 01.jpg', author: 'Bernard Gagnon', alt: "Les reliefs de grès du parc national de l'Isalo" },
  ambalavao: { file: 'Ring-tailed lemur (Lemur catta) in tree.jpg', author: 'Charles J. Sharp', alt: "Maki catta dans un arbre de la réserve d'Anja, près d'Ambalavao" },
  fianarantsoa: { file: 'Madagascar - rice terraces (2).jpg', author: 'Hardscarf', alt: 'Rizières en terrasses des Hautes Terres malgaches' },
  rizieres: { file: 'Madagascar - rice terraces.jpg', author: 'Hardscarf', alt: 'Rizières en terrasses au bord de la RN7, entre Ranomafana et l\'Isalo' },
  antsirabe: { file: 'Antsirabe pousse pousse.JPG', author: 'Lemurbaby', alt: 'Pousse-pousse dans les rues d\'Antsirabe' },
  ambositra: { file: 'Pousse-pousse Madagascar.jpg', author: 'Bernard Gagnon', alt: 'Pousse-pousse à Ambositra' },
  ranomafana: { file: 'Namorona River in Ranomafana National Park 2013 1.jpg', author: 'Smiley.toerist', alt: 'La rivière Namorona dans la forêt de Ranomafana' },
  'nosy-be': { file: 'Ampasipohy, Nosy Be, Madagascar, 2025-09-21, DD 17.jpg', author: 'Diego Delso', alt: "Plage d'Ampasipohy à Nosy Be" },
  'nosy-komba': { file: 'Nosy Komba, Madagascar, 2025-09-12, DD 48.jpg', author: 'Diego Delso', alt: 'Plage de Nosy Komba, au large de Nosy Be' },
  mahajanga: { file: 'The baobab, Mahajanga.jpg', author: 'Lukys', alt: 'Le vieux baobab en bord de mer, symbole de Mahajanga' },
  'cirque-rouge': { file: 'Le Cirque Rouge de Mahajanga.jpg', author: 'DavidBanken', alt: 'Le Cirque Rouge de Mahajanga' },
  ankarafantsika: { file: 'Lake Ravelobe, Ankarafantsika National Park, Madagascar.jpg', author: 'Frank Vassen', alt: "Le lac Ravelobe dans le parc national d'Ankarafantsika" },
  manakara: { file: 'Manakara Be - south.jpg', author: 'Hardscarf', alt: 'Le front de mer de Manakara' },
  'canal-des-pangalanes': { file: 'Nosy Varika - bridge (1).jpg', author: 'Hardscarf', alt: 'Le canal des Pangalanes près de Nosy Varika' },
  tulear: { file: 'Madagaskar Bucht von Toliara Küstensegler.JPG', author: 'voir Wikimedia Commons', alt: 'Voilier traditionnel dans la baie de Tuléar' },
  anakao: { file: 'Madagaskar Anako Beach Kinderauslegerboot.JPG', author: 'voir Wikimedia Commons', alt: "Pirogue à balancier sur la plage d'Anakao" },
  mananjary: { file: 'Canal des Pangalanes à Mananjary.jpg', author: 'voir Wikimedia Commons', alt: 'Le canal des Pangalanes à Mananjary' },
};

// Les photos Wikimedia sont copiées sur le site (public/images/wm, voir scripts/fetch-wikimedia.mjs) ;
// à défaut, elles sont chargées depuis Wikimedia.
const local = wmLocal as Record<string, string>;
export const photoUrl = (p: Photo, width = 1280) => {
  if (p.src) return p.src;
  const base = p.file ? local[p.file] : undefined;
  if (base) return `${base}-${width <= 900 ? 800 : 1600}.jpg`;
  return `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(p.file ?? '')}?width=${width}`;
};

export const photoPage = (p: Photo) =>
  p.file && !p.src ? `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(p.file.replace(/ /g, '_'))}` : undefined;

// Description de la photo dans la langue de la page (le français par défaut)
export const altFor = (key: string | undefined, lang: string) => {
  const p = key ? photos[key] : undefined;
  if (!p) return '';
  return lang === 'fr' ? p.alt : (photosAlt[key!] as Record<string, string> | undefined)?.[lang] ?? p.alt;
};

export const getPhoto = (key?: string) => (key ? photos[key] : undefined);

// Galerie : photos de Tripack, dans l'ordre d'affichage
export const galerie = ['threepac-portrait', 'threepac-4x4', 'sportage-noir', 'sifaka-danseur', 'piste-rouge', 'sifaka-et-son-petit', 'microcebe', 'lemurien-nuit', 'coucher-soleil', 'jardin-bord-de-mer', 'baie-pirogues', 'cabane-ocean', 'jardin-baleine', 'cote-vagues', 'taxi-brousse', 'tableau-de-bord', 'interieur-vehicule', 'allee-baobabs-pousse', 'baobabs-amoureux', 'pirogue-fleuve', 'pirogue-riviere', 'coffre-sportage', 'anakao', 'anakao-vezo', 'piste-sable-sud-ouest'];

export const videos = [
  { src: '/videos/sur-la-piste.mp4', poster: '/videos/sur-la-piste.jpg', titre: "La piste de sable d'Itampolo vers Anakao", vertical: true },
  { src: '/videos/marche-aux-zebus.mp4', poster: '/videos/marche-aux-zebus.jpg', titre: "Le marché aux zébus d'Ambalavao", vertical: true },
  { src: '/videos/piste-poussiere-4x4.mp4', poster: '/videos/piste-poussiere-4x4.jpg', titre: 'Dans la poussière, sur la piste de Morondava vers Bekopaka', vertical: false },
];
