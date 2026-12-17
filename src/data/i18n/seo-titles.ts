// Titres <title> sur mesure pour les fiches du guide qui reçoivent des recherches Google
// (Search Console, déc. 2026). Sinon, le titre générique gd_title s'applique.
export const seoTitles: Record<string, Record<string, string>> = {
  fr: {
    'plateau-horombe': "Plateau de l'Horombe : traversée de la RN7, d'Ihosy à l'Isalo",
    andavadoaka: 'Andavadoaka : lagons, village vezo et piste côte Ouest en 4x4',
    mahajanga: 'Mahajanga (Majunga) : que voir, Cirque Rouge et route depuis Tana',
    antananarivo: 'Que voir à Antananarivo (Tana) : Rova, Ambohimanga et conseils',
    isalo: "Parc de l'Isalo : randonnées, Piscine naturelle et conseils",
    'allee-des-baobabs': 'Allée des Baobabs (Morondava) : meilleur moment, accès, conseils',
    'itin:cote-ouest-tsingy': 'Côte Ouest et Tsingy en 4x4 : Tuléar, Belo-sur-Mer, Morondava',
  },
  en: {
    isalo: 'Isalo National Park: hikes, Natural Pool and local tips',
    'plateau-horombe': 'Horombe Plateau: crossing the RN7 between Ihosy and Isalo',
    'allee-des-baobabs': 'Avenue of the Baobabs (Morondava): best time, access and tips',
    'itin:cote-ouest-tsingy': 'West Coast & Tsingy by 4x4: Tulear, Belo-sur-Mer, Morondava',
    mahajanga: 'Mahajanga (Majunga): what to see, Red Circus and road from Tana',
  },
  // Itinéraires (clé « itin: » + slug)
  de: {
    'itin:cote-ouest-tsingy': 'Westküste & Tsingy im 4x4: Tulear, Belo-sur-Mer, Morondava',
    'itin:sud-est-manakara-pangalanes': 'Südosten Madagaskars: Ranomafana, Mananjary, Manakara',
  },
  es: { 'itin:cote-ouest-tsingy': 'Costa Oeste y Tsingy en 4x4: Tulear, Belo-sur-Mer, Morondava' },
  it: { 'itin:cote-ouest-tsingy': 'Costa Ovest e Tsingy in 4x4: Tulear, Belo-sur-Mer, Morondava' },
};
