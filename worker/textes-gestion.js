// Messages de suivi et libellés des documents, dans la langue du client.
// {dates} devient « (6 mars 2027 – 27 mars 2027) » ou rien ; {reponse} devient la phrase « lien » ou « simple ».
export const TEXTES = {
  fr: {
    relance1: 'Bonjour {prenom},\n\nAvez-vous bien reçu notre proposition pour votre voyage à Madagascar{dates} ? Si le circuit, les dates ou le budget ne vous conviennent pas tout à fait, dites-le-nous et nous l’adaptons.\n\n{reponse}\n\nBien cordialement,\n{auteur}',
    relance2: 'Bonjour {prenom},\n\nUn dernier message au sujet de votre voyage à Madagascar{dates}. Souhaitez-vous que nous gardions ces dates pour vous ? Sans nouvelles de votre part, nous les laisserons libres pour d’autres voyageurs. Et si votre projet a changé, pas de souci, un simple mot suffit.\n\n{reponse}\n\nBien cordialement,\n{auteur}',
    depart: 'Bonjour {prenom},\n\nVotre voyage à Madagascar approche{dates} ! Pour vous accueillir, pouvez-vous nous confirmer :\n- votre numéro de vol et votre heure d’arrivée ;\n- le nom de votre premier hôtel ;\n- un numéro WhatsApp joignable pendant le voyage.\n\nLe WhatsApp de Patrick : +261 34 70 909 09.\n\nÀ très bientôt,\n{auteur}',
    avis: 'Bonjour {prenom},\n\nMerci d’avoir voyagé avec nous à Madagascar ! Nous espérons que vous êtes bien rentrés.\n\nSi vous avez deux minutes, votre avis aiderait beaucoup les prochains voyageurs. Vous pouvez aussi y joindre vos photos : https://chauffeurmadagascar.com/avis/#laisser-un-avis\n\nBien cordialement,\n{auteur}',
    lien: 'Vous pouvez nous répondre ici, c’est votre page privée : {lien}', simple: 'Vous pouvez répondre directement à ce message.',
    devis: 'Devis', recu: 'Reçu', du: 'Établi le {date}', pour: 'Client', voyage: 'Voyage', dates: 'Dates', voyageurs: 'Voyageurs',
    voiture: 'Voiture 4x4 avec chauffeur : {jours} jours × {tarif}', autres: 'Carburant, péages et autres frais', total: 'Total', verse: 'Déjà payé', reste: 'Reste à payer', paiements: 'Paiements reçus',
  },
  en: {
    relance1: 'Hello {prenom},\n\nDid you receive our proposal for your trip to Madagascar{dates}? If the route, the dates or the budget are not quite right for you, tell us and we will adapt it.\n\n{reponse}\n\nKind regards,\n{auteur}',
    relance2: 'Hello {prenom},\n\nOne last message about your trip to Madagascar{dates}. Would you like us to keep these dates for you? If we do not hear from you, we will leave them open for other travellers. And if your plans have changed, no problem at all, a quick word is enough.\n\n{reponse}\n\nKind regards,\n{auteur}',
    depart: 'Hello {prenom},\n\nYour trip to Madagascar is coming up{dates}! So that we can welcome you, could you please confirm:\n- your flight number and arrival time;\n- the name of your first hotel;\n- a WhatsApp number where we can reach you during the trip.\n\nPatrick’s WhatsApp: +261 34 70 909 09.\n\nSee you very soon,\n{auteur}',
    avis: 'Hello {prenom},\n\nThank you for travelling with us in Madagascar! We hope you had a good journey home.\n\nIf you have two minutes, your review would really help the next travellers. You can also add your photos: https://chauffeurmadagascar.com/en/avis/#laisser-un-avis\n\nKind regards,\n{auteur}',
    lien: 'You can reply here, this is your private page: {lien}', simple: 'You can simply reply to this message.',
    devis: 'Quote', recu: 'Receipt', du: 'Issued on {date}', pour: 'Client', voyage: 'Trip', dates: 'Dates', voyageurs: 'Travellers',
    voiture: '4x4 with driver: {jours} days × {tarif}', autres: 'Fuel, tolls and other costs', total: 'Total', verse: 'Already paid', reste: 'Balance due', paiements: 'Payments received',
  },
  de: {
    relance1: 'Guten Tag {prenom},\n\nhaben Sie unseren Vorschlag für Ihre Madagaskar-Reise{dates} erhalten? Wenn die Route, die Daten oder das Budget nicht ganz passen, sagen Sie es uns, wir passen den Vorschlag gern an.\n\n{reponse}\n\nMit freundlichen Grüßen\n{auteur}',
    relance2: 'Guten Tag {prenom},\n\neine letzte Nachricht zu Ihrer Madagaskar-Reise{dates}. Sollen wir diese Daten für Sie freihalten? Wenn wir nichts von Ihnen hören, geben wir sie für andere Reisende frei. Und falls sich Ihre Pläne geändert haben, ist das kein Problem, ein kurzes Wort genügt.\n\n{reponse}\n\nMit freundlichen Grüßen\n{auteur}',
    depart: 'Guten Tag {prenom},\n\nIhre Madagaskar-Reise rückt näher{dates}! Damit wir Sie empfangen können, bestätigen Sie uns bitte:\n- Ihre Flugnummer und Ankunftszeit;\n- den Namen Ihres ersten Hotels;\n- eine WhatsApp-Nummer, unter der Sie unterwegs erreichbar sind.\n\nPatricks WhatsApp: +261 34 70 909 09.\n\nBis bald\n{auteur}',
    avis: 'Guten Tag {prenom},\n\nvielen Dank, dass Sie mit uns durch Madagaskar gereist sind! Wir hoffen, Sie sind gut nach Hause gekommen.\n\nWenn Sie zwei Minuten haben, hilft Ihre Bewertung den nächsten Reisenden sehr. Sie können auch Ihre Fotos hinzufügen: https://chauffeurmadagascar.com/de/avis/#laisser-un-avis\n\nMit freundlichen Grüßen\n{auteur}',
    lien: 'Hier können Sie uns antworten, das ist Ihre private Seite: {lien}', simple: 'Sie können einfach auf diese Nachricht antworten.',
    devis: 'Angebot', recu: 'Quittung', du: 'Ausgestellt am {date}', pour: 'Kunde', voyage: 'Reise', dates: 'Reisedaten', voyageurs: 'Reisende',
    voiture: 'Geländewagen mit Fahrer: {jours} Tage × {tarif}', autres: 'Kraftstoff, Maut und weitere Kosten', total: 'Gesamt', verse: 'Bereits bezahlt', reste: 'Noch zu zahlen', paiements: 'Erhaltene Zahlungen',
  },
  it: {
    relance1: 'Buongiorno {prenom},\n\nha ricevuto la nostra proposta per il suo viaggio in Madagascar{dates}? Se l’itinerario, le date o il budget non vanno del tutto bene, ce lo dica e la adattiamo.\n\n{reponse}\n\nCordiali saluti,\n{auteur}',
    relance2: 'Buongiorno {prenom},\n\nun ultimo messaggio sul suo viaggio in Madagascar{dates}. Desidera che teniamo queste date per lei? Senza sue notizie le lasceremo libere per altri viaggiatori. E se il suo progetto è cambiato, nessun problema, basta una parola.\n\n{reponse}\n\nCordiali saluti,\n{auteur}',
    depart: 'Buongiorno {prenom},\n\nil suo viaggio in Madagascar si avvicina{dates}! Per accoglierla, può confermarci:\n- il numero del volo e l’orario di arrivo;\n- il nome del primo hotel;\n- un numero WhatsApp raggiungibile durante il viaggio.\n\nIl WhatsApp di Patrick: +261 34 70 909 09.\n\nA presto,\n{auteur}',
    avis: 'Buongiorno {prenom},\n\ngrazie per aver viaggiato con noi in Madagascar! Speriamo che il rientro sia andato bene.\n\nSe ha due minuti, la sua recensione aiuterebbe molto i prossimi viaggiatori. Può anche aggiungere le sue foto: https://chauffeurmadagascar.com/it/avis/#laisser-un-avis\n\nCordiali saluti,\n{auteur}',
    lien: 'Può risponderci qui, è la sua pagina privata: {lien}', simple: 'Può rispondere direttamente a questo messaggio.',
    devis: 'Preventivo', recu: 'Ricevuta', du: 'Emesso il {date}', pour: 'Cliente', voyage: 'Viaggio', dates: 'Date', voyageurs: 'Viaggiatori',
    voiture: '4x4 con autista: {jours} giorni × {tarif}', autres: 'Carburante, pedaggi e altre spese', total: 'Totale', verse: 'Già pagato', reste: 'Da pagare', paiements: 'Pagamenti ricevuti',
  },
  es: {
    relance1: 'Hola {prenom}:\n\n¿Ha recibido nuestra propuesta para su viaje a Madagascar{dates}? Si la ruta, las fechas o el presupuesto no le convienen del todo, díganoslo y la adaptamos.\n\n{reponse}\n\nUn cordial saludo,\n{auteur}',
    relance2: 'Hola {prenom}:\n\nUn último mensaje sobre su viaje a Madagascar{dates}. ¿Desea que le guardemos estas fechas? Si no tenemos noticias suyas, las dejaremos libres para otros viajeros. Y si su proyecto ha cambiado, no pasa nada, basta con una palabra.\n\n{reponse}\n\nUn cordial saludo,\n{auteur}',
    depart: 'Hola {prenom}:\n\n¡Su viaje a Madagascar se acerca{dates}! Para recibirle, ¿puede confirmarnos:\n- su número de vuelo y la hora de llegada;\n- el nombre de su primer hotel;\n- un número de WhatsApp en el que podamos localizarle durante el viaje?\n\nEl WhatsApp de Patrick: +261 34 70 909 09.\n\nHasta pronto,\n{auteur}',
    avis: 'Hola {prenom}:\n\n¡Gracias por viajar con nosotros en Madagascar! Esperamos que haya tenido un buen regreso.\n\nSi tiene dos minutos, su opinión ayudaría mucho a los próximos viajeros. También puede añadir sus fotos: https://chauffeurmadagascar.com/es/avis/#laisser-un-avis\n\nUn cordial saludo,\n{auteur}',
    lien: 'Puede respondernos aquí, es su página privada: {lien}', simple: 'Puede responder directamente a este mensaje.',
    devis: 'Presupuesto', recu: 'Recibo', du: 'Emitido el {date}', pour: 'Cliente', voyage: 'Viaje', dates: 'Fechas', voyageurs: 'Viajeros',
    voiture: '4x4 con chófer: {jours} días × {tarif}', autres: 'Combustible, peajes y otros gastos', total: 'Total', verse: 'Ya pagado', reste: 'Pendiente de pago', paiements: 'Pagos recibidos',
  },
};
export const remplir = (s, o) => s.replace(/\{(\w+)\}/g, (_, k) => o[k] ?? '');
