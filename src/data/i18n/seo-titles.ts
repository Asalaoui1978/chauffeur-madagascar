// Titres <title> sur mesure pour les fiches du guide qui reçoivent des recherches Google
// (Search Console, déc. 2026). Sinon, le titre générique gd_title s'applique.
export const seoTitles: Record<string, Record<string, string>> = {
  fr: {
    'plateau-horombe': "Plateau de l'Horombe : la traversée de la RN7 entre Ihosy et l'Isalo",
    andavadoaka: 'Andavadoaka : lagons, village vezo et piste de la côte Ouest en 4x4',
    mahajanga: 'Mahajanga (Majunga) : que voir, Cirque Rouge et route depuis Tana',
    antananarivo: 'Que voir à Antananarivo (Tana) : Rova, Ambohimanga et conseils',
    isalo: "Parc national de l'Isalo : randonnées, Piscine naturelle et conseils",
    'allee-des-baobabs': 'Allée des Baobabs (Morondava) : meilleur moment, accès et conseils',
  },
  en: {
    isalo: 'Isalo National Park: hikes, Natural Pool and tips from a local driver-guide',
    'plateau-horombe': 'Horombe Plateau: crossing the RN7 between Ihosy and Isalo',
    'allee-des-baobabs': 'Avenue of the Baobabs (Morondava): best time, access and tips',
    mahajanga: 'Mahajanga (Majunga): what to see, Red Circus and road from Tana',
  },
};
