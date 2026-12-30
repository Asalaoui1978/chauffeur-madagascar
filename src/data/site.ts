// Réglages généraux du site : à compléter ici, tout le site se met à jour.
export const site = {
  name: 'Chauffeur Madagascar',
  tagline: 'Votre chauffeur-guide sur les routes de Madagascar',
  driver: 'Tripack',
  driverRealName: 'Patrick',
  url: 'https://chauffeurmadagascar.com',
  whatsapp: '261347090909',
  phoneDisplay: '+261 34 70 909 09',
  facebookName: 'Tripack Patty Andriamalala',
  // [À COMPLÉTER] remplacer par l'adresse exacte du profil (ex. https://www.facebook.com/xxxx)
  facebook: 'https://www.facebook.com/share/14uCRcZVfkL/',
  email: '', // [À COMPLÉTER] e-mail (laisser vide pour le masquer)
  languages: ["mg", "fr", "en"], // codes de langue (schema.org knowsLanguage)
  tarifJour: 70, // € par jour, chauffeur + véhicule, hors carburant et péages (70 € depuis le 30 déc. 2026, 50 € avant)
  vehicle: 'Kia Sportage 4x4', // quatre roues motrices, climatisé, 5 places (confirmé nov. 2026)
  beloSurMerSite: 'https://visitbelosurmer.com/',
};

export const whatsappLink = (message = 'Bonjour Tripack, je prépare un voyage à Madagascar et je voudrais un devis.') =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;

// Offre « chauffeur + 4x4 à la journée » pour les données structurées (schema.org)
export const dayOffer = {
  '@type': 'Offer',
  price: String(site.tarifJour),
  priceCurrency: 'EUR',
  availability: 'https://schema.org/InStock',
  priceSpecification: { '@type': 'UnitPriceSpecification', price: site.tarifJour, priceCurrency: 'EUR', unitCode: 'DAY', referenceQuantity: { '@type': 'QuantitativeValue', value: 1, unitCode: 'DAY' } },
  description: 'Private driver-guide with air-conditioned Kia Sportage 4x4 (up to 4 passengers), per day, excluding fuel and tolls',
};
