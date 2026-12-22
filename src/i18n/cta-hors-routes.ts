import type { Lang } from './index';

// Encadré final des fiches hors circuits (Fort-Dauphin) : ne promet pas de voyage avec Patrick
export const ctaHorsRoutes: Record<Lang, { h: string; p: string }> = {
  fr: { h: "Une question sur Fort-Dauphin ?", p: "Cette destination ne fait pas partie des circuits habituels de Patrick. Écrivez-lui : il vous dira ce qui est possible selon la saison, l'état de la route et la sécurité." },
  en: { h: "A question about Fort Dauphin?", p: "This destination is not one of Patrick's usual tours. Write to him: he will tell you what is possible depending on the season, the road and security." },
  de: { h: "Eine Frage zu Fort-Dauphin?", p: "Dieses Ziel gehört nicht zu Patricks üblichen Rundreisen. Schreiben Sie ihm auf Englisch oder Französisch: Er sagt Ihnen, was je nach Saison, Straßenzustand und Sicherheitslage möglich ist." },
  it: { h: "Una domanda su Fort-Dauphin?", p: "Questa destinazione non fa parte dei circuiti abituali di Patrick. Scrivetegli in inglese o in francese: vi dirà cosa è possibile secondo la stagione, lo stato della strada e la sicurezza." },
  es: { h: "¿Una pregunta sobre Fort-Dauphin?", p: "Este destino no forma parte de los circuitos habituales de Patrick. Escríbale en inglés o en francés: le dirá qué es posible según la temporada, el estado de la carretera y la seguridad." },
};
