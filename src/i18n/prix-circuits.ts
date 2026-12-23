import type { Lang } from './index';

// Page Prestations : tableau des prix par circuit et questions fréquentes. Prix = jours × tarif journalier (src/data/site.ts).
type T = { h: string; p: string; cols: [string, string, string, string]; jours: (a: number, b: number) => string; prix: (a: number, b: number) => string; note: string; faqH: string; faq: [string, string][] };
const f = (n: number) => String(n).replace(/\B(?=(\d{3})+$)/g, '\u202f');
export const prixCircuits: Record<Lang, T> = {
  fr: { h: 'Combien coûte une location de 4x4 avec chauffeur à Madagascar ?', p: 'Le calcul est simple : 50 € par jour pour la voiture et le chauffeur, quel que soit le nombre de passagers (4 au maximum).', cols: ['Circuit', 'Durée', 'Voiture + chauffeur', 'Par personne, à 4'], jours: (a, b) => `${a} à ${b} jours`, prix: (a, b) => `${f(a)} à ${f(b)} €`, note: 'Carburant et péages en plus, chiffrés dans votre devis selon la route.', faqH: 'Questions fréquentes', faq: [
    ['Peut-on louer une voiture sans chauffeur à Madagascar ?', 'Certains loueurs le proposent, mais Tripack travaille uniquement avec chauffeur. Entre les nids-de-poule, les pistes de sable et les traversées en bac, la plupart des voyageurs préfèrent laisser le volant à quelqu’un qui connaît la route.'],
    ['Faut-il un 4x4 pour voyager à Madagascar ?', 'Pour la côte Ouest et les Tsingy, oui, c’est indispensable. Sur la RN7, goudronnée, une voiture suffit, mais un 4x4 est plus confortable sur les portions abîmées.'],
    ['Le prix est-il par personne ou par voiture ?', 'Par voiture. À deux, cela fait 25 € chacun par jour ; à quatre, 12,50 €. Les repas et l’hébergement du chauffeur sont à sa charge.'],
    ['Comment réserver ?', 'Envoyez vos dates, le nombre de voyageurs et vos envies avec le formulaire de devis. Vous recevez une proposition détaillée, gratuite et sans engagement.'],
  ] },
  en: { h: 'How much does it cost to hire a 4x4 with a driver in Madagascar?', p: 'The maths is simple: €50 per day for the car and the driver, whatever the number of passengers (4 at most).', cols: ['Tour', 'Length', 'Car + driver', 'Per person, group of 4'], jours: (a, b) => `${a} to ${b} days`, prix: (a, b) => `€${a} to €${b}`, note: 'Fuel and tolls are extra and detailed in your quote, depending on the route.', faqH: 'Frequently asked questions', faq: [
    ['Can you rent a car without a driver in Madagascar?', 'Some rental companies offer it, but Tripack only works with a driver. With potholes, sandy tracks and river ferries, most travellers would rather leave the wheel to someone who knows the road.'],
    ['Do you need a 4x4 in Madagascar?', 'For the West coast and the Tsingy, yes, it is essential. On the paved RN7 an ordinary car will do, but a 4x4 is more comfortable on the damaged stretches.'],
    ['Is the price per person or per car?', 'Per car. For two people that is €25 each per day; for four, €12.50. The driver pays for his own meals and accommodation.'],
    ['How do I book?', 'Send your dates, group size and wishes with the quote form. You receive a detailed proposal, free and with no obligation.'],
  ] },
  de: { h: 'Was kostet ein 4x4 mit Fahrer in Madagaskar?', p: 'Die Rechnung ist einfach: 50 € pro Tag für Auto und Fahrer, egal wie viele Personen mitfahren (höchstens 4).', cols: ['Rundreise', 'Dauer', 'Auto + Fahrer', 'Pro Person, zu viert'], jours: (a, b) => `${a} bis ${b} Tage`, prix: (a, b) => `${f(a)} bis ${f(b)} €`, note: 'Kraftstoff und Mautgebühren kommen hinzu und stehen je nach Route in Ihrem Angebot.', faqH: 'Häufige Fragen', faq: [
    ['Kann man in Madagaskar ein Auto ohne Fahrer mieten?', 'Einige Vermieter bieten das an, Tripack arbeitet aber nur mit Fahrer. Bei Schlaglöchern, Sandpisten und Flussfähren überlassen die meisten Reisenden das Steuer lieber jemandem, der die Strecke kennt.'],
    ['Braucht man in Madagaskar einen Geländewagen?', 'Für die Westküste und die Tsingy ja, dort ist er unverzichtbar. Auf der asphaltierten RN7 reicht ein normales Auto, ein 4x4 ist auf den beschädigten Abschnitten aber bequemer.'],
    ['Gilt der Preis pro Person oder pro Auto?', 'Pro Auto. Zu zweit sind das 25 € pro Person und Tag, zu viert 12,50 €. Der Fahrer zahlt seine Mahlzeiten und seine Unterkunft selbst.'],
    ['Wie bucht man?', 'Schicken Sie Ihre Daten, die Anzahl der Reisenden und Ihre Wünsche über das Angebotsformular. Sie erhalten einen detaillierten Vorschlag, kostenlos und unverbindlich, auf Englisch oder Französisch.'],
  ] },
  it: { h: 'Quanto costa noleggiare un 4x4 con autista in Madagascar?', p: 'Il calcolo è semplice: 50 € al giorno per auto e autista, qualunque sia il numero di passeggeri (massimo 4).', cols: ['Tour', 'Durata', 'Auto + autista', 'A persona, in 4'], jours: (a, b) => `da ${a} a ${b} giorni`, prix: (a, b) => `da ${f(a)} a ${f(b)} €`, note: 'Carburante e pedaggi sono a parte e vengono indicati nel preventivo in base al percorso.', faqH: 'Domande frequenti', faq: [
    ['Si può noleggiare un’auto senza autista in Madagascar?', 'Alcuni noleggiatori lo propongono, ma Tripack lavora solo con autista. Tra buche, piste di sabbia e traghetti sui fiumi, la maggior parte dei viaggiatori preferisce lasciare il volante a chi conosce la strada.'],
    ['Serve un 4x4 in Madagascar?', 'Per la costa Ovest e gli Tsingy sì, è indispensabile. Sulla RN7, asfaltata, basta un’auto normale, ma un 4x4 è più comodo nei tratti rovinati.'],
    ['Il prezzo è a persona o per auto?', 'Per auto. In due sono 25 € a testa al giorno; in quattro, 12,50 €. L’autista provvede da sé a pasti e alloggio.'],
    ['Come si prenota?', 'Inviate date, numero di viaggiatori e desideri con il modulo di preventivo. Riceverete una proposta dettagliata, gratuita e senza impegno, in inglese o in francese.'],
  ] },
  es: { h: '¿Cuánto cuesta alquilar un 4x4 con chófer en Madagascar?', p: 'El cálculo es sencillo: 50 € al día por el coche y el chófer, sea cual sea el número de pasajeros (4 como máximo).', cols: ['Circuito', 'Duración', 'Coche + chófer', 'Por persona, entre 4'], jours: (a, b) => `de ${a} a ${b} días`, prix: (a, b) => `de ${f(a)} a ${f(b)} €`, note: 'El combustible y los peajes van aparte y se detallan en su presupuesto según la ruta.', faqH: 'Preguntas frecuentes', faq: [
    ['¿Se puede alquilar un coche sin conductor en Madagascar?', 'Algunas empresas lo ofrecen, pero Tripack trabaja solo con chófer. Entre baches, pistas de arena y transbordadores, la mayoría de los viajeros prefiere dejar el volante a alguien que conoce la ruta.'],
    ['¿Hace falta un 4x4 en Madagascar?', 'Para la costa Oeste y los Tsingy, sí, es imprescindible. En la RN7, asfaltada, basta un coche normal, pero un 4x4 es más cómodo en los tramos dañados.'],
    ['¿El precio es por persona o por coche?', 'Por coche. Entre dos son 25 € cada uno al día; entre cuatro, 12,50 €. El chófer se paga sus comidas y su alojamiento.'],
    ['¿Cómo se reserva?', 'Envíe sus fechas, el número de viajeros y sus deseos con el formulario de presupuesto. Recibirá una propuesta detallada, gratis y sin compromiso, en inglés o en francés.'],
  ] },
};
export const eur4 = (n: number, lang: Lang) => { const v = (n / 4).toFixed(2).replace(/\.00$/, ''); return lang === 'en' ? `€${v}` : `${v.replace('.', ',')} €`; };
