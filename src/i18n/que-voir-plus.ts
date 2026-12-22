import type { Lang } from './index';

// Compléments de /que-voir/ décidés après comparaison avec les pages en tête de Google (22/12/2026) :
// itinéraires par durée, expériences, lieux hors de nos routes, budget et sécurité.
// Étapes et temps de route : src/data/itineraires.ts. Sécurité : conseils aux voyageurs officiels (lien par langue).
type Plus = {
  itiH: string; itis: { h: string; e: string[]; lien: string; href: string }[];
  faireH: string; faire: [string, string][]; // texte, fiche du guide
  horsH: string; horsP: string; hors: string[];
  faq: [string, string][]; officiel: string; officielUrl: string; vers: string;
};
export const queVoirPlus: Record<Lang, Plus> = {
  fr: {
    itiH: 'Itinéraires : que voir en 7, 10 ou 14 jours', vers: 'Voir les 12 lieux incontournables de Madagascar',
    itis: [
      { h: '7 jours : lémuriens et Hautes Terres', e: ['Jour 1 : arrivée à Tana', "Jours 2 et 3 : Andasibe, à la rencontre de l'indri", 'Jour 4 : retour à Tana, visite de la ville', 'Jour 5 : route vers Antsirabe, pousse-pousse et thermes', 'Jour 6 : ateliers d\'Ambatolampy, retour à Tana', 'Jour 7 : départ'], lien: 'Un chauffeur au départ de Tana', href: '/chauffeur/antananarivo/' },
      { h: '10 jours : la RN7 jusqu\'à la mer', e: ['Jour 1 : arrivée à Tana', 'Jour 2 : Antsirabe', 'Jour 3 : Ambositra puis Ranomafana', 'Jour 4 : la forêt de Ranomafana', 'Jour 5 : Fianarantsoa et Ambalavao', "Jour 6 : les makis d'Anja, puis l'Isalo", "Jour 7 : canyons et piscines de l'Isalo", 'Jours 8 et 9 : Tuléar et la plage d\'Ifaty', 'Jour 10 : vol vers Tana'], lien: 'La RN7 en 10 jours, étape par étape', href: '/blog/rn7-10-jours-itineraire/' },
      { h: '14 jours : une grande région en entier', e: ['La RN7 avec Andasibe, pour un premier voyage', 'Ou la côte Ouest : baobabs, Kirindy et Tsingy, en saison sèche', "Ou la route du Nord jusqu'à Nosy Be"], lien: 'Les trois circuits de 2 semaines', href: '/circuits/madagascar-2-semaines/' },
    ],
    faireH: 'Que faire à Madagascar : 6 expériences', faire: [
      ['Marcher de nuit dans la forêt pour voir les petits lémuriens nocturnes', 'kirindy'], ['Traverser les ponts suspendus des Grands Tsingy', 'tsingy-de-bemaraha'], ["Se baigner dans les piscines naturelles de l'Isalo", 'isalo'],
      ['Glisser en pirogue entre les villages des Pangalanes', 'canal-des-pangalanes'], ['Attendre le coucher du soleil sous les baobabs', 'allee-des-baobabs'], ["Sortir en mer à Anakao, et guetter les baleines à bosse de juillet à septembre", 'anakao']],
    horsH: 'Les autres lieux célèbres, hors de nos routes', horsP: "Ces lieux méritent aussi le voyage. Patrick ne les propose pas dans ses circuits : on les rejoint en avion ou avec un prestataire sur place.",
    hors: ["Île Sainte-Marie : les baleines à bosse, de juillet à septembre", "Diego-Suarez : une baie immense et des plages de sable blanc", "Montagne d'Ambre : forêt humide et cascades", "Ankarana : tsingy et grottes du Nord", "Masoala : la forêt qui descend jusqu'à la mer", "Andringitra : la grande randonnée de montagne, au sud de Fianarantsoa"],
    faq: [
      ['Quel est le plus bel endroit de Madagascar ?', "Les avis se partagent entre l'Allée des Baobabs et les Tsingy de Bemaraha, que l'on visite dans le même voyage au départ de Morondava. Pour la mer, Nosy Be et Anakao sont les plus demandés."],
      ['Quel budget pour 14 jours avec chauffeur ?', "Comptez 700 € pour le chauffeur et le 4x4 pendant 14 jours (50 € par jour, pour 1 à 4 passagers), hors carburant et péages. Ajoutez vos hôtels, vos repas, le vol et les entrées des parcs, qui ont augmenté en novembre 2026."],
      ['Est-il conseillé de voyager à Madagascar ?', "Le pays se visite, avec de la prudence : les vols sont fréquents dans les grandes villes, et il vaut mieux ne pas rouler de nuit. Lisez les conseils officiels juste avant votre départ, car la situation peut changer."]],
    officiel: 'Conseils aux voyageurs du ministère français des Affaires étrangères', officielUrl: 'https://www.diplomatie.gouv.fr/fr/conseils-aux-voyageurs/conseils-par-pays-destination/madagascar/',
  },
  en: {
    itiH: 'Itineraries: what to see in 7, 10 or 14 days', vers: 'See the 12 best places in Madagascar',
    itis: [
      { h: '7 days: lemurs and the Highlands', e: ['Day 1: arrival in Tana', 'Days 2 and 3: Andasibe, home of the indri', 'Day 4: back to Tana, city visit', 'Day 5: drive to Antsirabe, rickshaws and hot springs', 'Day 6: Ambatolampy workshops, back to Tana', 'Day 7: departure'], lien: 'A driver from Tana', href: '/chauffeur/antananarivo/' },
      { h: '10 days: the RN7 to the sea', e: ['Day 1: arrival in Tana', 'Day 2: Antsirabe', 'Day 3: Ambositra, then Ranomafana', 'Day 4: Ranomafana rainforest', 'Day 5: Fianarantsoa and Ambalavao', 'Day 6: Anja ring-tailed lemurs, then Isalo', 'Day 7: canyons and pools of Isalo', 'Days 8 and 9: Tulear and Ifaty beach', 'Day 10: flight to Tana'], lien: 'The RN7 in 10 days, step by step', href: '/blog/rn7-10-jours-itineraire/' },
      { h: '14 days: one full region', e: ['The RN7 with Andasibe, for a first trip', 'Or the West coast: baobabs, Kirindy and the Tsingy, in the dry season', 'Or the northern route to Nosy Be'], lien: 'Three 2-week tours', href: '/circuits/madagascar-2-semaines/' },
    ],
    faireH: 'Things to do in Madagascar: 6 experiences', faire: [
      ['Take a night walk in the forest to see small nocturnal lemurs', 'kirindy'], ['Cross the hanging bridges of the Great Tsingy', 'tsingy-de-bemaraha'], ['Swim in the natural pools of Isalo', 'isalo'],
      ['Glide by canoe between the villages of the Pangalanes', 'canal-des-pangalanes'], ['Wait for sunset under the baobabs', 'allee-des-baobabs'], ['Go out to sea in Anakao and look for humpback whales from July to September', 'anakao']],
    horsH: 'Other famous places, off our routes', horsP: 'These places are worth the trip too. Patrick does not include them in his tours: you reach them by plane or with a local operator.',
    hors: ['Sainte-Marie island: humpback whales, from July to September', 'Diego Suarez: a huge bay and white sand beaches', 'Amber Mountain: rainforest and waterfalls', 'Ankarana: tsingy and caves of the North', 'Masoala: rainforest running down to the sea', 'Andringitra: serious mountain hiking, south of Fianarantsoa'],
    faq: [
      ['What is the most beautiful place in Madagascar?', 'Opinions are split between the Avenue of the Baobabs and the Tsingy de Bemaraha, which you can visit on the same trip from Morondava. For the sea, Nosy Be and Anakao are the most popular.'],
      ['How much does a 14-day trip with a driver cost?', 'Allow €700 for the driver and the 4x4 for 14 days (€50 per day, for 1 to 4 passengers), excluding fuel and tolls. Add your hotels, meals, flight and park fees, which went up in November 2026.'],
      ['Is it safe to visit Madagascar?', 'You can visit the country, with care: theft is common in the larger towns, and it is better not to drive at night. Read the official travel advice just before you leave, as the situation can change.']],
    officiel: 'UK government travel advice for Madagascar', officielUrl: 'https://www.gov.uk/foreign-travel-advice/madagascar',
  },
  de: {
    itiH: 'Reiserouten: was sehen in 7, 10 oder 14 Tagen', vers: 'Die 12 schönsten Orte Madagaskars ansehen',
    itis: [
      { h: '7 Tage: Lemuren und Hochland', e: ['Tag 1: Ankunft in Tana', 'Tage 2 und 3: Andasibe, die Heimat des Indri', 'Tag 4: zurück nach Tana, Stadtbesichtigung', 'Tag 5: Fahrt nach Antsirabe, Rikschas und Thermen', 'Tag 6: Werkstätten in Ambatolampy, zurück nach Tana', 'Tag 7: Abreise'], lien: 'Ein Fahrer ab Tana', href: '/chauffeur/antananarivo/' },
      { h: '10 Tage: auf der RN7 bis ans Meer', e: ['Tag 1: Ankunft in Tana', 'Tag 2: Antsirabe', 'Tag 3: Ambositra, dann Ranomafana', 'Tag 4: Regenwald von Ranomafana', 'Tag 5: Fianarantsoa und Ambalavao', 'Tag 6: Kattas in Anja, dann Isalo', 'Tag 7: Schluchten und Badebecken im Isalo', 'Tage 8 und 9: Tulear und der Strand von Ifaty', 'Tag 10: Flug nach Tana'], lien: 'Die RN7 in 10 Tagen, Etappe für Etappe', href: '/blog/rn7-10-jours-itineraire/' },
      { h: '14 Tage: eine ganze Region', e: ['Die RN7 mit Andasibe, für die erste Reise', 'Oder die Westküste: Baobabs, Kirindy und Tsingy, in der Trockenzeit', 'Oder die Nordroute bis Nosy Be'], lien: 'Drei Rundreisen für 2 Wochen', href: '/circuits/madagascar-2-semaines/' },
    ],
    faireH: 'Was tun in Madagaskar: 6 Erlebnisse', faire: [
      ['Bei einer Nachtwanderung im Wald kleine nachtaktive Lemuren sehen', 'kirindy'], ['Über die Hängebrücken der Großen Tsingy gehen', 'tsingy-de-bemaraha'], ['In den natürlichen Becken des Isalo baden', 'isalo'],
      ['Mit der Piroge zwischen den Dörfern der Pangalanes gleiten', 'canal-des-pangalanes'], ['Unter den Baobabs auf den Sonnenuntergang warten', 'allee-des-baobabs'], ['In Anakao aufs Meer fahren und von Juli bis September nach Buckelwalen Ausschau halten', 'anakao']],
    horsH: 'Weitere berühmte Orte, abseits unserer Routen', horsP: 'Auch diese Orte lohnen die Reise. Patrick bietet sie nicht in seinen Rundreisen an: Man erreicht sie mit dem Flugzeug oder mit einem Anbieter vor Ort.',
    hors: ['Insel Sainte-Marie: Buckelwale, von Juli bis September', 'Diego Suarez: eine riesige Bucht und weiße Sandstrände', "Montagne d'Ambre: Regenwald und Wasserfälle", 'Ankarana: Tsingy und Höhlen des Nordens', 'Masoala: Regenwald bis ans Meer', 'Andringitra: anspruchsvolle Bergwanderungen südlich von Fianarantsoa'],
    faq: [
      ['Was ist der schönste Ort auf Madagaskar?', 'Die Meinungen teilen sich zwischen der Baobab-Allee und den Tsingy de Bemaraha, die man auf derselben Reise ab Morondava besucht. Am Meer sind Nosy Be und Anakao am beliebtesten.'],
      ['Ist Madagaskar ein teures Reiseland?', 'Rechnen Sie mit 700 € für Fahrer und 4x4 für 14 Tage (50 € pro Tag, für 1 bis 4 Fahrgäste), ohne Kraftstoff und Mautgebühren. Dazu kommen Hotels, Mahlzeiten, Flug und Parkeintritte, die im November 2026 gestiegen sind.'],
      ['Kann man bedenkenlos nach Madagaskar reisen?', 'Man kann das Land bereisen, aber mit Vorsicht: In den größeren Städten kommt es häufig zu Diebstählen, und nachts sollte man nicht fahren. Lesen Sie kurz vor der Abreise die offiziellen Reisehinweise, denn die Lage kann sich ändern.']],
    officiel: 'Reisehinweise des Auswärtigen Amts', officielUrl: 'https://www.auswaertiges-amt.de',
  },
  it: {
    itiH: 'Itinerari: cosa vedere in 7, 10 o 14 giorni', vers: 'Vedi i 12 luoghi da non perdere in Madagascar',
    itis: [
      { h: '7 giorni: lemuri e Altopiani', e: ['Giorno 1: arrivo a Tana', "Giorni 2 e 3: Andasibe, la casa dell'indri", 'Giorno 4: ritorno a Tana, visita della città', 'Giorno 5: strada per Antsirabe, risciò e terme', 'Giorno 6: laboratori di Ambatolampy, ritorno a Tana', 'Giorno 7: partenza'], lien: 'Un autista da Tana', href: '/chauffeur/antananarivo/' },
      { h: '10 giorni: la RN7 fino al mare', e: ['Giorno 1: arrivo a Tana', 'Giorno 2: Antsirabe', 'Giorno 3: Ambositra, poi Ranomafana', 'Giorno 4: la foresta di Ranomafana', 'Giorno 5: Fianarantsoa e Ambalavao', "Giorno 6: i lemuri catta di Anja, poi l'Isalo", "Giorno 7: canyon e piscine dell'Isalo", 'Giorni 8 e 9: Tulear e la spiaggia di Ifaty', 'Giorno 10: volo per Tana'], lien: 'La RN7 in 10 giorni, tappa per tappa', href: '/blog/rn7-10-jours-itineraire/' },
      { h: '14 giorni: una regione intera', e: ['La RN7 con Andasibe, per un primo viaggio', 'Oppure la costa Ovest: baobab, Kirindy e Tsingy, nella stagione secca', 'Oppure la strada del Nord fino a Nosy Be'], lien: 'Tre tour di 2 settimane', href: '/circuits/madagascar-2-semaines/' },
    ],
    faireH: 'Cosa fare in Madagascar: 6 esperienze', faire: [
      ['Camminare di notte nella foresta per vedere i piccoli lemuri notturni', 'kirindy'], ['Attraversare i ponti sospesi dei Grandi Tsingy', 'tsingy-de-bemaraha'], ["Fare il bagno nelle piscine naturali dell'Isalo", 'isalo'],
      ['Scivolare in piroga tra i villaggi dei Pangalanes', 'canal-des-pangalanes'], ['Aspettare il tramonto sotto i baobab', 'allee-des-baobabs'], ['Uscire in mare ad Anakao e cercare le megattere da luglio a settembre', 'anakao']],
    horsH: 'Altri luoghi famosi, fuori dalle nostre strade', horsP: 'Anche questi luoghi meritano il viaggio. Patrick non li propone nei suoi tour: si raggiungono in aereo o con un operatore locale.',
    hors: ['Isola di Sainte-Marie: le megattere, da luglio a settembre', 'Diego Suarez: una baia immensa e spiagge di sabbia bianca', "Montagne d'Ambre: foresta umida e cascate", 'Ankarana: tsingy e grotte del Nord', 'Masoala: la foresta che scende fino al mare', 'Andringitra: il grande trekking di montagna, a sud di Fianarantsoa'],
    faq: [
      ['Qual è il posto più bello del Madagascar?', 'I pareri si dividono tra il Viale dei Baobab e gli Tsingy di Bemaraha, che si visitano nello stesso viaggio partendo da Morondava. Per il mare, Nosy Be e Anakao sono i più richiesti.'],
      ['Quanto costa un viaggio di 14 giorni con autista?', "Prevedete 700 € per l'autista e il 4x4 per 14 giorni (50 € al giorno, da 1 a 4 passeggeri), carburante e pedaggi esclusi. Aggiungete hotel, pasti, volo e ingressi ai parchi, aumentati a novembre 2026."],
      ['A cosa bisogna stare attenti in Madagascar?', 'Il paese si visita, con prudenza: i furti sono frequenti nelle città più grandi ed è meglio non guidare di notte. Leggete i consigli ufficiali poco prima di partire, perché la situazione può cambiare.']],
    officiel: 'Viaggiare Sicuri, il sito della Farnesina', officielUrl: 'https://www.viaggiaresicuri.it',
  },
  es: {
    itiH: 'Itinerarios: qué ver en 7, 10 o 14 días', vers: 'Ver los 12 lugares imprescindibles de Madagascar',
    itis: [
      { h: '7 días: lémures y Tierras Altas', e: ['Día 1: llegada a Tana', 'Días 2 y 3: Andasibe, el hogar del indri', 'Día 4: regreso a Tana, visita de la ciudad', 'Día 5: carretera a Antsirabe, rickshaws y termas', 'Día 6: talleres de Ambatolampy, regreso a Tana', 'Día 7: salida'], lien: 'Un chófer desde Tana', href: '/chauffeur/antananarivo/' },
      { h: '10 días: la RN7 hasta el mar', e: ['Día 1: llegada a Tana', 'Día 2: Antsirabe', 'Día 3: Ambositra y después Ranomafana', 'Día 4: la selva de Ranomafana', 'Día 5: Fianarantsoa y Ambalavao', 'Día 6: los lémures de Anja y después el Isalo', 'Día 7: cañones y piscinas del Isalo', 'Días 8 y 9: Tulear y la playa de Ifaty', 'Día 10: vuelo a Tana'], lien: 'La RN7 en 10 días, etapa por etapa', href: '/blog/rn7-10-jours-itineraire/' },
      { h: '14 días: una región entera', e: ['La RN7 con Andasibe, para un primer viaje', 'O la costa Oeste: baobabs, Kirindy y Tsingy, en la estación seca', 'O la ruta del Norte hasta Nosy Be'], lien: 'Tres circuitos de 2 semanas', href: '/circuits/madagascar-2-semaines/' },
    ],
    faireH: 'Qué hacer en Madagascar: 6 experiencias', faire: [
      ['Caminar de noche por el bosque para ver los pequeños lémures nocturnos', 'kirindy'], ['Cruzar los puentes colgantes de los Grandes Tsingy', 'tsingy-de-bemaraha'], ['Bañarse en las piscinas naturales del Isalo', 'isalo'],
      ['Navegar en piragua entre los pueblos de los Pangalanes', 'canal-des-pangalanes'], ['Esperar la puesta de sol bajo los baobabs', 'allee-des-baobabs'], ['Salir al mar en Anakao y buscar ballenas jorobadas de julio a septiembre', 'anakao']],
    horsH: 'Otros lugares famosos, fuera de nuestras rutas', horsP: 'Estos lugares también merecen el viaje. Patrick no los incluye en sus circuitos: se llega en avión o con un operador local.',
    hors: ['Isla Sainte-Marie: ballenas jorobadas, de julio a septiembre', 'Diego Suárez: una bahía inmensa y playas de arena blanca', 'Montaña de Ámbar: selva húmeda y cascadas', 'Ankarana: tsingy y cuevas del Norte', 'Masoala: la selva que baja hasta el mar', 'Andringitra: gran senderismo de montaña, al sur de Fianarantsoa'],
    faq: [
      ['¿Cuál es el lugar más bonito de Madagascar?', 'Las opiniones se dividen entre la Avenida de los Baobabs y los Tsingy de Bemaraha, que se visitan en el mismo viaje desde Morondava. Para el mar, Nosy Be y Anakao son los más solicitados.'],
      ['¿Cuánto cuesta un viaje de 14 días con chófer?', 'Calcule 700 € por el chófer y el 4x4 durante 14 días (50 € al día, de 1 a 4 pasajeros), sin combustible ni peajes. Añada hoteles, comidas, vuelo y entradas a los parques, que subieron en noviembre de 2026.'],
      ['¿Es Madagascar un país seguro?', 'El país se puede visitar, con prudencia: los robos son frecuentes en las ciudades grandes y es mejor no conducir de noche. Lea las recomendaciones oficiales justo antes de salir, porque la situación puede cambiar.']],
    officiel: 'Recomendaciones de viaje del Ministerio de Asuntos Exteriores', officielUrl: 'https://www.exteriores.gob.es',
  },
};
