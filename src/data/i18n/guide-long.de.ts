import type { GuideLong } from './types';

const fees = "In den von Madagascar National Parks verwalteten Parks zahlen ausländische Erwachsene je nach Park 45.000, 55.000 oder 65.000 Ariary pro Tag (Dezember 2026). Die zum 1. November 2026 geplante starke Erhöhung wurde ausgesetzt: Prüfen Sie den Tarif am Ticketschalter, wo bar in Ariary bezahlt wird.";

export const guideLong: Record<string, GuideLong> = {
  andasibe: {
    sections: [
      { h: "Der Gesang des Indri", p: [
        "Andasibe ist zuerst ein Klang. Morgens rollt ein langer, eindringlicher Ruf durch den Wald und wird von Hügel zu Hügel beantwortet: Es ist der Indri, der größte lebende Lemur, der nur in freier Wildbahn überlebt. Die Indri-Familien im Reservat Analamazaotra sind an Menschen gewöhnt, mit einem guten Guide ist eine Begegnung also fast sicher.",
        "Der Nationalpark Andasibe-Mantadia hat zwei Sektoren. Analamazaotra, direkt neben dem Dorf, ist am leichtesten zugänglich: Wege von ein bis vier Stunden, wenig Steigung, und die Indris sind da. Mantadia, weiter entfernt an einer Piste, ist ein wilderer, steilerer Primärwald für alle, die länger wandern und den Diademsifaka sehen möchten, einen der schönsten Lemuren der Insel.",
      ]},
      { h: "Was man an einem Tag sieht", p: [
        "Neben den Indris begegnet man oft Braunen Makis, Grauen Bambuslemuren, Riesenchamäleons (darunter das Parsons Chamäleon), bunten Fröschen und vielen endemischen Vögeln. Der Wald ist das ganze Jahr feucht: Die Vegetation ist dicht, überall Baumfarne und Orchideen.",
        "Abends zeigt eine Nachtwanderung am Waldrand Mausmakis, auf Ästen schlafende Chamäleons und die erstaunlichen Insekten des Regenwalds. Oft der Lieblingsmoment der Kinder.",
      ]},
      { h: "Wie lange bleiben?", p: [
        "Andasibe ist der perfekte Ausflug ab Tana, zu Beginn oder am Ende Ihrer Reise. Eine Übernachtung vor Ort ist sehr zu empfehlen: am Nachmittag ankommen, die Nachtwanderung machen und am nächsten Morgen früh in den Wald gehen, wenn die Indris singen. Ein Tagesausflug ist möglich, aber man verbringt dann mehr Zeit auf der Straße als im Wald.",
        "Mit zwei Nächten lassen sich Mantadia oder ein nahes Gemeindereservat ergänzen, vielleicht auch die Lemureninsel von Vakona, touristischer, aber bei Familien beliebt.",
      ]},
      { h: "Die Straße ab Tana", p: [
        "Wir verlassen die Hauptstadt nach Osten über die RN2, die Straße nach Tamatave. Sie ist asphaltiert und führt durch Hügel, Reisfelder und Dörfer am Straßenrand, wo man Obst kaufen kann. Es sind etwa 150 km, drei bis vier Stunden, je nach Verkehr aus Tana heraus und den Lastwagen vom Hafen.",
      ]},
    ],
    pratique: [
      ["Entfernung ab Tana", "Etwa 150 km über die RN2, 3 bis 4 Std. Fahrt"],
      ["Empfohlener Aufenthalt", "Mindestens 1 Nacht, 2 Nächte für Mantadia"],
      ["Beste Reisezeit", "Ganzjährig; September bis Dezember oft trockener und angenehm"],
      ["Eintritt und Guide", "Örtlicher Guide vorgeschrieben. " + fees],
      ["Unterkunft", "Lodges und Hotels im Dorf Andasibe für jedes Budget"],
    ],
  },

  isalo: {
    sections: [
      { h: "Eine Westernkulisse im Herzen des Südens", p: [
        "Nach den Reisfeldern des Hochlands und der Leere des Horombe-Plateaus erhebt sich der Isalo wie eine von Wind und Wasser geformte Sandsteinmauer. Das Massiv ist von tiefen Schluchten durchzogen, mit Bächen, gesäumt von Palmen und Schraubenbäumen: In wenigen Minuten geht es von einer Wüstenlandschaft in eine Oase.",
        "Einer der meistbesuchten Parks Madagaskars, und das zu Recht. Alle lieben ihn: Wanderer für seine Wege, Familien für seine Naturpools, Fotografen für seine Farben bei Sonnenuntergang.",
      ]},
      { h: "Wanderungen, die man nicht verpassen sollte", p: [
        "Der Naturpool ist der Klassiker: einige Stunden auf dem Plateau, dann ein klares Becken am Fuß eines kleinen Wasserfalls zwischen Schraubenbäumen. Man kann dort baden. Der Rundweg kombiniert den Naturpool oft mit Aussichtspunkten über das Massiv.",
        "Der Canyon des Makis und der Canyon des Rats führen in eine schmale, kühle Schlucht. Oft sieht man Braune Makis und Larvensifakas von Baum zu Baum springen. Für geübte Wanderer gibt es Tagestouren und sogar mehrtägige Treks mit Übernachtung im Zelt.",
        "Am Ende des Tages treffen sich alle am Isalo-Fenster, einem natürlichen Felsbogen, durch den man die Sonne untergehen sieht. Ich fahre Sie hin; zu laufen gibt es fast nichts.",
      ]},
      { h: "Ranohira, das Basisdorf", p: [
        "Das Dorf Ranohira an der RN7 ist das Tor zum Park: Hier zahlt man den Eintritt und trifft seinen Guide. Die Unterkünfte reichen von kleinen Pensionen bis zu gehobenen Lodges, manche mitten in den Felsen mit herrlicher Aussicht.",
        "Ich empfehle zwei Nächte: einen ganzen Tag im Park und einen halben Tag für das Fenster und zum Ausruhen. Mit nur einer Nacht sieht man nur einen Teil des Isalo und fährt enttäuscht weiter.",
      ]},
      { h: "Hitze und Planung", p: [
        "Mittags ist es sehr heiß, besonders von Oktober bis März. Wir starten früh, mit viel Wasser, Hut und Sonnencreme. Geschlossene Wanderschuhe sind unverzichtbar, denn die Wege sind steinig. Ich warte am Ende der Wanderung mit kaltem Wasser auf Sie.",
      ]},
    ],
    pratique: [
      ["Anreise", "An der RN7, etwa 240 km vor Tulear; Parkeingang in Ranohira"],
      ["Empfohlener Aufenthalt", "2 Nächte in Ranohira"],
      ["Beste Reisezeit", "April bis November; sehr heiß von Dezember bis März"],
      ["Eintritt und Guide", "Örtlicher Guide vorgeschrieben. " + fees],
      ["Mitnehmen", "Wasser, Hut, Sonnencreme, Badesachen, geschlossene Schuhe"],
    ],
  },

  "tsingy-de-bemaraha": {
    sections: [
      { h: "Ein steinerner Wald, UNESCO-Welterbe", p: [
        "Die Tsingy de Bemaraha sind ein riesiges Kalksteinplateau, das das Regenwasser über Millionen Jahre zu klingenscharfen Nadeln geformt hat. „Tsingy“ soll „wo man nicht barfuß gehen kann“ bedeuten. Die Stätte gehört zum UNESCO-Welterbe und ist für viele Reisende der Höhepunkt ihrer Reise.",
        "Das Dorf Bekopaka am Ufer des Manambolo ist der Ausgangspunkt für den Parkbesuch. Bleiben Sie mindestens zwei Nächte, um beide großen Rundwege ohne Eile zu machen.",
      ]},
      { h: "Grands Tsingy und Petits Tsingy", p: [
        "Die Grands Tsingy liegen etwa eine Autostunde nördlich von Bekopaka. Der Rundweg ist luftig: Man bewegt sich mit Klettergurt über Klettersteigabschnitte, steigt Leitern hinauf, überquert Hängebrücken über Felsspalten und erreicht Aussichtspunkte über einem Meer grauer Nadeln. Man braucht eine gewisse Fitness und darf keine Höhenangst haben.",
        "Die Petits Tsingy nahe dem Dorf sind leichter zugänglich und geben bereits einen sehr guten Eindruck. Sie eignen sich für Familien und alle, die keinen Klettersteig wollen. Viele ergänzen eine Einbaumfahrt durch die Schluchten des Manambolo, zwischen Felswänden und Höhlen.",
        "Im Trockenwald des Parks leben der ganz weiße Deckens Sifaka, Braune Makis und viele Vögel.",
      ]},
      { h: "Die Anreise: ein echtes 4x4-Abenteuer", p: [
        "Ab Morondava geht es auf der Piste nach Norden: etwa 200 km, ein langer Tag von 8 bis 10 Stunden. Bei Belo-sur-Tsiribihina überquert man die Tsiribihina mit der Fähre, kurz vor Bekopaka dann den Manambolo. Die Piste ist staubig und manchmal stark ausgefahren; ein 4x4 in gutem Zustand mit einem Fahrer, der sie kennt, ist unverzichtbar.",
        "Man kann die Fahrt mit einer Übernachtung beim Wald von Kirindy oder in Belo-sur-Tsiribihina unterbrechen. Insgesamt sollten Sie ab Morondava mindestens vier Tage hin und zurück einplanen und ab Tana auf der Straße eine Woche.",
      ]},
      { h: "Wann reisen?", p: [
        "Der Park ist nur in der Trockenzeit zugänglich, meist von Mai bis Mitte November. Die Öffnung hängt vom Zustand der Piste nach der Regenzeit ab: Anfang Mai können manche Rundwege noch geschlossen sein, und gehobene Hotels öffnen manchmal später. Von Dezember bis April ist die Piste meist unpassierbar. Ich prüfe die genauen Daten jedes Jahr, bevor ich eine Reise bestätige.",
      ]},
    ],
    pratique: [
      ["Anreise", "Ab Morondava: etwa 200 km Piste, 8 bis 10 Std. im 4x4, 2 Fährüberfahrten"],
      ["Empfohlener Aufenthalt", "Mindestens 4 Tage hin und zurück ab Morondava, davon 2 Nächte in Bekopaka"],
      ["Saison", "Nur Trockenzeit, meist Mai bis Mitte November (jedes Jahr prüfen)"],
      ["Eintritt und Guide", "Guide vorgeschrieben; der Eintritt der Tsingy ist teurer als in anderen Parks. " + fees],
      ["Mitnehmen", "Handschuhe, geschlossene Schuhe mit guter Sohle, Stirnlampe, Wasser"],
    ],
  },

  "allee-des-baobabs": {
    sections: [
      { h: "Das Bild Madagaskars", p: [
        "Etwa zwanzig Kilometer von Morondava entfernt führt eine rote Erdpiste zwischen rund zwanzig riesigen Baobabs hindurch, die in einer Reihe stehen. Es sind Adansonia grandidieri, die majestätischsten Baobabs Madagaskars, mit glatten, geraden Stämmen von über 25 Metern Höhe. Einige sollen mehrere Jahrhunderte alt sein. Die Stätte ist als Naturdenkmal geschützt.",
        "Die Baobabs sind Überlebende eines alten dichten Waldes, der im Lauf der Zeit für die Landwirtschaft gerodet wurde. Sie stehen zwischen Reisfeldern und Äckern, was ihre Silhouette noch eindrucksvoller macht.",
      ]},
      { h: "Sonnenuntergang oder Sonnenaufgang?", p: [
        "Der Sonnenuntergang ist der berühmteste Moment: Die Stämme färben sich orange, der Himmel leuchtet hinter den Bäumen, und Zebukarren rollen über die Piste. Aber dann sind auch alle da.",
        "Mein Rat: Kommen Sie zum Sonnenaufgang zurück. Es sind kaum Leute da, das Licht ist weich, und die Spiegelungen in den Tümpeln nach der Regenzeit sind herrlich. Fotografen bevorzugen oft den Morgen.",
      ]},
      { h: "Rund um die Allee", p: [
        "Wenige Kilometer entfernt stehen die „verliebten Baobabs“, zwei ineinander verschlungene Stämme mit einer schönen Legende, und der heilige Baobab, umgeben von Opfergaben, den man respektvoll und nach den Anweisungen der Dorfbewohner besucht.",
        "Die Allee liegt auf dem Weg nach Kirindy und zu den Tsingy: Oft besucht man sie am ersten Abend nach der Ankunft in Morondava und kommt auf dem Weg nach Norden noch einmal vorbei. Sie lässt sich auch gut mit einer Einbaumfahrt in die Mangroven von Morondava verbinden.",
      ]},
      { h: "Braucht man einen 4x4?", p: [
        "Nein, die Allee ist ab Morondava mit dem Auto erreichbar, über eine gute Straße und dann einige Kilometer Piste. Ein 4x4 wird unverzichtbar, sobald man weiter nach Kirindy, Belo-sur-Tsiribihina oder zu den Tsingy fährt, und für die große Küstenpiste nach Belo-sur-Mer.",
      ]},
    ],
    pratique: [
      ["Anreise", "Etwa 20 km nördlich von Morondava, 30 bis 45 Min."],
      ["Bester Moment", "Sonnenaufgang (ruhig) oder Sonnenuntergang (Atmosphäre)"],
      ["Zeitbedarf", "1 bis 2 Stunden vor Ort"],
      ["Fahrzeug", "Ein Auto genügt; 4x4 für die Weiterfahrt nach Kirindy und zu den Tsingy"],
      ["Respekt", "Nicht auf die Bäume oder Gräber klettern; fragen, bevor man Menschen fotografiert"],
    ],
  },

  ranomafana: {
    sections: [
      { h: "Regenwald nur einen Schritt von der RN7 entfernt", p: [
        "Ranomafana bedeutet auf Madagassisch „heißes Wasser“, nach den heißen Quellen des Dorfes. Der Nationalpark schützt einen Bergregenwald, der zusammen mit den anderen Regenwäldern von Atsinanana zum UNESCO-Welterbe gehört. Er wurde gegründet, nachdem man 1986 den Goldenen Bambuslemur entdeckt hatte, eine bis dahin unbekannte Art.",
        "Nach Ambositra verlässt man die RN7, und nach wenigen Kilometern ändert sich die Landschaft völlig: Kahle Hügel weichen dichtem Wald, Sturzbächen und Wasserfällen.",
      ]},
      { h: "Was man sieht", p: [
        "Mit einem örtlichen Guide sucht man Bambuslemuren (den Goldenen und den Großen Bambuslemur), den Milne-Edwards-Sifaka, Rotbauchmakis und Braune Makis. Der Wald ist auch ein Paradies für Chamäleons, Frösche und Vögel.",
        "Die Nachtwanderung entlang der Straße am Parkrand ist ein Höhepunkt: Die Guides entdecken schlafende Chamäleons, fast unsichtbare Plattschwanzgeckos und Mausmakis auf Nahrungssuche.",
      ]},
      { h: "Wie lange bleiben?", p: [
        "Zwei Nächte sind ideal: am Nachmittag ankommen für die Nachtwanderung, den nächsten Vormittag im Park verbringen und am Ende des Tages die heißen Becken des Dorfes genießen. Die Rundwege dauern je nach Kondition zwei Stunden bis einen ganzen Tag.",
        "Ranomafana ist auch eine gute Basis für die Teeplantagen von Sahambavy und die obere Altstadt von Fianarantsoa, etwa zwei Stunden entfernt.",
      ]},
      { h: "Den Besuch vorbereiten", p: [
        "Es regnet oft, selbst in der Trockenzeit: Regenjacke und rutschfeste Schuhe mitnehmen, die Wege sind rutschig und steil. In der Regenzeit gibt es Blutegel: lange Socken, Hose in die Socken stecken. Gehen Sie frühmorgens los, wenn die Lemuren am aktivsten sind.",
      ]},
    ],
    pratique: [
      ["Anreise", "Abstecher über die RN25 von der RN7, zwischen Ambositra und Fianarantsoa"],
      ["Empfohlener Aufenthalt", "2 Nächte"],
      ["Beste Reisezeit", "April bis Dezember; mehr Regen von Januar bis März"],
      ["Eintritt und Guide", "Örtlicher Guide vorgeschrieben. " + fees],
      ["Mitnehmen", "Regenjacke, Wanderschuhe, Stirnlampe für die Nacht"],
    ],
  },

  "nosy-be": {
    sections: [
      { h: "Die Duftinsel", p: [
        "Nosy Be ist die große Insel im Nordwesten, bekannt für ihre Strände, ihr warmes Wasser und den Duft von Ylang-Ylang, dessen Blüten in der Parfümherstellung verwendet werden. Es ist das am besten erschlossene Badeziel Madagaskars, mit Hotels für jedes Budget, und Ausgangspunkt vieler Bootsausflüge.",
        "Die meisten Reisenden fliegen hin. Mit Tripack können Sie ab Tana auch auf der Straße anreisen: eine echte, einwöchige Reise durch den Westen und Norden, die mit dem Boot endet.",
      ]},
      { h: "Was tun auf Nosy Be?", p: [
        "Steigen Sie auf den Mont Passot, den höchsten Punkt der Insel, zum Sonnenuntergang über den Kraterseen. Besuchen Sie die Ylang-Ylang-Destillerien und die Vanille- und Pfefferplantagen. Wandern Sie im Nationalpark Lokobe, einem Primärwald mit Mohrenmakis und Pantherchamäleons.",
        "Rund um die Insel führen Bootsausflüge nach Nosy Komba, der Lemureninsel, nach Nosy Tanikely, einem Meeresschutzgebiet, ideal zum Schnorcheln mit Schildkröten, und nach Nosy Iranja mit seiner Sandbank. Zum Jahresende sieht man vor der Küste oft Walhaie: Fragen Sie vor Ort nach der Saison.",
      ]},
      { h: "Die Straße ab Tana", p: [
        "Auf der Straße sind es etwa 1.100 km. Es geht durch den Park Ankarafantsika und seine Trockenwälder, die Hafenstadt Mahajanga mit ihrem roten Talkessel, dann über die RN6 nach Ambanja und ins Sambirano-Tal, wo der beste Kakao der Insel wächst. Das Auto bleibt im Hafen von Ankify, von dort erreicht ein Schnellboot Hell-Ville in etwa 45 Minuten.",
        "Ein Teil der RN6 ist sehr schlecht: Ein 4x4 ist empfehlenswert, und man fährt die Strecke in der Trockenzeit. Ich setze Sie am Boot ab und kann Sie bei Ihrer Rückkehr abholen, um nach Diego-Suarez weiterzufahren oder nach Tana zurückzukehren.",
      ]},
      { h: "Wie viele Tage?", p: [
        "Auf der Insel sollten Sie mindestens vier oder fünf Tage einplanen, um die Strände zu genießen und zwei oder drei Bootsausflüge zu machen. Mit der Straße ab Tana passt eine komplette Reise in zwei Wochen.",
      ]},
    ],
    pratique: [
      ["Anreise", "Flug ab Tana oder Straße bis Ankify (etwa 1.100 km), dann Boot (≈ 45 Min.)"],
      ["Empfohlener Aufenthalt", "4 bis 5 Tage auf der Insel; 5 bis 6 Tage Straße ab Tana"],
      ["Beste Reisezeit", "April bis Dezember; Regenzeit von Januar bis März"],
      ["Auf der Insel", "Der 4x4 bleibt in Ankify; auf der Insel Taxis, Roller und Boote"],
      ["Park Lokobe", "Guide vorgeschrieben. " + fees],
    ],
  },

  morondava: {
    sections: [
      { h: "Hauptstadt des Menabe", p: [
        "Morondava ist eine kleine, heiße und ruhige Küstenstadt an der Straße von Mosambik. Sie ist die Hauptstadt der Region Menabe und Ausgangspunkt der schönsten Ausflüge im Westen: Baobab-Allee, Wald von Kirindy, Tsingy de Bemaraha und im Süden Belo-sur-Mer.",
        "Die Stadt lebt vom Fischfang, vom Reisanbau und vom Tourismus. Die Uferpromenade, der Strand von Nosy Kely und die Sonnenuntergänge über dem Ozean machen sie zu einem angenehmen Halt zwischen zwei Pistentagen.",
      ]},
      { h: "Sehenswertes in der Stadt und Umgebung", p: [
        "Die Baobab-Allee, etwa zwanzig Kilometer entfernt, bei Sonnenuntergang oder Sonnenaufgang. Die Mangroven, im Einbaum mit Fischern erkundet. Das Fischerdorf Betania auf der anderen Seite der Flussmündung, per Einbaum erreichbar. Die mit Schnitzereien geschmückten Gräber der Sakalava, die man respektvoll und mit Guide besucht.",
        "Weiter entfernt ist der Wald von Kirindy (etwa 60 km) der beste Ort des Landes, um die Fossa zu sehen, und der Ausgangspunkt zu den Tsingy.",
      ]},
      { h: "Anreise nach Morondava", p: [
        "Auf der Straße ab Tana nimmt man die RN7 bis Antsirabe, dann die RN34 und RN35 über Miandrivazo: etwa 650 km, zwei Tage mit einer Übernachtung. Die Straße ist asphaltiert, aber manche Abschnitte sind beschädigt.",
        "Es gibt auch Flüge zwischen Tana und Morondava. Wenn Sie mit dem Flugzeug ankommen, kann ich Sie am Flughafen von Morondava abholen (die Anfahrt des Fahrzeugs ist dann im Angebot enthalten) oder Sie am Ende der Reise dort absetzen, damit Sie nicht zurückfahren müssen.",
        "Für Abenteurer verbindet die große Küstenpiste Morondava über Belo-sur-Mer, Morombe und Andavadoaka mit Tulear, im 4x4 und in der Trockenzeit.",
      ]},
    ],
    pratique: [
      ["Entfernung ab Tana", "Etwa 650 km, 2 Tage auf der Straße; Inlandsflüge möglich"],
      ["Empfohlener Aufenthalt", "2 Nächte für Stadt und Baobabs; 5 bis 6 Tage mit den Tsingy"],
      ["Beste Reisezeit", "April bis November; Pisten in der Regenzeit schwierig"],
      ["Fahrzeug", "Auto bis Morondava; 4x4 für Kirindy, die Tsingy und Belo-sur-Mer"],
      ["Siehe auch", "Seiten Baobab-Allee, Kirindy, Tsingy de Bemaraha und Belo-sur-Mer"],
    ],
  },

  antsirabe: {
    sections: [
      { h: "Die Kurstadt des Hochlands", p: [
        "Auf 1.500 Metern Höhe ist Antsirabe eine Stadt mit kühlem Klima, Ende des 19. Jahrhunderts von norwegischen Missionaren gegründet, die von ihren heißen Quellen angezogen wurden. Breite Alleen, das alte Kurhotel und der Bahnhof verleihen ihr einen leicht nostalgischen Charme, und die Stadt ist voller bunter Rikschas.",
        "Sie ist die erste große Etappe auf der RN7, etwa 170 km von Tana, und der ideale Ort für eine erste Nacht nach der Ankunft in Madagaskar.",
      ]},
      { h: "Die Handwerker von Antsirabe", p: [
        "Antsirabe ist die Stadt des Erfindungsreichtums und des Recyclings. Mit der Rikscha besucht man Werkstätten für Gegenstände aus Zebuhorn, handgemachte Süßigkeiten, Miniaturfahrräder und -rikschas aus recycelten Dosen, Stickereien und geschliffene Steine.",
        "Der beste Weg, die Stadt zu entdecken und Handwerkerfamilien zu unterstützen. Vereinbaren Sie den Preis der Rikscha freundlich vor dem Einsteigen und geben Sie Trinkgeld, wenn der Fahrer nett war.",
      ]},
      { h: "Die Kraterseen", p: [
        "Die Gegend ist vulkanisch. Der Tritriva-See, etwa zwanzig Kilometer entfernt, ist ein dunkler Kratersee mit steilen Wänden und Legenden unmöglicher Liebe. Der Rundgang dauert etwa eine Stunde. Der größere und offenere Andraikiba-See ist ideal für einen ruhigen Spaziergang.",
        "Der sehr lebhafte Markt von Antsirabe ist auch eine Gelegenheit, Obst, Gemüse und Gewürze des Hochlands kennenzulernen.",
      ]},
      { h: "Meine Tipps", p: [
        "Die Abende sind kühl, von Juni bis August sogar kalt: Eine Fleecejacke ist unverzichtbar. Wenn Sie Zeit haben, planen Sie zwei Nächte ein, um die Seen und die Handwerker ohne Eile zu sehen. Auf dem Weg ab Tana halten wir immer in Ambatolampy bei den Aluminiumgießern.",
      ]},
    ],
    pratique: [
      ["Entfernung ab Tana", "Etwa 170 km über die RN7, 3 bis 4 Std. Fahrt"],
      ["Empfohlener Aufenthalt", "1 bis 2 Nächte"],
      ["Klima", "Ganzjährig kühl, abends kalt von Juni bis August"],
      ["Nicht verpassen", "Rikscha-Tour zu den Handwerkern, Tritriva-See"],
      ["Nächste Etappe", "Ambositra (≈ 90 km), dann Ranomafana"],
    ],
  },

  "belo-sur-mer": {
    sections: [
      { h: "Das Dorf der Schiffbauer", p: [
        "Belo-sur-Mer ist ein Vezo-Dorf am Ende einer Sandpiste, etwa 80 km südlich von Morondava. Am Strand bauen Zimmerleute noch große Holzschoner von Hand, ohne Pläne, mit Techniken, die von vor zwei Jahrhunderten aus der Ferne gekommenen Seeleuten überliefert sind. Diese riesigen Rümpfe im Sand zu sehen, ist ein einzigartiger Anblick.",
        "Das Dorf lebt im Rhythmus von Meer und Gezeiten: Fischfang, Salinen, Küstenhandel. Es gibt keine großen Hotels und keine Menschenmengen, nur einige einfache Unterkünfte und eine zeitlose Atmosphäre.",
      ]},
      { h: "Was tun in Belo-sur-Mer?", p: [
        "Besuchen Sie die Werften und unterhalten Sie sich mit den Zimmerleuten. Gehen Sie durch die Salinen, wo das Salz von Hand geerntet wird. Fahren Sie im Einbaum zu den vorgelagerten Inselchen: Schnorcheln, menschenleere Strände und Fischfang mit den Vezo. Erkunden Sie Lagune und Mangroven.",
        "Gleich nebenan schützt der Nationalpark Kirindy-Mitea Trockenwälder, Baobabs, Seen und Dünen, mit Lemuren, vielen Vögeln und sehr abwechslungsreichen Landschaften.",
      ]},
      { h: "Anreise", p: [
        "Ab Morondava rechnen Sie mit vier bis sechs Stunden Sandpiste im 4x4, je nach Gezeiten und Saison manchmal mit heiklen Abschnitten. Belo-sur-Mer ist auch eine Etappe auf der großen Küstenpiste zwischen Morondava und Tulear über Morombe und Andavadoaka.",
        "Mein Lieblingsdorf an der Westküste. Bleiben Sie mindestens zwei Nächte: Die Anreise ist lang, und das Dorf offenbart sich langsam. Alles über das Dorf, Unterkünfte und Aktivitäten finden Sie auf visitbelosurmer.com.",
      ]},
    ],
    pratique: [
      ["Anreise", "Etwa 80 km südlich von Morondava, 4 bis 6 Std. Piste im 4x4"],
      ["Empfohlener Aufenthalt", "Mindestens 2 Nächte"],
      ["Beste Reisezeit", "April bis November (Trockenzeit)"],
      ["Fahrzeug", "4x4 unverzichtbar"],
      ["Mehr erfahren", "visitbelosurmer.com, die Website über das Dorf"],
    ],
  },

  ifaty: {
    sections: [
      { h: "Der Strand nach der Straße", p: [
        "Nach einer Woche auf der RN7 sind Ifaty und Mangily die Belohnung: Fischerdörfer der Vezo, weiße Sandstrände und türkisfarbenes Wasser, geschützt von einem Korallenriff. Sie liegen etwa eine Stunde nördlich von Tulear an einer asphaltierten Straße.",
        "Die Atmosphäre ist entspannt, mit Hotels für jedes Budget, kleinen Fischrestaurants und Auslegerpirogen, die bei Tagesanbruch hinausfahren.",
      ]},
      { h: "Der Dornenwald von Reniala", p: [
        "Hinter den Dünen wächst ein weltweit einzigartiger Wald: der Dornenwald des Südwestens. Das Reservat Reniala schützt flaschenförmige Baobabs, stachelige Didiereaceae und eine Vielzahl an Trockenheit angepasster Pflanzen. Besuchen Sie es mit einem Guide, am besten frühmorgens, wenn die Vögel aktiv sind und die Hitze erträglich ist.",
        "Es ist auch ein hervorragender Ort für Vogelbeobachtung, mit mehreren Arten, die es nur im Südwesten Madagaskars gibt.",
      ]},
      { h: "Meer und Aktivitäten", p: [
        "Schnorcheln und Tauchen am Riff, Einbaumfahrten mit den Fischern und etwa von Juli bis September Buckelwale, die durch die Straße von Mosambik nach Norden ziehen (die genaue Saison schwankt, fragen Sie vor Ort). Abends beschließt der Sonnenuntergang über dem Ozean den Tag perfekt.",
        "Bei Flut ist das Meer schöner: Tauchzentren und Hotels hängen die Gezeitenzeiten aus.",
      ]},
      { h: "Ifaty oder Anakao?", p: [
        "Ifaty erreicht man mit dem Auto, und es bietet mehr Auswahl an Unterkünften. Anakao, südlich von Tulear, erreicht man per Boot, es wirkt wilder, mit der kleinen Insel Nosy Ve. Beide sind eine gute Wahl zum Abschluss der RN7; ich berate Sie je nach Ihren Vorlieben.",
      ]},
    ],
    pratique: [
      ["Anreise", "Etwa 1 Std. nördlich von Tulear, Asphaltstraße"],
      ["Empfohlener Aufenthalt", "2 bis 3 Nächte zum Erholen nach der RN7"],
      ["Beste Reisezeit", "April bis November; Wale etwa Juli bis September"],
      ["Nicht verpassen", "Der Wald von Reniala frühmorgens, Schnorcheln am Riff"],
      ["Rückreise", "Straße nach Tana oder Flug ab Tulear"],
    ],
  },

  kirindy: {
    sections: [
      { h: "Das Reich der Fossa", p: [
        "Der Wald von Kirindy ist ein laubabwerfender Trockenwald etwa 60 km nördlich von Morondava. Er wird seit Langem für Forschung und Ökotourismus genutzt und ist einer der besten Orte Madagaskars, um die Fossa zu sehen, das größte Raubtier der Insel, eine Art Großkatze, die keine ist.",
        "Die Fossa ist in der Trockenzeit leichter zu sehen, besonders zum Jahresende, in der Paarungszeit, wenn sie manchmal nahe an die Gebäude der Station kommt.",
      ]},
      { h: "Bei Tag und bei Nacht", p: [
        "Tagsüber geht man auf ebenen Wegen auf die Suche nach Larvensifakas, Rotstirnmakis und vielen Vögeln. In der Trockenzeit verlieren die Bäume ihre Blätter, und der Wald nimmt goldene Farbtöne an; überall stehen Baobabs.",
        "Nachts ist es ein anderer Wald. Man kann den Berthe-Mausmaki sehen, einen der kleinsten Primaten der Welt, nachtaktive Lemuren, Chamäleons und manchmal die Madagaskar-Riesenratte, eine seltene Art, die es nur in dieser Region gibt.",
      ]},
      { h: "Den Besuch planen", p: [
        "Kirindy liegt an der Piste zu den Tsingy de Bemaraha: Man hält auf dem Hin- oder Rückweg. Am besten verbringt man eine Nacht dort für die Nachtwanderung und einen Spaziergang am nächsten Morgen. Die Unterkünfte vor Ort und in der Nähe sind einfach.",
        "Die Piste ab Morondava führt an der Baobab-Allee vorbei. Ein 4x4 ist sehr zu empfehlen, und in der Regenzeit wird die Anfahrt schwierig.",
      ]},
    ],
    pratique: [
      ["Anreise", "Etwa 60 km nördlich von Morondava an der Piste zu den Tsingy"],
      ["Empfohlener Aufenthalt", "1 Nacht für die Nachtwanderung"],
      ["Beste Reisezeit", "Trockenzeit, April bis November; Fossa zum Jahresende besser sichtbar"],
      ["Fahrzeug", "4x4 empfohlen"],
      ["Besuch", "Guide vorgeschrieben; Preise vor Ort prüfen"],
    ],
  },
};
