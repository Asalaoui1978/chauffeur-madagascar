import type { Lang } from '../i18n';

// Hôtels où Patrick dépose ses voyageurs (liste fournie par lui, 21/12/2026).
// Descriptions factuelles vérifiées : Petit Futé, Lonely Planet, Madacamp, Expedia/Booking.
// lieu = slug de la fiche du guide (absent si la ville n'a pas de fiche).
export interface Hotel { nom: string; ville: string; lieu?: string; d: Record<Lang, string> }

export const hotels: Hotel[] = [
  { nom: 'Valiha Hotel', ville: 'Antananarivo', lieu: 'antananarivo', d: {
    fr: 'Dans le quartier d’Antanimena, avec restaurant et parking.',
    en: 'In the Antanimena district, with a restaurant and parking.',
    de: 'Im Viertel Antanimena, mit Restaurant und Parkplatz.',
    it: 'Nel quartiere di Antanimena, con ristorante e parcheggio.',
    es: 'En el barrio de Antanimena, con restaurante y aparcamiento.' } },
  { nom: 'La Résidence Mahasoa', ville: 'Antsirabe', lieu: 'antsirabe', d: {
    fr: 'Petite adresse de 6 chambres à Antsenakely, avec bar et parking.',
    en: 'A small 6-room place in Antsenakely, with a bar and parking.',
    de: 'Kleines Haus mit 6 Zimmern in Antsenakely, mit Bar und Parkplatz.',
    it: 'Piccola struttura di 6 camere ad Antsenakely, con bar e parcheggio.',
    es: 'Pequeño alojamiento de 6 habitaciones en Antsenakely, con bar y aparcamiento.' } },
  { nom: 'L’Artisan Hotel', ville: 'Ambositra', lieu: 'ambositra', d: {
    fr: 'Dans une rue calme du centre, avec un restaurant.',
    en: 'On a quiet street in the centre, with a restaurant.',
    de: 'In einer ruhigen Straße im Zentrum, mit Restaurant.',
    it: 'In una via tranquilla del centro, con ristorante.',
    es: 'En una calle tranquila del centro, con restaurante.' } },
  { nom: 'Chez Alice', ville: 'Ranohira (Isalo)', lieu: 'isalo', d: {
    fr: 'Bungalows colorés et camping, un peu à l’écart de Ranohira.',
    en: 'Colourful bungalows and a campsite, just outside Ranohira.',
    de: 'Bunte Bungalows und Campingplatz, etwas außerhalb von Ranohira.',
    it: 'Bungalow colorati e campeggio, poco fuori Ranohira.',
    es: 'Bungalós de colores y camping, a las afueras de Ranohira.' } },
  { nom: 'Ecolodge d’Isalo', ville: 'Ranohira (Isalo)', lieu: 'isalo', d: {
    fr: 'Chambres avec vue sur le jardin ou la montagne, et restaurant sur place.',
    en: 'Rooms with garden or mountain views, and a restaurant on site.',
    de: 'Zimmer mit Garten- oder Bergblick und Restaurant im Haus.',
    it: 'Camere con vista sul giardino o sulle montagne e ristorante interno.',
    es: 'Habitaciones con vistas al jardín o a la montaña y restaurante propio.' } },
  { nom: 'Kily House', ville: 'Morondava', lieu: 'morondava', d: {
    fr: 'Maison d’hôtes de 6 chambres à Nosy Kely, à quelques minutes à pied de la plage.',
    en: 'A 6-room guesthouse in Nosy Kely, a few minutes’ walk from the beach.',
    de: 'Gästehaus mit 6 Zimmern in Nosy Kely, wenige Gehminuten vom Strand.',
    it: 'Guesthouse di 6 camere a Nosy Kely, a pochi minuti a piedi dalla spiaggia.',
    es: 'Casa de huéspedes de 6 habitaciones en Nosy Kely, a pocos minutos a pie de la playa.' } },
  { nom: 'Hôtel du Menabe', ville: 'Belo-sur-Tsiribihina', lieu: 'belo-sur-tsiribihina', d: {
    fr: 'Au centre, dans un ancien bâtiment colonial coloré : une étape simple sur la route des Tsingy.',
    en: 'In the centre, in a colourful old colonial building: a simple stop on the way to the Tsingy.',
    de: 'Im Zentrum, in einem bunten alten Kolonialgebäude: ein einfacher Stopp auf dem Weg zu den Tsingy.',
    it: 'In centro, in un vecchio edificio coloniale colorato: una tappa semplice sulla strada per gli Tsingy.',
    es: 'En el centro, en un antiguo edificio colonial de colores: una parada sencilla camino de los Tsingy.' } },
  { nom: 'Tanankoay', ville: 'Bekopaka (Tsingy)', lieu: 'tsingy-de-bemaraha', d: {
    fr: 'Bungalows et restaurant à 900 m de Bekopaka, sur la route des Grands Tsingy.',
    en: 'Bungalows and a restaurant 900 m from Bekopaka, on the road to the Grands Tsingy.',
    de: 'Bungalows und Restaurant 900 m von Bekopaka, an der Straße zu den Grands Tsingy.',
    it: 'Bungalow e ristorante a 900 m da Bekopaka, sulla strada dei Grands Tsingy.',
    es: 'Bungalós y restaurante a 900 m de Bekopaka, en la carretera de los Grands Tsingy.' } },
  { nom: 'Vahiny Lodge', ville: 'Mananjary', lieu: 'mananjary', d: {
    fr: 'Bungalows, restaurant et plantation d’épices.',
    en: 'Bungalows, a restaurant and a spice plantation.',
    de: 'Bungalows, Restaurant und Gewürzplantage.',
    it: 'Bungalow, ristorante e piantagione di spezie.',
    es: 'Bungalós, restaurante y plantación de especias.' } },
  { nom: 'Hôtel Parthenay', ville: 'Manakara', lieu: 'manakara', d: {
    fr: 'Chambres climatisées avec vue sur le jardin, à 2 km de la gare.',
    en: 'Air-conditioned rooms with garden views, 2 km from the railway station.',
    de: 'Klimatisierte Zimmer mit Gartenblick, 2 km vom Bahnhof.',
    it: 'Camere climatizzate con vista sul giardino, a 2 km dalla stazione.',
    es: 'Habitaciones climatizadas con vistas al jardín, a 2 km de la estación.' } },
  { nom: 'La Croix du Sud', ville: 'Fort-Dauphin', lieu: 'fort-dauphin', d: {
    fr: 'Au centre-ville, 32 chambres autour d’un jardin intérieur.',
    en: 'In the town centre, 32 rooms around an inner garden.',
    de: 'Im Stadtzentrum, 32 Zimmer rund um einen Innengarten.',
    it: 'In centro città, 32 camere intorno a un giardino interno.',
    es: 'En el centro, 32 habitaciones alrededor de un jardín interior.' } },
];

export const hotelsUi: Record<Lang, { nav: string; title: string; desc: string; h1: string; intro: string; note: string; guide: string; sleep: string; all: string; cta: string; ctaBtn: string }> = {
  fr: { nav: 'Hôtels recommandés', title: 'Hôtels à Madagascar recommandés par Tripack', desc: 'Où dormir à Madagascar pendant un circuit avec chauffeur : les hôtels où Patrick dépose ses voyageurs, de Tana à Isalo, Morondava et aux Tsingy.', h1: 'Mes hôtels à Madagascar', intro: 'Voici les adresses où je dépose mes voyageurs, étape par étape, de Tana aux Tsingy et jusqu’à la côte Est.', note: 'Les tarifs et les disponibilités changent selon la saison : demandez-les à l’hôtel avant de réserver. L’hébergement des voyageurs n’est pas compris dans le tarif du chauffeur.', guide: 'Que voir sur place', sleep: 'Où dormir', all: 'Voir tous mes hôtels', cta: 'Dites-moi vos dates et votre budget : je vous propose un itinéraire avec les bonnes étapes.', ctaBtn: 'Demander un devis' },
  en: { nav: 'Recommended hotels', title: 'Hotels in Madagascar recommended by Tripack', desc: 'Where to stay in Madagascar on a tour with a driver: the hotels where Patrick takes his travellers, from Tana to Isalo, Morondava and the Tsingy.', h1: 'My hotels in Madagascar', intro: 'These are the places where I take my travellers, stop by stop, from Tana to the Tsingy and over to the East coast.', note: 'Rates and availability change with the season: check with the hotel before booking. Travellers’ accommodation is not included in the driver’s rate.', guide: 'What to see there', sleep: 'Where to stay', all: 'See all my hotels', cta: 'Tell me your dates and budget and I will suggest an itinerary with the right stops.', ctaBtn: 'Request a quote' },
  de: { nav: 'Empfohlene Hotels', title: 'Hotels in Madagaskar, empfohlen von Tripack', desc: 'Übernachten in Madagaskar auf einer Rundreise mit Fahrer: die Hotels, zu denen Patrick seine Gäste bringt, von Tana bis Isalo, Morondava und zu den Tsingy.', h1: 'Meine Hotels in Madagaskar', intro: 'Hierher bringe ich meine Gäste, Etappe für Etappe, von Tana bis zu den Tsingy und zur Ostküste.', note: 'Preise und Verfügbarkeit ändern sich je nach Saison: Fragen Sie vor der Buchung im Hotel nach. Die Unterkunft der Reisenden ist nicht im Fahrerpreis enthalten.', guide: 'Sehenswertes vor Ort', sleep: 'Übernachten', all: 'Alle meine Hotels ansehen', cta: 'Nennen Sie mir Ihre Reisedaten und Ihr Budget: Ich schlage Ihnen eine Route mit passenden Etappen vor. Patrick antwortet auf Englisch oder Französisch.', ctaBtn: 'Angebot anfragen' },
  it: { nav: 'Hotel consigliati', title: 'Hotel in Madagascar consigliati da Tripack', desc: 'Dove dormire in Madagascar durante un tour con autista: gli hotel dove Patrick porta i suoi viaggiatori, da Tana a Isalo, Morondava e agli Tsingy.', h1: 'I miei hotel in Madagascar', intro: 'Ecco dove porto i miei viaggiatori, tappa dopo tappa, da Tana agli Tsingy e fino alla costa Est.', note: 'Tariffe e disponibilità cambiano con la stagione: chiedete all’hotel prima di prenotare. L’alloggio dei viaggiatori non è compreso nella tariffa dell’autista.', guide: 'Cosa vedere sul posto', sleep: 'Dove dormire', all: 'Vedi tutti i miei hotel', cta: 'Ditemi le date e il budget: vi propongo un itinerario con le tappe giuste. Patrick risponde in inglese o in francese.', ctaBtn: 'Richiedi un preventivo' },
  es: { nav: 'Hoteles recomendados', title: 'Hoteles en Madagascar recomendados por Tripack', desc: 'Dónde dormir en Madagascar durante un circuito con chófer: los hoteles donde Patrick lleva a sus viajeros, de Tana a Isalo, Morondava y los Tsingy.', h1: 'Mis hoteles en Madagascar', intro: 'Aquí llevo a mis viajeros, etapa por etapa, de Tana a los Tsingy y hasta la costa Este.', note: 'Las tarifas y la disponibilidad cambian según la temporada: consulte al hotel antes de reservar. El alojamiento de los viajeros no está incluido en la tarifa del chófer.', guide: 'Qué ver allí', sleep: 'Dónde dormir', all: 'Ver todos mis hoteles', cta: 'Dígame sus fechas y su presupuesto y le propongo un itinerario con las etapas adecuadas. Patrick responde en inglés o en francés.', ctaBtn: 'Pedir presupuesto' },
};
