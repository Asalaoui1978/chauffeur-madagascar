import type { Lang } from './index';

// Encadré de réservation en fin de fiche du guide.
export const ctaUi: Record<Lang, { h: (x: string) => string; p: string; btn: string; itin: string }> = {
  fr: { h: (x) => `Visitez ${x} avec Patrick, votre chauffeur-guide à Madagascar`, p: 'Location de 4x4 avec chauffeur dès 50 €/jour (hors carburant et péages). Patrick construit avec vous un itinéraire sur mesure et vous répond vite sur WhatsApp.', btn: 'Demander mon itinéraire personnalisé', itin: 'Voir les circuits' },
  en: { h: (x) => `Visit ${x} with Patrick, your driver-guide in Madagascar`, p: '4x4 with an English-speaking driver from €50/day (excluding fuel and tolls). Patrick builds a tailor-made itinerary with you and replies quickly on WhatsApp.', btn: 'Ask for my personalised itinerary', itin: 'See the itineraries' },
  de: { h: (x) => `${x} mit Patrick entdecken, Ihrem Fahrer und Guide in Madagaskar`, p: '4x4 mit englischsprachigem Fahrer ab 50 €/Tag (ohne Kraftstoff und Mautgebühren). Patrick plant mit Ihnen eine individuelle Route und antwortet schnell per WhatsApp.', btn: 'Meine individuelle Route anfragen', itin: 'Routen ansehen' },
  it: { h: (x) => `Visitate ${x} con Patrick, il vostro autista-guida in Madagascar`, p: 'Noleggio 4x4 con autista da 50 €/giorno (carburante e pedaggi esclusi). Patrick costruisce con voi un itinerario su misura e risponde in fretta su WhatsApp.', btn: 'Chiedere il mio itinerario personalizzato', itin: 'Vedere i circuiti' },
  es: { h: (x) => `Visite ${x} con Patrick, su chófer-guía en Madagascar`, p: 'Alquiler de 4x4 con chófer desde 50 €/día (sin combustible ni peajes). Patrick prepara con usted un itinerario a medida y responde rápido por WhatsApp.', btn: 'Pedir mi itinerario personalizado', itin: 'Ver los circuitos' },
};
