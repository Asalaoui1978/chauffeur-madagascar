import type { Lang } from './index';

// Réponse courte en haut des pages de vente (lisible d'un coup d'œil, et reprise par les moteurs et l'IA). Clé = slug de la ville, ou 'chauffeur' / 'itineraires'.
export const distancesLien: Record<Lang, string> = {
  fr: 'Distances, temps de route et état des routes à Madagascar', en: 'Madagascar distances, driving times and road conditions', de: 'Entfernungen, Fahrzeiten und Straßenzustand in Madagaskar',
  it: 'Distanze, tempi di guida e stato delle strade in Madagascar', es: 'Distancias, tiempos y estado de las carreteras en Madagascar',
};
export const reponses: Record<string, Record<Lang, string>> = {
  chauffeur: {
    fr: 'Une voiture avec chauffeur à Madagascar coûte 50 € par jour avec Tripack : 4x4 climatisé et chauffeur, pour 1 à 4 personnes, hors carburant et péages. Un circuit de 10 jours revient à 500 €, soit 125 € par personne à quatre.',
    en: 'A car with driver in Madagascar costs €50 per day with Tripack: air-conditioned 4x4 and driver, for 1 to 4 people, excluding fuel and tolls. A 10-day tour comes to €500, or €125 each for a group of four.',
    de: 'Ein Auto mit Fahrer in Madagaskar kostet bei Tripack 50 € pro Tag: klimatisierter 4x4 und Fahrer für 1 bis 4 Personen, ohne Kraftstoff und Maut. Eine Rundreise von 10 Tagen kostet 500 €, zu viert also 125 € pro Person.',
    it: 'Un’auto con autista in Madagascar costa 50 € al giorno con Tripack: 4x4 climatizzato e autista, per 1-4 persone, carburante e pedaggi esclusi. Un tour di 10 giorni costa 500 €, cioè 125 € a persona in quattro.',
    es: 'Un coche con chófer en Madagascar cuesta 50 € al día con Tripack: 4x4 climatizado y chófer, para 1 a 4 personas, sin combustible ni peajes. Un circuito de 10 días sale por 500 €, es decir, 125 € por persona entre cuatro.',
  },
  antananarivo: {
    fr: 'Une voiture avec chauffeur à Antananarivo coûte 50 € par jour pour 1 à 4 personnes, hors carburant et péages. Patrick vous accueille à l’aéroport d’Ivato et parle français, anglais et malgache.',
    en: 'A car with driver in Antananarivo costs €50 per day for 1 to 4 people, excluding fuel and tolls. Patrick meets you at Ivato airport and speaks English, French and Malagasy.',
    de: 'Ein Auto mit Fahrer in Antananarivo kostet 50 € pro Tag für 1 bis 4 Personen, ohne Kraftstoff und Maut. Patrick holt Sie am Flughafen Ivato ab und spricht Englisch, Französisch und Madagassisch.',
    it: 'Un’auto con autista ad Antananarivo costa 50 € al giorno per 1-4 persone, carburante e pedaggi esclusi. Patrick vi accoglie all’aeroporto di Ivato e parla inglese, francese e malgascio.',
    es: 'Un coche con chófer en Antananarivo cuesta 50 € al día para 1 a 4 personas, sin combustible ni peajes. Patrick le recibe en el aeropuerto de Ivato y habla inglés, francés y malgache.',
  },
  'aeroport-ivato': {
    fr: 'L’aéroport d’Ivato est à environ 15 km du centre d’Antananarivo : comptez de 30 minutes à plus d’une heure en voiture. Patrick vous attend à la sortie avec une pancarte à votre nom.',
    en: 'Ivato airport is about 15 km from the centre of Antananarivo: allow 30 minutes to over an hour by car. Patrick waits for you at the exit with a sign bearing your name.',
    de: 'Der Flughafen Ivato liegt etwa 15 km vom Zentrum von Antananarivo entfernt: Rechnen Sie mit 30 Minuten bis über einer Stunde Fahrt. Patrick erwartet Sie am Ausgang mit einem Schild mit Ihrem Namen.',
    it: 'L’aeroporto di Ivato dista circa 15 km dal centro di Antananarivo: calcolate da 30 minuti a più di un’ora in auto. Patrick vi aspetta all’uscita con un cartello con il vostro nome.',
    es: 'El aeropuerto de Ivato está a unos 15 km del centro de Antananarivo: calcule de 30 minutos a más de una hora en coche. Patrick le espera a la salida con un cartel con su nombre.',
  },
  'nosy-be': {
    fr: 'De Tana à Nosy Be, il y a environ 900 km de route directe jusqu’au port d’Ankify, puis 45 minutes de bateau. Avec les étapes, comptez 5 à 6 jours et 250 à 300 € pour la voiture et le chauffeur, hors carburant et péages.',
    en: 'From Tana to Nosy Be, it is about 900 km by the direct road to the port of Ankify, then 45 minutes by boat. With stops, allow 5 to 6 days and €250 to €300 for the car and driver, excluding fuel and tolls.',
    de: 'Von Tana nach Nosy Be sind es auf direktem Weg etwa 900 km bis zum Hafen Ankify, dann 45 Minuten mit dem Boot. Mit Zwischenstopps rechnen Sie mit 5 bis 6 Tagen und 250 bis 300 € für Auto und Fahrer, ohne Kraftstoff und Maut.',
    it: 'Da Tana a Nosy Be ci sono circa 900 km di strada diretta fino al porto di Ankify, poi 45 minuti di barca. Con le tappe calcolate 5-6 giorni e 250-300 € per auto e autista, carburante e pedaggi esclusi.',
    es: 'De Tana a Nosy Be hay unos 900 km de carretera directa hasta el puerto de Ankify, y luego 45 minutos en barco. Con las etapas, calcule de 5 a 6 días y de 250 a 300 € por el coche y el chófer, sin combustible ni peajes.',
  },
  morondava: {
    fr: 'De Morondava aux Tsingy de Bemaraha, il y a environ 200 km de piste et deux bacs, soit 8 à 10 heures en 4x4. Comptez 4 à 5 jours aller-retour et 200 à 250 € pour la voiture et le chauffeur, hors carburant et péages.',
    en: 'From Morondava to the Tsingy de Bemaraha, it is about 200 km of track with two ferries, or 8 to 10 hours by 4x4. Allow 4 to 5 days return and €200 to €250 for the car and driver, excluding fuel and tolls.',
    de: 'Von Morondava zu den Tsingy de Bemaraha sind es etwa 200 km Piste mit zwei Fähren, also 8 bis 10 Stunden im 4x4. Rechnen Sie mit 4 bis 5 Tagen hin und zurück und 200 bis 250 € für Auto und Fahrer, ohne Kraftstoff und Maut.',
    it: 'Da Morondava agli Tsingy de Bemaraha ci sono circa 200 km di pista e due traghetti, cioè 8-10 ore in 4x4. Calcolate 4-5 giorni andata e ritorno e 200-250 € per auto e autista, carburante e pedaggi esclusi.',
    es: 'De Morondava a los Tsingy de Bemaraha hay unos 200 km de pista y dos transbordadores, de 8 a 10 horas en 4x4. Calcule de 4 a 5 días ida y vuelta y de 200 a 250 € por el coche y el chófer, sin combustible ni peajes.',
  },
  tulear: {
    fr: 'Tuléar est à environ 930 km de Tana par la RN7. En 9 à 12 jours avec les visites, comptez 450 à 600 € pour la voiture et le chauffeur, de 1 à 4 personnes, hors carburant et péages.',
    en: 'Tulear is about 930 km from Tana on the RN7. Over 9 to 12 days with visits, allow €450 to €600 for the car and driver, for 1 to 4 people, excluding fuel and tolls.',
    de: 'Tulear liegt etwa 930 km von Tana entfernt an der RN7. Für 9 bis 12 Tage mit Besichtigungen rechnen Sie mit 450 bis 600 € für Auto und Fahrer, 1 bis 4 Personen, ohne Kraftstoff und Maut.',
    it: 'Tulear dista circa 930 km da Tana lungo la RN7. In 9-12 giorni con le visite calcolate da 450 a 600 € per auto e autista, per 1-4 persone, carburante e pedaggi esclusi.',
    es: 'Tulear está a unos 930 km de Tana por la RN7. En 9 a 12 días con visitas, calcule de 450 a 600 € por el coche y el chófer, para 1 a 4 personas, sin combustible ni peajes.',
  },
};
