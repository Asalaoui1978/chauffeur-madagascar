// Questions fréquentes affichées sur les grandes fiches du mini-guide (balisage FAQPage pour Google).
import type { Lang } from '../../i18n';

type QA = [string, string][];

export const guideFaq: Record<Lang, Record<string, QA>> = {
  fr: {
    "andavadoaka": [
      ["Combien de jours rester à Andavadoaka ?", "Deux nuits : la journée entière entre les deux permet de voir les baobabs, de nager dans le lagon et de sortir en pirogue. Une seule nuit, c'est surtout de la route."],
      ["Peut-on aller à Andavadoaka sans 4x4 ?", "Non, pas avec une voiture ordinaire : la piste depuis Tuléar est du sable sur presque toute sa longueur. Il faut un 4x4 et un chauffeur qui la connaît."],
      ["Quelle est la meilleure période pour Andavadoaka ?", "La saison sèche, d'avril à novembre. En saison des pluies, certaines portions de piste deviennent impraticables."],
      ["Peut-on combiner Andavadoaka avec l'Allée des Baobabs ?", "Oui : en remontant la côte par Morombe et Belo-sur-Mer, on rejoint Morondava et l'Allée des Baobabs. C'est l'itinéraire Côte Ouest de Tripack."],
    ],
    "plateau-horombe": [
      ["Où se trouve le plateau de l'Horombe ?", "Dans le Sud de Madagascar, sur la RN7, entre Ihosy et Ranohira. On le traverse juste avant d'arriver au parc national de l'Isalo."],
      ["Combien de temps faut-il pour traverser l'Horombe ?", "Environ 1 h 30 à 2 h pour les 93 km entre Ihosy et Ranohira, sans compter les arrêts photo."],
      ["La traversée de l'Horombe est-elle sûre ?", "La région connaît des vols de zébus, et des attaques ont déjà eu lieu sur la route. On traverse donc toujours de jour, plein fait à Ihosy. Consultez aussi les conseils aux voyageurs de votre pays avant de partir."],
    ],
    'fort-dauphin': [["Fort-Dauphin est-elle une destination sûre ?", "La France recommande d'éviter les déplacements dans la région d'Anosy et de Betroka, et proscrit la route de nuit. Lisez les conseils officiels à jour de votre pays avant de réserver, et arrivez plutôt en avion."], ["Où voir des lémuriens près de Fort-Dauphin ?", "À la réserve de Nahampoana, à 7 km de la ville, ou à la réserve privée de Berenty, à environ trois heures de route vers l'ouest."]],
    andasibe: [
      ["Peut-on visiter Andasibe en une journée depuis Tana ?", "Oui, mais on passe 6 à 8 heures sur la route aller-retour. Une nuit sur place permet la balade de nuit et l'entrée en forêt au lever du jour, quand les indris chantent."],
      ["Est-on sûr de voir l'indri ?", "Presque toujours dans la réserve d'Analamazaotra : plusieurs familles sont habituées aux visiteurs et les guides savent où les trouver."],
      ["Faut-il un guide à Andasibe ?", "Oui, un guide local agréé est obligatoire dans le parc. Il se réserve à l'entrée, et Tripack peut s'en occuper pour vous."],
    ],
    isalo: [
      ["Combien de jours faut-il pour l'Isalo ?", "Deux nuits à Ranohira : une journée complète de randonnée et une demi-journée pour la Fenêtre de l'Isalo et le repos."],
      ["Peut-on se baigner dans le parc de l'Isalo ?", "Oui, à la Piscine naturelle et dans certains bassins des canyons. Prévoyez votre maillot."],
      ["Les randonnées de l'Isalo sont-elles difficiles ?", "Le circuit de la Piscine naturelle est accessible à tous avec de bonnes chaussures. Les circuits d'une journée et les canyons demandent plus d'endurance, surtout à cause de la chaleur."],
    ],
    'tsingy-de-bemaraha': [
      ["Quand peut-on visiter les Tsingy de Bemaraha ?", "Uniquement en saison sèche, en général de mai à mi-novembre. Les dates d'ouverture dépendent chaque année de l'état de la piste."],
      ["Faut-il un 4x4 pour aller aux Tsingy ?", "Oui. La piste depuis Morondava fait environ 200 km avec deux traversées en bac ; seul un 4x4 en bon état avec un chauffeur expérimenté la fait en sécurité."],
      ["Les Grands Tsingy sont-ils dangereux ?", "Le circuit est sécurisé (baudrier, câbles, ponts suspendus) et se fait avec un guide. Il faut une bonne condition physique et ne pas avoir le vertige ; sinon, les Petits Tsingy sont plus faciles."],
    ],
    'allee-des-baobabs': [
      ["L'Allée des Baobabs est-elle payante ?", "L'accès à l'Allée est libre ou soumis à une petite contribution locale selon les périodes : renseignez-vous sur place."],
      ["Quel est le meilleur moment pour voir l'Allée des Baobabs ?", "Le coucher du soleil pour l'ambiance, le lever du soleil pour le calme et la lumière douce."],
      ["Combien de temps de route depuis Morondava ?", "Environ 30 à 45 minutes pour une vingtaine de kilomètres."],
    ],
    ranomafana: [
      ["Combien de temps rester à Ranomafana ?", "Deux nuits : une balade de nuit le premier soir, la forêt le lendemain matin et les piscines d'eau chaude du village."],
      ["Quels lémuriens voit-on à Ranomafana ?", "Le lémur bambou doré, le grand hapalémur, le propithèque de Milne-Edwards, les lémurs à ventre roux et les lémurs bruns, entre autres."],
      ["Quelle est la meilleure saison pour Ranomafana ?", "D'avril à décembre. Il pleut souvent toute l'année, mais les pluies sont plus fortes de janvier à mars."],
    ],
    'nosy-be': [
      ["Peut-on aller à Nosy Be en voiture ?", "On va en voiture jusqu'au port d'Ankify, puis en bateau jusqu'à l'île (environ 45 minutes). Depuis Tana, la route fait environ 1 100 km."],
      ["Combien de jours prévoir à Nosy Be ?", "Quatre à cinq jours sur l'île pour les plages et deux ou trois excursions en bateau."],
      ["Quand partir à Nosy Be ?", "D'avril à décembre. La saison des pluies va de janvier à mars."],
    ],
  },
  en: {
    "andavadoaka": [
      ["How many days should I spend in Andavadoaka?", "Two nights: the full day in between leaves time for the baobabs, a swim in the lagoon and a pirogue trip. With only one night, you mostly see the road."],
      ["Can I reach Andavadoaka without a 4x4?", "Not in an ordinary car: the track from Tulear is sand almost all the way. You need a 4x4 and a driver who knows it."],
      ["When is the best time to visit Andavadoaka?", "The dry season, from April to November. In the rainy season, some stretches of the track become impassable."],
      ["Can I combine Andavadoaka with the Avenue of the Baobabs?", "Yes: heading up the coast through Morombe and Belo-sur-Mer brings you to Morondava and the Avenue of the Baobabs. That is Tripack's West Coast itinerary."],
    ],
    "plateau-horombe": [
      ["Where is the Horombe plateau?", "In southern Madagascar, on the RN7, between Ihosy and Ranohira. You cross it just before reaching Isalo National Park."],
      ["How long does it take to cross the Horombe plateau?", "About 1.5 to 2 hours for the 93 km between Ihosy and Ranohira, not counting photo stops."],
      ["Is it safe to cross the Horombe plateau?", "Zebu theft is common in the region, and there have been attacks on the road. So we always cross in daylight, with a full tank from Ihosy. Check your own government's travel advice before you go too."],
    ],
    'fort-dauphin': [["Is Fort Dauphin safe to visit?", "France advises avoiding travel in the Anosy and Betroka region, and never at night. Read your own government's current advice before booking, and fly in rather than drive."], ["Where can I see lemurs near Fort Dauphin?", "At Nahampoana reserve, 7 km from town, or at Berenty private reserve, about three hours' drive to the west."]],
    andasibe: [
      ['Can you visit Andasibe as a day trip from Tana?', 'Yes, but you spend 6 to 8 hours on the road there and back. A night there allows the night walk and entering the forest at daybreak, when the indris sing.'],
      ['Are you sure to see the indri?', 'Almost always in the Analamazaotra reserve: several families are used to visitors and the guides know where to find them.'],
      ['Do you need a guide in Andasibe?', 'Yes, a licensed local guide is compulsory in the park. You book one at the entrance, and Tripack can arrange it for you.'],
    ],
    isalo: [
      ['How many days do you need for Isalo?', 'Two nights in Ranohira: a full day of hiking and half a day for the Isalo Window and rest.'],
      ['Can you swim in Isalo National Park?', 'Yes, at the Natural Pool and in some pools in the canyons. Bring your swimsuit.'],
      ['Are the Isalo hikes difficult?', 'The Natural Pool circuit is accessible to everyone with good shoes. Full-day circuits and the canyons require more stamina, mainly because of the heat.'],
    ],
    'tsingy-de-bemaraha': [
      ['When can you visit the Tsingy de Bemaraha?', 'Only in the dry season, usually from May to mid-November. Opening dates depend each year on the state of the track.'],
      ['Do you need a 4x4 to reach the Tsingy?', 'Yes. The track from Morondava is about 200 km with two ferry crossings; only a 4x4 in good condition with an experienced driver does it safely.'],
      ['Are the Grands Tsingy dangerous?', "The circuit is secured (harness, cables, suspension bridges) and done with a guide. You need to be fit and not afraid of heights; otherwise the Petits Tsingy are easier."],
    ],
    'allee-des-baobabs': [
      ['Is there a fee for the Avenue of the Baobabs?', 'Access is free or subject to a small local contribution depending on the period: ask on site.'],
      ['When is the best time to see the Avenue of the Baobabs?', 'Sunset for the atmosphere, sunrise for calm and soft light.'],
      ['How long is the drive from Morondava?', 'About 30 to 45 minutes for some twenty kilometres.'],
    ],
    ranomafana: [
      ['How long should you stay in Ranomafana?', "Two nights: a night walk on the first evening, the forest the next morning and the village's hot pools."],
      ['Which lemurs can you see in Ranomafana?', "The golden bamboo lemur, the greater bamboo lemur, Milne-Edwards' sifaka, red-bellied lemurs and brown lemurs, among others."],
      ['What is the best season for Ranomafana?', 'April to December. It rains often all year, but rains are heavier from January to March.'],
    ],
    'nosy-be': [
      ['Can you get to Nosy Be by car?', 'You drive to the port of Ankify, then take a boat to the island (about 45 minutes). From Tana the road is about 1,100 km.'],
      ['How many days in Nosy Be?', 'Four to five days on the island for the beaches and two or three boat trips.'],
      ['When to go to Nosy Be?', 'April to December. The rainy season runs from January to March.'],
    ],
  },
  de: {
    "andavadoaka": [
      ["Wie viele Tage sollte man in Andavadoaka bleiben?", "Zwei Nächte: Der ganze Tag dazwischen reicht für die Baobabs, ein Bad in der Lagune und eine Pirogenfahrt. Bei nur einer Nacht sieht man vor allem die Straße."],
      ["Kommt man ohne 4x4 nach Andavadoaka?", "Nicht mit einem normalen Auto: Die Piste ab Tulear besteht fast durchgehend aus Sand. Man braucht einen Geländewagen und einen Fahrer, der sie kennt."],
      ["Was ist die beste Reisezeit für Andavadoaka?", "Die Trockenzeit von April bis November. In der Regenzeit werden manche Abschnitte der Piste unpassierbar."],
      ["Lässt sich Andavadoaka mit der Baobab-Allee verbinden?", "Ja: Die Küste hinauf über Morombe und Belo-sur-Mer gelangt man nach Morondava und zur Baobab-Allee. Das ist die Westküsten-Route von Tripack."],
    ],
    "plateau-horombe": [
      ["Wo liegt das Horombe-Plateau?", "Im Süden Madagaskars an der RN7, zwischen Ihosy und Ranohira. Man überquert es kurz vor dem Isalo-Nationalpark."],
      ["Wie lange dauert die Fahrt über das Horombe-Plateau?", "Etwa 1,5 bis 2 Stunden für die 93 km zwischen Ihosy und Ranohira, ohne Fotostopps."],
      ["Ist die Fahrt über das Horombe-Plateau sicher?", "In der Region kommt es zu Zebudiebstählen, und es gab bereits Überfälle auf der Straße. Wir fahren deshalb immer bei Tageslicht und tanken vorher in Ihosy. Lesen Sie vor der Reise auch die Reisehinweise Ihres Landes."],
    ],
    'fort-dauphin': [["Ist Fort-Dauphin ein sicheres Reiseziel?", "Frankreich rät von Reisen in der Region Anosy und Betroka ab und warnt vor Nachtfahrten. Lesen Sie vor der Buchung die aktuellen Hinweise Ihres Landes und reisen Sie lieber mit dem Flugzeug an."], ["Wo sieht man Lemuren bei Fort-Dauphin?", "Im Reservat Nahampoana, 7 km von der Stadt, oder im Privatreservat Berenty, etwa drei Fahrstunden westlich."]],
    andasibe: [
      ["Kann man Andasibe als Tagesausflug ab Tana besuchen?", "Ja, aber man verbringt hin und zurück 6 bis 8 Stunden auf der Straße. Eine Nacht vor Ort ermöglicht die Nachtwanderung und den Gang in den Wald bei Tagesanbruch, wenn die Indris singen."],
      ["Sieht man den Indri sicher?", "Im Reservat Analamazaotra fast immer: Mehrere Familien sind an Besucher gewöhnt, und die Guides wissen, wo sie zu finden sind."],
      ["Braucht man in Andasibe einen Guide?", "Ja, ein zugelassener örtlicher Guide ist im Park vorgeschrieben. Man bucht ihn am Eingang, und Tripack kann das für Sie übernehmen."],
    ],
    isalo: [
      ["Wie viele Tage braucht man für den Isalo?", "Zwei Nächte in Ranohira: ein ganzer Wandertag und ein halber Tag für das Isalo-Fenster und zum Ausruhen."],
      ["Kann man im Nationalpark Isalo baden?", "Ja, im Naturpool und in einigen Becken der Schluchten. Nehmen Sie Badesachen mit."],
      ["Sind die Wanderungen im Isalo schwierig?", "Der Rundweg zum Naturpool ist mit guten Schuhen für alle machbar. Die Tagestouren und die Schluchten verlangen mehr Ausdauer, vor allem wegen der Hitze."],
    ],
    "tsingy-de-bemaraha": [
      ["Wann kann man die Tsingy de Bemaraha besuchen?", "Nur in der Trockenzeit, meist von Mai bis Mitte November. Die Öffnungsdaten hängen jedes Jahr vom Zustand der Piste ab."],
      ["Braucht man einen 4x4 zu den Tsingy?", "Ja. Die Piste ab Morondava ist etwa 200 km lang, mit zwei Fährüberfahrten; nur ein 4x4 in gutem Zustand mit einem erfahrenen Fahrer schafft sie sicher."],
      ["Sind die Grands Tsingy gefährlich?", "Der Rundweg ist gesichert (Klettergurt, Seile, Hängebrücken) und wird mit Guide begangen. Man braucht Fitness und darf keine Höhenangst haben; sonst sind die Petits Tsingy leichter."],
    ],
    "allee-des-baobabs": [
      ["Kostet die Baobab-Allee Eintritt?", "Der Zugang ist je nach Zeitraum frei oder mit einem kleinen örtlichen Beitrag verbunden: vor Ort nachfragen."],
      ["Wann sieht man die Baobab-Allee am besten?", "Bei Sonnenuntergang für die Atmosphäre, bei Sonnenaufgang für Ruhe und weiches Licht."],
      ["Wie lange fährt man ab Morondava?", "Etwa 30 bis 45 Minuten für rund zwanzig Kilometer."],
    ],
    ranomafana: [
      ["Wie lange sollte man in Ranomafana bleiben?", "Zwei Nächte: am ersten Abend eine Nachtwanderung, am nächsten Morgen der Wald und die heißen Becken des Dorfes."],
      ["Welche Lemuren sieht man in Ranomafana?", "Unter anderem den Goldenen Bambuslemur, den Großen Bambuslemur, den Milne-Edwards-Sifaka, Rotbauchmakis und Braune Makis."],
      ["Wann ist die beste Reisezeit für Ranomafana?", "April bis Dezember. Es regnet das ganze Jahr oft, aber von Januar bis März sind die Regenfälle stärker."],
    ],
    "nosy-be": [
      ["Kann man mit dem Auto nach Nosy Be fahren?", "Man fährt bis zum Hafen von Ankify und nimmt dann ein Boot zur Insel (etwa 45 Minuten). Ab Tana ist die Straße etwa 1.100 km lang."],
      ["Wie viele Tage auf Nosy Be?", "Vier bis fünf Tage auf der Insel für die Strände und zwei oder drei Bootsausflüge."],
      ["Wann nach Nosy Be reisen?", "April bis Dezember. Die Regenzeit dauert von Januar bis März."],
    ],
  },
  it: {
    "andavadoaka": [
      ["Quanti giorni restare ad Andavadoaka?", "Due notti: la giornata intera nel mezzo basta per i baobab, un bagno nella laguna e una gita in piroga. Con una sola notte si vede soprattutto la strada."],
      ["Si può arrivare ad Andavadoaka senza 4x4?", "Non con un'auto normale: la pista da Tulear è di sabbia quasi per intero. Servono un 4x4 e un autista che la conosca."],
      ["Qual è il periodo migliore per andare ad Andavadoaka?", "La stagione secca, da aprile a novembre. Durante le piogge alcuni tratti della pista diventano impraticabili."],
      ["Si può abbinare Andavadoaka al Viale dei Baobab?", "Sì: risalendo la costa per Morombe e Belo-sur-Mer si raggiungono Morondava e il Viale dei Baobab. È l'itinerario Costa Ovest di Tripack."],
    ],
    "plateau-horombe": [
      ["Dove si trova l'altopiano dell'Horombe?", "Nel Sud del Madagascar, sulla RN7, tra Ihosy e Ranohira. Lo si attraversa poco prima di arrivare al parco nazionale dell'Isalo."],
      ["Quanto tempo serve per attraversare l'Horombe?", "Circa 1 ora e mezza o 2 ore per i 93 km tra Ihosy e Ranohira, senza contare le soste per le foto."],
      ["È sicuro attraversare l'Horombe?", "Nella regione ci sono furti di zebù e in passato si sono verificati assalti sulla strada. Per questo si attraversa sempre di giorno, dopo aver fatto il pieno a Ihosy. Prima di partire consultate anche gli avvisi ufficiali del vostro Paese."],
    ],
    'fort-dauphin': [["Fort-Dauphin è una destinazione sicura?", "La Francia raccomanda di evitare gli spostamenti nella regione di Anosy e Betroka, e di non viaggiare mai di notte. Leggete gli avvisi aggiornati del vostro paese prima di prenotare e arrivate piuttosto in aereo."], ["Dove vedere i lemuri vicino a Fort-Dauphin?", "Nella riserva di Nahampoana, a 7 km dalla città, o nella riserva privata di Berenty, a circa tre ore di strada verso ovest."]],
    andasibe: [
      ['Si può visitare Andasibe in giornata da Tana?', "Sì, ma si passano 6-8 ore in strada tra andata e ritorno. Una notte sul posto permette l'escursione notturna e l'ingresso nella foresta all'alba, quando gli indri cantano."],
      ["Si è sicuri di vedere l'indri?", 'Quasi sempre nella riserva di Analamazaotra: diverse famiglie sono abituate ai visitatori e le guide sanno dove trovarle.'],
      ['Serve una guida ad Andasibe?', "Sì, una guida locale autorizzata è obbligatoria nel parco. Si prenota all'ingresso e Tripack può occuparsene per voi."],
    ],
    isalo: [
      ["Quanti giorni servono per l'Isalo?", "Due notti a Ranohira: una giornata intera di trekking e mezza giornata per la Finestra dell'Isalo e il riposo."],
      ["Si può fare il bagno nel parco dell'Isalo?", 'Sì, alla Piscina naturale e in alcune vasche dei canyon. Portate il costume.'],
      ["Le escursioni dell'Isalo sono difficili?", 'Il circuito della Piscina naturale è alla portata di tutti con buone scarpe. I circuiti di una giornata e i canyon richiedono più resistenza, soprattutto per il caldo.'],
    ],
    'tsingy-de-bemaraha': [
      ['Quando si possono visitare gli Tsingy de Bemaraha?', "Solo nella stagione secca, in genere da maggio a metà novembre. Le date di apertura dipendono ogni anno dallo stato della pista."],
      ['Serve un 4x4 per andare agli Tsingy?', 'Sì. La pista da Morondava è di circa 200 km con due traversate in traghetto; solo un 4x4 in buono stato con un autista esperto la percorre in sicurezza.'],
      ['I Grandi Tsingy sono pericolosi?', 'Il percorso è attrezzato (imbragatura, cavi, ponti sospesi) e si fa con una guida. Serve una buona forma fisica e non soffrire di vertigini; altrimenti i Piccoli Tsingy sono più facili.'],
    ],
    'allee-des-baobabs': [
      ['Il Viale dei Baobab è a pagamento?', "L'accesso è libero o soggetto a un piccolo contributo locale secondo i periodi: informatevi sul posto."],
      ['Qual è il momento migliore per il Viale dei Baobab?', "Il tramonto per l'atmosfera, l'alba per la tranquillità e la luce morbida."],
      ['Quanto ci vuole da Morondava?', 'Circa 30-45 minuti per una ventina di chilometri.'],
    ],
    ranomafana: [
      ['Quanto fermarsi a Ranomafana?', "Due notti: escursione notturna la prima sera, la foresta la mattina dopo e le piscine d'acqua calda del villaggio."],
      ['Quali lemuri si vedono a Ranomafana?', 'Il lemure dorato del bambù, il grande apalemure, il sifaka di Milne-Edwards, i lemuri dal ventre rosso e i lemuri bruni, tra gli altri.'],
      ['Qual è la stagione migliore per Ranomafana?', "Da aprile a dicembre. Piove spesso tutto l'anno, ma le piogge sono più forti da gennaio a marzo."],
    ],
    'nosy-be': [
      ['Si può andare a Nosy Be in auto?', "Si va in auto fino al porto di Ankify, poi in barca fino all'isola (circa 45 minuti). Da Tana la strada è di circa 1.100 km."],
      ['Quanti giorni a Nosy Be?', "Quattro-cinque giorni sull'isola per le spiagge e due o tre escursioni in barca."],
      ['Quando andare a Nosy Be?', 'Da aprile a dicembre. La stagione delle piogge va da gennaio a marzo.'],
    ],
  },
  es: {
    "andavadoaka": [
      ["¿Cuántos días quedarse en Andavadoaka?", "Dos noches: el día completo entre ambas permite ver los baobabs, nadar en la laguna y salir en piragua. Con una sola noche, se ve sobre todo la carretera."],
      ["¿Se puede llegar a Andavadoaka sin 4x4?", "No con un coche normal: la pista desde Tulear es de arena casi por completo. Hace falta un 4x4 y un conductor que la conozca."],
      ["¿Cuál es la mejor época para ir a Andavadoaka?", "La estación seca, de abril a noviembre. En la época de lluvias, algunos tramos de la pista quedan impracticables."],
      ["¿Se puede combinar Andavadoaka con la Avenida de los Baobabs?", "Sí: subiendo por la costa, por Morombe y Belo-sur-Mer, se llega a Morondava y a la Avenida de los Baobabs. Es el itinerario Costa Oeste de Tripack."],
    ],
    "plateau-horombe": [
      ["¿Dónde está la meseta del Horombe?", "En el Sur de Madagascar, en la RN7, entre Ihosy y Ranohira. Se cruza justo antes de llegar al parque nacional del Isalo."],
      ["¿Cuánto se tarda en cruzar el Horombe?", "Entre 1 h 30 y 2 h para los 93 km que separan Ihosy de Ranohira, sin contar las paradas para fotos."],
      ["¿Es seguro cruzar el Horombe?", "En la región hay robos de cebúes y ya se han producido asaltos en la carretera. Por eso siempre se cruza de día y con el depósito lleno desde Ihosy. Consulte también las recomendaciones oficiales de su país antes de viajar."],
    ],
    'fort-dauphin': [["¿Es seguro viajar a Fort-Dauphin?", "Francia aconseja evitar los desplazamientos en la región de Anosy y Betroka, y nunca viajar de noche. Lea las recomendaciones actualizadas de su país antes de reservar y llegue mejor en avión."], ["¿Dónde ver lémures cerca de Fort-Dauphin?", "En la reserva de Nahampoana, a 7 km de la ciudad, o en la reserva privada de Berenty, a unas tres horas por carretera hacia el oeste."]],
    andasibe: [
      ['¿Se puede visitar Andasibe en un día desde Tana?', 'Sí, pero se pasan de 6 a 8 horas en la carretera ida y vuelta. Una noche allí permite el paseo nocturno y entrar en el bosque al amanecer, cuando cantan los indris.'],
      ['¿Es seguro ver al indri?', 'Casi siempre en la reserva de Analamazaotra: varias familias están acostumbradas a los visitantes y los guías saben dónde encontrarlas.'],
      ['¿Hace falta guía en Andasibe?', 'Sí, un guía local autorizado es obligatorio en el parque. Se reserva en la entrada y Tripack puede encargarse por usted.'],
    ],
    isalo: [
      ['¿Cuántos días hacen falta para Isalo?', 'Dos noches en Ranohira: un día completo de caminata y medio día para la Ventana de Isalo y descansar.'],
      ['¿Se puede nadar en el parque de Isalo?', 'Sí, en la Piscina natural y en algunas pozas de los cañones. Lleve el bañador.'],
      ['¿Son difíciles las caminatas de Isalo?', 'El circuito de la Piscina natural es accesible para todos con buen calzado. Los circuitos de un día y los cañones exigen más resistencia, sobre todo por el calor.'],
    ],
    'tsingy-de-bemaraha': [
      ['¿Cuándo se pueden visitar los Tsingy de Bemaraha?', 'Solo en la estación seca, normalmente de mayo a mediados de noviembre. Las fechas de apertura dependen cada año del estado de la pista.'],
      ['¿Hace falta un 4x4 para ir a los Tsingy?', 'Sí. La pista desde Morondava tiene unos 200 km con dos cruces en transbordador; solo un 4x4 en buen estado con un chófer experimentado la hace con seguridad.'],
      ['¿Son peligrosos los Grandes Tsingy?', 'El circuito está asegurado (arnés, cables, puentes colgantes) y se hace con guía. Hace falta buena forma física y no tener vértigo; si no, los Pequeños Tsingy son más fáciles.'],
    ],
    'allee-des-baobabs': [
      ['¿Hay que pagar para ver la Avenida de los Baobabs?', 'El acceso es libre o con una pequeña contribución local según la época: infórmese allí.'],
      ['¿Cuál es el mejor momento para ver la Avenida de los Baobabs?', 'El atardecer por el ambiente, el amanecer por la calma y la luz suave.'],
      ['¿Cuánto se tarda desde Morondava?', 'Unos 30 a 45 minutos para una veintena de kilómetros.'],
    ],
    ranomafana: [
      ['¿Cuánto tiempo quedarse en Ranomafana?', 'Dos noches: paseo nocturno la primera noche, el bosque a la mañana siguiente y las piscinas de agua caliente del pueblo.'],
      ['¿Qué lémures se ven en Ranomafana?', 'El lémur dorado del bambú, el gran lémur del bambú, el sifaka de Milne-Edwards, los lémures de vientre rojo y los lémures pardos, entre otros.'],
      ['¿Cuál es la mejor temporada para Ranomafana?', 'De abril a diciembre. Llueve a menudo todo el año, pero las lluvias son más intensas de enero a marzo.'],
    ],
    'nosy-be': [
      ['¿Se puede ir a Nosy Be en coche?', 'Se va en coche hasta el puerto de Ankify y luego en barco hasta la isla (unos 45 minutos). Desde Tana la carretera tiene unos 1.100 km.'],
      ['¿Cuántos días en Nosy Be?', 'De cuatro a cinco días en la isla para las playas y dos o tres excursiones en barco.'],
      ['¿Cuándo ir a Nosy Be?', 'De abril a diciembre. La temporada de lluvias va de enero a marzo.'],
    ],
  },
};
