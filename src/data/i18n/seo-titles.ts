// Titres <title> sur mesure pour les fiches du guide qui reçoivent des recherches Google
// (Search Console, déc. 2026). Sinon, le titre générique gd_title s'applique.
export const seoTitles: Record<string, Record<string, string>> = {
  fr: {
    andavadoaka: "Andavadoaka : que voir, baobabs, lagon et comment y aller",
    'plateau-horombe': "Plateau de l'Horombe (Ihorombe) : RN7, d'Ihosy à l'Isalo",
    mahajanga: 'Mahajanga (Majunga) : que voir, Cirque Rouge et route depuis Tana',
    antananarivo: 'Que voir à Antananarivo (Tana) : Rova, Ambohimanga et conseils',
    isalo: "Parc de l'Isalo : randonnées, Piscine naturelle et conseils",
    'allee-des-baobabs': 'Allée des Baobabs (Morondava) : meilleur moment, accès, conseils',
    'itin:cote-ouest-tsingy': 'Côte Ouest et Tsingy en 4x4 : Tuléar, Belo-sur-Mer, Morondava',
  },
  en: {
    andavadoaka: "Andavadoaka, Madagascar: things to do and how to get there",
    'plateau-horombe': "Horombe Plateau (Ihorombe): RN7 from Ihosy to Isalo",
    isalo: 'Isalo National Park: hikes, Natural Pool and local tips',
    'allee-des-baobabs': 'Avenue of the Baobabs (Morondava): best time, access and tips',
    'itin:cote-ouest-tsingy': 'West Coast & Tsingy by 4x4: Tulear, Belo-sur-Mer, Morondava',
    mahajanga: 'Mahajanga (Majunga): what to see, Red Circus and road from Tana',
  },
  // Itinéraires (clé « itin: » + slug)
  de: {
    andavadoaka: "Andavadoaka, Madagaskar: Baobabs, Lagune und Anreise",
    'plateau-horombe': "Horombe-Plateau (Ihorombe): RN7 von Ihosy zum Isalo",
    'itin:cote-ouest-tsingy': 'Westküste & Tsingy im 4x4: Tulear, Belo-sur-Mer, Morondava',
    'itin:sud-est-manakara-pangalanes': 'Südosten Madagaskars: Ranomafana, Mananjary, Manakara',
  },
  es: {
    andavadoaka: "Andavadoaka, Madagascar: qué ver y cómo llegar",
    'plateau-horombe': "Meseta del Horombe (Ihorombe): RN7 de Ihosy al Isalo", 'itin:cote-ouest-tsingy': 'Costa Oeste y Tsingy en 4x4: Tulear, Belo-sur-Mer, Morondava' },
  it: {
    andavadoaka: "Andavadoaka, Madagascar: cosa vedere e come arrivare",
    'plateau-horombe': "Altopiano dell'Horombe (Ihorombe): RN7 da Ihosy all'Isalo", 'itin:cote-ouest-tsingy': 'Costa Ovest e Tsingy in 4x4: Tulear, Belo-sur-Mer, Morondava' },
};
