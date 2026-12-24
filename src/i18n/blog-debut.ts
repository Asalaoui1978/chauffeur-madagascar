import type { Lang } from './index';

// « Par où commencer » en bas de la page du blog. Chaque ligne : [question, réponse, lien, texte du lien]
export const blogDebut: Record<Lang, { h: string; p: string; items: [string, string, string, string][] }> = {
  fr: { h: 'Par où commencer ?', p: 'Un voyage à Madagascar se prépare dans cet ordre : la saison, la route, puis le budget.', items: [
    ['Quand partir ?', "La plupart des régions se visitent d'avril à novembre. La côte Est et la côte Ouest n'ont pas du tout le même climat.", '/blog/quand-partir-madagascar/', 'Le climat mois par mois'],
    ['Quelle route choisir ?', "Pour un premier voyage, la RN7 est la plus simple : goudronnée, variée, avec la plage à l'arrivée. La côte Ouest demande un 4x4 et la saison sèche.", '/blog/rn7-10-jours-itineraire/', 'La RN7 en 10 jours'],
    ['Combien prévoir ?', 'Comptez environ 490 à 690 € par personne pour 10 jours à deux sur la RN7, hors vol international.', '/blog/prix-voyage-madagascar/', 'Le budget poste par poste'],
    ['Où voir des lémuriens ?', "Les espèces changent d'une région à l'autre : indris à l'est, makis catta dans le Sud, sifakas à l'ouest.", '/blog/lemuriens-madagascar/', 'Les lémuriens, route par route'],
  ] },
  en: { h: 'Where to start?', p: 'Plan a trip to Madagascar in this order: the season, the route, then the budget.', items: [
    ['When should you go?', 'Most regions are best from April to November. The East and West coasts have very different climates.', '/blog/quand-partir-madagascar/', 'The climate month by month'],
    ['Which route should you choose?', 'For a first trip, the RN7 is the easiest: paved, varied, with a beach at the end. The West coast needs a 4x4 and the dry season.', '/blog/rn7-10-jours-itineraire/', 'The RN7 in 10 days'],
    ['How much should you plan for?', 'Allow about €490 to €690 per person for 10 days for two on the RN7, excluding the international flight.', '/blog/prix-voyage-madagascar/', 'The budget, item by item'],
    ['Where can you see lemurs?', 'Species change from one region to the next: indris in the east, ring-tailed lemurs in the south, sifakas in the west.', '/blog/lemuriens-madagascar/', 'Lemurs, route by route'],
  ] },
  de: { h: 'Womit anfangen?', p: 'Eine Madagaskar-Reise plant man am besten in dieser Reihenfolge: Reisezeit, Route, Budget.', items: [
    ['Wann reisen?', 'Die meisten Regionen besucht man am besten von April bis November. Ostküste und Westküste haben ein ganz unterschiedliches Klima.', '/blog/quand-partir-madagascar/', 'Das Klima Monat für Monat'],
    ['Welche Route wählen?', 'Für die erste Reise ist die RN7 am einfachsten: asphaltiert, abwechslungsreich und mit Strand am Ziel. Für die Westküste brauchen Sie einen 4x4 und die Trockenzeit.', '/blog/rn7-10-jours-itineraire/', 'Die RN7 in 10 Tagen'],
    ['Wie viel einplanen?', 'Rechnen Sie für 10 Tage zu zweit auf der RN7 mit etwa 490 bis 690 € pro Person, ohne internationalen Flug.', '/blog/prix-voyage-madagascar/', 'Das Budget Punkt für Punkt'],
    ['Wo sieht man Lemuren?', 'Die Arten wechseln von Region zu Region: Indris im Osten, Kattas im Süden, Sifakas im Westen.', '/blog/lemuriens-madagascar/', 'Lemuren, Route für Route'],
  ] },
  it: { h: 'Da dove cominciare?', p: "Un viaggio in Madagascar si prepara in quest'ordine: la stagione, la strada, poi il budget.", items: [
    ['Quando partire?', "La maggior parte delle regioni si visita da aprile a novembre. La costa Est e la costa Ovest hanno climi molto diversi.", '/blog/quand-partir-madagascar/', 'Il clima mese per mese'],
    ['Quale strada scegliere?', "Per un primo viaggio la RN7 è la più semplice: asfaltata, varia e con la spiaggia all'arrivo. La costa Ovest richiede un 4x4 e la stagione secca.", '/blog/rn7-10-jours-itineraire/', 'La RN7 in 10 giorni'],
    ['Quanto prevedere?', 'Calcolate circa 490-690 € a persona per 10 giorni in due sulla RN7, volo internazionale escluso.', '/blog/prix-voyage-madagascar/', 'Il budget voce per voce'],
    ['Dove vedere i lemuri?', "Le specie cambiano da una regione all'altra: indri a est, lemuri catta al sud, sifaka a ovest.", '/blog/lemuriens-madagascar/', 'I lemuri, strada per strada'],
  ] },
  es: { h: '¿Por dónde empezar?', p: 'Un viaje a Madagascar se prepara en este orden: la temporada, la ruta y luego el presupuesto.', items: [
    ['¿Cuándo viajar?', 'La mayoría de las regiones se visitan de abril a noviembre. La costa Este y la costa Oeste tienen climas muy distintos.', '/blog/quand-partir-madagascar/', 'El clima mes a mes'],
    ['¿Qué ruta elegir?', 'Para un primer viaje, la RN7 es la más sencilla: asfaltada, variada y con playa al final. La costa Oeste exige un 4x4 y la estación seca.', '/blog/rn7-10-jours-itineraire/', 'La RN7 en 10 días'],
    ['¿Cuánto prever?', 'Calcule unos 490 a 690 € por persona para 10 días entre dos en la RN7, sin el vuelo internacional.', '/blog/prix-voyage-madagascar/', 'El presupuesto, partida a partida'],
    ['¿Dónde ver lémures?', 'Las especies cambian de una región a otra: indris al este, lémures de cola anillada al sur, sifakas al oeste.', '/blog/lemuriens-madagascar/', 'Los lémures, ruta por ruta'],
  ] },
};
