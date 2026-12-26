import type { Lang } from './index';

// Encadré court de l'offre, en haut des fiches du guide et des articles (OffreBar.astro).
export const offreUi: Record<Lang, { titre: string; detail: string; btn: string; alt: string }> = {
  fr: { titre: 'Avec Patrick, chauffeur-guide', detail: '50 €/jour, 4x4 et chauffeur, 1 à 4 personnes. Carburant et péages en plus.', btn: 'Devis sur WhatsApp', alt: 'Patrick, chauffeur-guide à Madagascar' },
  en: { titre: 'With Patrick, English-speaking driver-guide', detail: '€50/day for the 4x4 and driver, 1 to 4 people. Fuel and tolls extra.', btn: 'Quote on WhatsApp', alt: 'Patrick, driver-guide in Madagascar' },
  de: { titre: 'Mit Patrick, Fahrer und Guide', detail: '50 €/Tag für 4x4 und Fahrer, 1 bis 4 Personen, zzgl. Kraftstoff und Maut. Patrick spricht Englisch und Französisch.', btn: 'Angebot per WhatsApp', alt: 'Patrick, Fahrer und Guide in Madagaskar' },
  it: { titre: 'Con Patrick, autista-guida', detail: '50 €/giorno per 4x4 e autista, da 1 a 4 persone. Carburante e pedaggi esclusi. Patrick parla inglese e francese.', btn: 'Preventivo su WhatsApp', alt: 'Patrick, autista-guida in Madagascar' },
  es: { titre: 'Con Patrick, chófer-guía', detail: '50 €/día por el 4x4 y el chófer, de 1 a 4 personas. Combustible y peajes aparte. Patrick habla inglés y francés.', btn: 'Presupuesto por WhatsApp', alt: 'Patrick, chófer-guía en Madagascar' },
};
