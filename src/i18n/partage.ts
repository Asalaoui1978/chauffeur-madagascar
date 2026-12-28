import type { Lang } from './index';

// Page « Partager un chauffeur » (/partager-chauffeur/). Prix calculés à partir de site.tarifJour dans la vue.
type T = {
  title: string; desc: string; lien: string; h1: string; lead: string;
  prixH: string; prixP: string; cols: [string, string, string, string]; voyageurs: (n: number) => string; prixNote: string;
  etapesH: string; etapes: [string, string][]; franc: string;
  msgH: string; msgP: string; msg: string; copier: string; copie: string;
  accordH: string; accord: string[];
  circuitsH: string;
  faqH: string; faq: [string, string][];
  ctaH: string; ctaP: string; ctaBtn: string; wa: string;
};
export const partageUi: Record<Lang, T> = {
  fr: {
    title: 'Partager un chauffeur à Madagascar pour payer moins', desc: 'Vous voyagez seul ou à deux à Madagascar ? Partagez la voiture et le chauffeur : 50 € par jour à diviser par 2, 3 ou 4. Prix, message à copier et conseils.',
    lien: 'Partager un chauffeur', h1: 'Partager un chauffeur à Madagascar', lead: 'La voiture et Patrick coûtent 50 € par jour, que vous soyez un ou quatre. Avec un seul compagnon de route, vous payez déjà moitié moins.',
    prixH: 'Combien paie chacun ?', prixP: 'Le prix est par voiture, chauffeur compris. Il se divise entre les passagers, 4 au maximum.', cols: ['Voyageurs', 'Par jour', '10 jours', '15 jours'], voyageurs: (n) => (n === 1 ? 'Seul' : `À ${n}`), prixNote: 'Prix par personne, arrondis. Carburant et péages en plus, à partager aussi. Chacun paie ses hôtels, ses repas et ses entrées de parcs.',
    etapesH: 'Comment trouver des compagnons de route ?', etapes: [
      ['Écrivez à Patrick.', 'Donnez vos dates, votre circuit, votre langue et le nombre de places que vous cherchez.'],
      ['Cherchez aussi de votre côté.', 'Publiez le message ci-dessous dans les groupes Facebook et les forums consacrés aux voyages à Madagascar.'],
      ['Parlez-vous avant de décider.', 'Si Patrick reçoit une demande proche de la vôtre, il vous le dit. Il ne transmet votre contact que si vous êtes d’accord.'],
      ['Recevez un seul devis pour le groupe.', 'Patrick chiffre le circuit et le carburant, gratuitement et sans engagement.'],
    ], franc: 'Soyons francs : Patrick n’a pas toujours un autre voyageur aux mêmes dates. Plus vos dates et votre circuit sont souples, plus vous avez de chances.',
    msgH: 'Le message à copier', msgP: 'Remplacez ce qui est entre crochets, puis publiez-le.', msg: 'Bonjour, je pars à Madagascar du [date] au [date] et je cherche 1 à 3 personnes pour partager une voiture avec chauffeur : 50 € par jour pour la voiture, à diviser entre nous, plus le carburant et les péages. Circuit prévu : [circuit]. Mes dates sont [fixes / souples]. Si ça vous tente, écrivez-moi ! Infos sur le chauffeur : {url}', copier: 'Copier le message', copie: 'Copié !',
    accordH: 'À décider ensemble avant de partir', accord: ['Le rythme : départs à l’aube ou grasses matinées, randonnées ou plage.', 'Le partage du carburant et des péages, et qui avance l’argent.', 'Ce qui se passe si quelqu’un annule : les 50 € par jour se divisent alors entre ceux qui restent.', 'Les bagages : à quatre, prenez plutôt des sacs souples que de grosses valises.', 'Un appel vidéo avant de s’engager. Et donnez votre programme à un proche.'],
    circuitsH: 'Les circuits qui se partagent bien', faqH: 'Questions fréquentes', faq: [
      ['Peut-on partir seul avec Patrick ?', 'Oui. Vous payez alors les 50 € par jour en entier, plus le carburant et les péages.'],
      ['Combien de personnes dans la voiture ?', 'Quatre passagers au maximum, en plus de Patrick.'],
      ['Peut-on partager seulement une partie du circuit ?', 'C’est possible si les étapes s’y prêtent, par exemple entre Antananarivo et l’Isalo sur la RN7. Demandez-le dans votre message : Patrick vous dira ce qui est faisable.'],
    ], ctaH: 'Vous avez déjà vos dates ?', ctaP: 'Écrivez à Patrick : il vous dira s’il est libre et s’il a une demande proche de la vôtre.', ctaBtn: 'Proposer mes dates sur WhatsApp', wa: 'Bonjour Tripack, je cherche à partager la voiture avec d’autres voyageurs. Mes dates : … Mon circuit : … Nous sommes … personne(s). Ma langue : …',
  },
  en: {
    title: 'Share a driver in Madagascar and split the cost', desc: 'Travelling solo or as a couple in Madagascar? Share the car and driver: €50 a day split between 2, 3 or 4 people. Prices, a message to copy and tips.',
    lien: 'Share a driver', h1: 'Share a driver in Madagascar', lead: 'The car and Patrick cost €50 a day, whether you are one or four. With just one travel companion, you already pay half.',
    prixH: 'How much does each person pay?', prixP: 'The price is per car, driver included. It is split between the passengers, 4 at most.', cols: ['Travellers', 'Per day', '10 days', '15 days'], voyageurs: (n) => (n === 1 ? 'Solo' : `${n} people`), prixNote: 'Prices per person, rounded. Fuel and tolls are extra and shared too. Everyone pays for their own hotels, meals and park fees.',
    etapesH: 'How do you find travel companions?', etapes: [
      ['Write to Patrick.', 'Give your dates, your route, your language and how many companions you are looking for.'],
      ['Look on your side too.', 'Post the message below in Facebook groups and forums about travel in Madagascar.'],
      ['Talk before you decide.', 'If Patrick receives a request close to yours, he tells you. He only passes on your contact details if you agree.'],
      ['Get one quote for the group.', 'Patrick prices the route and the fuel, free and with no obligation.'],
    ], franc: 'To be honest, Patrick doesn’t always have another traveller on the same dates. The more flexible your dates and route, the better your chances.',
    msgH: 'The message to copy', msgP: 'Replace what is in brackets, then post it.', msg: 'Hello, I am travelling to Madagascar from [date] to [date] and looking for 1 to 3 people to share a car with driver: €50 a day for the car, split between us, plus fuel and tolls. Planned route: [route]. My dates are [fixed / flexible]. If you are interested, write to me! About the driver: {url}', copier: 'Copy the message', copie: 'Copied!',
    accordH: 'What to agree on before you leave', accord: ['The pace: dawn starts or lie-ins, hiking or beach.', 'How you share fuel and tolls, and who pays up front.', 'What happens if someone cancels: the €50 a day is then split between those who remain.', 'Luggage: if there are four of you, bring soft bags rather than big suitcases.', 'A video call before you commit. And leave your plans with someone at home.'],
    circuitsH: 'Routes that are easy to share', faqH: 'Frequently asked questions', faq: [
      ['Can I travel alone with Patrick?', 'Yes. You then pay the full €50 a day, plus fuel and tolls.'],
      ['How many people fit in the car?', 'Four passengers at most, plus Patrick.'],
      ['Can we share only part of the route?', 'It is possible if the stops allow it, for example between Antananarivo and Isalo on the RN7. Ask in your message and Patrick will tell you what is feasible.'],
    ], ctaH: 'Do you already have your dates?', ctaP: 'Write to Patrick: he will tell you whether he is free and whether he has a request close to yours.', ctaBtn: 'Send my dates on WhatsApp', wa: 'Hello Tripack, I would like to share the car with other travellers. My dates: … My route: … Number of people: … My language: …',
  },
  de: {
    title: 'Fahrer in Madagaskar teilen und Kosten sparen', desc: 'Allein oder zu zweit in Madagaskar? Teilen Sie sich Auto und Fahrer: 50 € pro Tag, geteilt durch 2, 3 oder 4. Preise, Mustertext und Tipps.',
    lien: 'Fahrer teilen', h1: 'Einen Fahrer in Madagaskar teilen', lead: 'Auto und Patrick kosten 50 € pro Tag, egal ob Sie allein oder zu viert reisen. Schon mit einer Mitreisenden oder einem Mitreisenden zahlen Sie nur die Hälfte.',
    prixH: 'Wie viel zahlt jeder?', prixP: 'Der Preis gilt pro Auto, Fahrer inklusive. Er wird unter den Fahrgästen geteilt, höchstens 4.', cols: ['Reisende', 'Pro Tag', '10 Tage', '15 Tage'], voyageurs: (n) => (n === 1 ? 'Allein' : `Zu ${['', '', 'zweit', 'dritt', 'viert'][n]}`), prixNote: 'Preise pro Person, gerundet. Kraftstoff und Maut kommen hinzu und werden ebenfalls geteilt. Hotels, Mahlzeiten und Parkeintritte zahlt jeder selbst.',
    etapesH: 'Wie findet man Mitreisende?', etapes: [
      ['Schreiben Sie Patrick.', 'Nennen Sie auf Englisch oder Französisch Ihre Daten, Ihre Route, Ihre Sprache und wie viele Mitreisende Sie suchen.'],
      ['Suchen Sie auch selbst.', 'Veröffentlichen Sie den Text unten in Facebook-Gruppen und Foren zu Reisen in Madagaskar.'],
      ['Sprechen Sie miteinander, bevor Sie entscheiden.', 'Erhält Patrick eine Anfrage, die zu Ihrer passt, sagt er es Ihnen. Ihre Kontaktdaten gibt er nur mit Ihrem Einverständnis weiter.'],
      ['Sie erhalten ein Angebot für die Gruppe.', 'Patrick berechnet Route und Kraftstoff, kostenlos und unverbindlich.'],
    ], franc: 'Ehrlich gesagt: Patrick hat nicht immer andere Reisende mit denselben Daten. Je flexibler Daten und Route sind, desto besser stehen die Chancen.',
    msgH: 'Der Text zum Kopieren', msgP: 'Ersetzen Sie die Angaben in Klammern und veröffentlichen Sie den Text.', msg: 'Hallo, ich reise vom [Datum] bis [Datum] nach Madagaskar und suche 1 bis 3 Personen, um ein Auto mit Fahrer zu teilen: 50 € pro Tag für das Auto, durch uns geteilt, plus Kraftstoff und Maut. Geplante Route: [Route]. Meine Daten sind [fest / flexibel]. Bei Interesse schreibt mir! Infos zum Fahrer: {url}', copier: 'Text kopieren', copie: 'Kopiert!',
    accordH: 'Was Sie vor der Abreise klären sollten', accord: ['Das Tempo: Aufbruch bei Tagesanbruch oder ausschlafen, wandern oder Strand.', 'Wie Kraftstoff und Maut geteilt werden und wer das Geld auslegt.', 'Was passiert, wenn jemand absagt: Die 50 € pro Tag teilen sich dann die übrigen Reisenden.', 'Das Gepäck: Zu viert nehmen Sie besser weiche Taschen als große Koffer.', 'Ein Videoanruf, bevor Sie zusagen. Und geben Sie Ihren Reiseplan jemandem zu Hause.'],
    circuitsH: 'Routen, die sich gut teilen lassen', faqH: 'Häufige Fragen', faq: [
      ['Kann ich allein mit Patrick reisen?', 'Ja. Sie zahlen dann die vollen 50 € pro Tag plus Kraftstoff und Maut.'],
      ['Wie viele Personen passen ins Auto?', 'Höchstens vier Fahrgäste, zusätzlich zu Patrick.'],
      ['Kann man auch nur einen Teil der Route teilen?', 'Das ist möglich, wenn die Etappen passen, zum Beispiel zwischen Antananarivo und dem Isalo auf der RN7. Fragen Sie in Ihrer Nachricht: Patrick sagt Ihnen, was machbar ist.'],
    ], ctaH: 'Stehen Ihre Daten schon fest?', ctaP: 'Schreiben Sie Patrick auf Englisch oder Französisch: Er sagt Ihnen, ob er frei ist und ob eine passende Anfrage vorliegt.', ctaBtn: 'Meine Daten per WhatsApp senden', wa: 'Hello Tripack, I would like to share the car with other travellers. My dates: … My route: … Number of people: … My language: German (from your German website)',
  },
  it: {
    title: 'Dividere un autista in Madagascar e spendere meno', desc: 'Viaggiate da soli o in due in Madagascar? Dividete auto e autista: 50 € al giorno diviso 2, 3 o 4. Prezzi, messaggio da copiare e consigli.',
    lien: 'Dividere un autista', h1: 'Dividere un autista in Madagascar', lead: 'L’auto e Patrick costano 50 € al giorno, che siate uno o quattro. Con un solo compagno di viaggio pagate già la metà.',
    prixH: 'Quanto paga ciascuno?', prixP: 'Il prezzo è per auto, autista compreso. Si divide tra i passeggeri, 4 al massimo.', cols: ['Viaggiatori', 'Al giorno', '10 giorni', '15 giorni'], voyageurs: (n) => (n === 1 ? 'Da soli' : `In ${n}`), prixNote: 'Prezzi a persona, arrotondati. Carburante e pedaggi sono a parte e si dividono anche quelli. Ognuno paga i propri hotel, pasti e ingressi ai parchi.',
    etapesH: 'Come trovare compagni di viaggio?', etapes: [
      ['Scrivete a Patrick.', 'Indicate, in inglese o in francese, le date, il percorso, la vostra lingua e quanti compagni cercate.'],
      ['Cercate anche voi.', 'Pubblicate il messaggio qui sotto nei gruppi Facebook e nei forum dedicati ai viaggi in Madagascar.'],
      ['Parlatevi prima di decidere.', 'Se Patrick riceve una richiesta simile alla vostra, ve lo dice. Dà il vostro contatto solo se siete d’accordo.'],
      ['Ricevete un solo preventivo per il gruppo.', 'Patrick calcola percorso e carburante, gratis e senza impegno.'],
    ], franc: 'Siamo sinceri: Patrick non ha sempre un altro viaggiatore nelle stesse date. Più le date e il percorso sono flessibili, più avete possibilità.',
    msgH: 'Il messaggio da copiare', msgP: 'Sostituite le parti tra parentesi, poi pubblicatelo.', msg: 'Ciao, vado in Madagascar dal [data] al [data] e cerco da 1 a 3 persone per dividere un’auto con autista: 50 € al giorno per l’auto, da dividere tra noi, più carburante e pedaggi. Percorso previsto: [percorso]. Le mie date sono [fisse / flessibili]. Se vi interessa, scrivetemi! Info sull’autista: {url}', copier: 'Copiare il messaggio', copie: 'Copiato!',
    accordH: 'Da decidere insieme prima di partire', accord: ['Il ritmo: partenze all’alba o risvegli con calma, trekking o spiaggia.', 'Come dividere carburante e pedaggi, e chi anticipa i soldi.', 'Che cosa succede se qualcuno annulla: i 50 € al giorno si dividono tra chi resta.', 'I bagagli: in quattro, meglio borse morbide che valigie grandi.', 'Una videochiamata prima di impegnarsi. E lasciate il vostro programma a una persona di fiducia.'],
    circuitsH: 'I percorsi facili da condividere', faqH: 'Domande frequenti', faq: [
      ['Posso viaggiare da solo con Patrick?', 'Sì. In quel caso pagate per intero i 50 € al giorno, più carburante e pedaggi.'],
      ['Quante persone entrano in auto?', 'Quattro passeggeri al massimo, oltre a Patrick.'],
      ['Si può condividere solo una parte del percorso?', 'È possibile se le tappe lo permettono, per esempio tra Antananarivo e l’Isalo sulla RN7. Chiedetelo nel messaggio: Patrick vi dirà che cosa è fattibile.'],
    ], ctaH: 'Avete già le date?', ctaP: 'Scrivete a Patrick in inglese o in francese: vi dirà se è libero e se ha una richiesta simile alla vostra.', ctaBtn: 'Inviare le mie date su WhatsApp', wa: 'Hello Tripack, I would like to share the car with other travellers. My dates: … My route: … Number of people: … My language: Italian (from your Italian website)',
  },
  es: {
    title: 'Compartir chófer en Madagascar y pagar menos', desc: '¿Viaja solo o en pareja a Madagascar? Comparta el coche y el chófer: 50 € al día entre 2, 3 o 4 personas. Precios, mensaje para copiar y consejos.',
    lien: 'Compartir chófer', h1: 'Compartir chófer en Madagascar', lead: 'El coche y Patrick cuestan 50 € al día, tanto si viaja solo como si son cuatro. Con un solo compañero de viaje ya paga la mitad.',
    prixH: '¿Cuánto paga cada uno?', prixP: 'El precio es por coche, con el chófer incluido. Se divide entre los pasajeros, 4 como máximo.', cols: ['Viajeros', 'Al día', '10 días', '15 días'], voyageurs: (n) => (n === 1 ? 'Solo' : `Entre ${n}`), prixNote: 'Precios por persona, redondeados. El combustible y los peajes van aparte y también se comparten. Cada uno paga sus hoteles, comidas y entradas a los parques.',
    etapesH: '¿Cómo encontrar compañeros de viaje?', etapes: [
      ['Escriba a Patrick.', 'Indique, en inglés o en francés, sus fechas, su ruta, su idioma y cuántos compañeros busca.'],
      ['Busque también por su cuenta.', 'Publique el mensaje de abajo en los grupos de Facebook y los foros sobre viajes a Madagascar.'],
      ['Hablen antes de decidir.', 'Si Patrick recibe una solicitud parecida a la suya, se lo dice. Solo da su contacto si usted está de acuerdo.'],
      ['Reciba un único presupuesto para el grupo.', 'Patrick calcula la ruta y el combustible, gratis y sin compromiso.'],
    ], franc: 'Seamos sinceros: Patrick no siempre tiene otro viajero en las mismas fechas. Cuanto más flexibles sean sus fechas y su ruta, más posibilidades tendrá.',
    msgH: 'El mensaje para copiar', msgP: 'Sustituya lo que está entre corchetes y publíquelo.', msg: 'Hola, viajo a Madagascar del [fecha] al [fecha] y busco de 1 a 3 personas para compartir un coche con chófer: 50 € al día por el coche, a repartir entre nosotros, más combustible y peajes. Ruta prevista: [ruta]. Mis fechas son [fijas / flexibles]. Si te interesa, ¡escríbeme! Información sobre el chófer: {url}', copier: 'Copiar el mensaje', copie: '¡Copiado!',
    accordH: 'Qué acordar antes de salir', accord: ['El ritmo: salidas al amanecer o mañanas tranquilas, senderismo o playa.', 'Cómo se reparten el combustible y los peajes, y quién adelanta el dinero.', 'Qué pasa si alguien cancela: los 50 € al día se reparten entre los que quedan.', 'El equipaje: si son cuatro, mejor bolsas blandas que maletas grandes.', 'Una videollamada antes de comprometerse. Y deje su plan de viaje a alguien de confianza.'],
    circuitsH: 'Rutas fáciles de compartir', faqH: 'Preguntas frecuentes', faq: [
      ['¿Puedo viajar solo con Patrick?', 'Sí. En ese caso paga los 50 € al día completos, más combustible y peajes.'],
      ['¿Cuántas personas caben en el coche?', 'Cuatro pasajeros como máximo, además de Patrick.'],
      ['¿Se puede compartir solo una parte de la ruta?', 'Es posible si las etapas lo permiten, por ejemplo entre Antananarivo y el Isalo por la RN7. Pregúntelo en su mensaje: Patrick le dirá qué es viable.'],
    ], ctaH: '¿Ya tiene sus fechas?', ctaP: 'Escriba a Patrick en inglés o en francés: le dirá si está libre y si tiene una solicitud parecida a la suya.', ctaBtn: 'Enviar mis fechas por WhatsApp', wa: 'Hello Tripack, I would like to share the car with other travellers. My dates: … My route: … Number of people: … My language: Spanish (from your Spanish website)',
  },
};
