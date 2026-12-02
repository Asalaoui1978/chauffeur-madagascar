import type { Lang } from './index';

type T = {
  nav: string; title: string; desc: string; h1: string; intro: string;
  home_h2: string; home_more: string;
  empty: string; leave_h2: string; leave_p: string; leave_btn: string; leave_note: string; wa_msg: string;
  trip: string; months: string[];
};

export const avisUi: Record<Lang, T> = {
  fr: {
    nav: 'Avis des voyageurs', title: 'Avis des voyageurs sur Tripack, chauffeur à Madagascar', desc: "Ce que disent les voyageurs qui ont fait le tour de Madagascar avec Patrick « Tripack », chauffeur-guide privé en 4x4.",
    h1: 'Avis des voyageurs', intro: "Ici, uniquement des avis de voyageurs qui ont roulé avec moi, publiés avec leur accord, tels qu'ils me les ont écrits.",
    home_h2: 'Ce qu’en disent les voyageurs', home_more: 'Lire tous les avis',
    empty: 'Les premiers avis arrivent bientôt.', leave_h2: 'Vous avez voyagé avec Tripack ?',
    leave_p: "Votre avis aide les prochains voyageurs à se décider. Envoyez-le-moi sur WhatsApp en quelques lignes : votre prénom, votre pays, le circuit et ce que vous avez retenu du voyage.",
    leave_btn: 'Envoyer mon avis sur WhatsApp', leave_note: "En l'envoyant, vous acceptez qu'il soit publié sur ce site avec votre prénom et votre pays.",
    wa_msg: "Bonjour Patrick, voici mon avis pour le site (vous pouvez le publier) :\nPrénom :\nPays :\nCircuit et mois du voyage :\nMon avis :",
    trip: 'Voyage', months: ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'],
  },
  en: {
    nav: 'Traveller reviews', title: 'Traveller reviews of Tripack, driver in Madagascar', desc: 'What travellers say after touring Madagascar with Patrick "Tripack", English-speaking private driver-guide with a 4x4.',
    h1: 'Traveller reviews', intro: 'Only reviews from travellers who have been on the road with me, published with their consent, exactly as they wrote them.',
    home_h2: 'What travellers say', home_more: 'Read all reviews',
    empty: 'The first reviews are on their way.', leave_h2: 'Travelled with Tripack?',
    leave_p: 'Your review helps the next travellers decide. Send it to me on WhatsApp in a few lines: your first name, your country, the route and what you remember from the trip.',
    leave_btn: 'Send my review on WhatsApp', leave_note: 'By sending it, you agree that it may be published on this site with your first name and country.',
    wa_msg: "Hi Patrick, here is my review for the website (you can publish it):\nFirst name:\nCountry:\nRoute and month of the trip:\nMy review:",
    trip: 'Trip', months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  },
  de: {
    nav: 'Bewertungen', title: 'Bewertungen von Reisenden über Tripack, Fahrer in Madagaskar', desc: 'Was Reisende sagen, die mit Patrick „Tripack“, englischsprachigem Privatfahrer und Guide mit 4x4, durch Madagaskar gefahren sind.',
    h1: 'Bewertungen von Reisenden', intro: 'Hier stehen nur Bewertungen von Reisenden, die mit mir unterwegs waren, mit ihrer Zustimmung veröffentlicht und so, wie sie sie geschrieben haben.',
    home_h2: 'Was Reisende sagen', home_more: 'Alle Bewertungen lesen',
    empty: 'Die ersten Bewertungen folgen in Kürze.', leave_h2: 'Sind Sie mit Tripack gereist?',
    leave_p: 'Ihre Bewertung hilft den nächsten Reisenden bei der Entscheidung. Schicken Sie sie mir in ein paar Zeilen per WhatsApp: Vorname, Land, Route und was Ihnen von der Reise in Erinnerung geblieben ist. Gern auf Deutsch, Englisch oder Französisch.',
    leave_btn: 'Bewertung per WhatsApp senden', leave_note: 'Mit dem Senden erklären Sie sich einverstanden, dass sie mit Ihrem Vornamen und Ihrem Land auf dieser Website veröffentlicht wird.',
    wa_msg: "Hi Patrick, here is my review for the website (you can publish it):\nFirst name:\nCountry:\nRoute and month of the trip:\nMy review:",
    trip: 'Reise', months: ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'],
  },
  it: {
    nav: 'Recensioni dei viaggiatori', title: 'Recensioni dei viaggiatori su Tripack, autista in Madagascar', desc: 'Cosa dicono i viaggiatori che hanno girato il Madagascar con Patrick «Tripack», autista-guida privato in 4x4.',
    h1: 'Recensioni dei viaggiatori', intro: 'Qui solo recensioni di viaggiatori che hanno viaggiato con me, pubblicate con il loro consenso, così come me le hanno scritte.',
    home_h2: 'Cosa dicono i viaggiatori', home_more: 'Leggere tutte le recensioni',
    empty: 'Le prime recensioni arriveranno presto.', leave_h2: 'Avete viaggiato con Tripack?',
    leave_p: 'La vostra recensione aiuta i prossimi viaggiatori a decidere. Inviatemela su WhatsApp in poche righe: nome, paese, circuito e cosa vi è rimasto del viaggio.',
    leave_btn: 'Inviare la mia recensione su WhatsApp', leave_note: 'Inviandola, accettate che sia pubblicata su questo sito con il vostro nome e il vostro paese.',
    wa_msg: "Hi Patrick, here is my review for the website (you can publish it):\nFirst name:\nCountry:\nRoute and month of the trip:\nMy review:",
    trip: 'Viaggio', months: ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'],
  },
  es: {
    nav: 'Opiniones de viajeros', title: 'Opiniones de viajeros sobre Tripack, chófer en Madagascar', desc: 'Lo que dicen los viajeros que han recorrido Madagascar con Patrick «Tripack», chófer-guía privado en 4x4.',
    h1: 'Opiniones de viajeros', intro: 'Aquí solo hay opiniones de viajeros que han viajado conmigo, publicadas con su permiso, tal como me las escribieron.',
    home_h2: 'Lo que dicen los viajeros', home_more: 'Leer todas las opiniones',
    empty: 'Las primeras opiniones llegarán pronto.', leave_h2: '¿Ha viajado con Tripack?',
    leave_p: 'Su opinión ayuda a los próximos viajeros a decidirse. Envíemela por WhatsApp en pocas líneas: su nombre, su país, el circuito y lo que recuerda del viaje.',
    leave_btn: 'Enviar mi opinión por WhatsApp', leave_note: 'Al enviarla, acepta que se publique en este sitio con su nombre y su país.',
    wa_msg: "Hi Patrick, here is my review for the website (you can publish it):\nFirst name:\nCountry:\nRoute and month of the trip:\nMy review:",
    trip: 'Viaje', months: ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'],
  },
};
