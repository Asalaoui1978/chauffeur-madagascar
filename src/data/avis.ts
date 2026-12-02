// Avis de vrais clients de Patrick, reçus par WhatsApp avec leur accord pour publication.
// Ne JAMAIS inventer, reformuler le sens ou compléter un avis.
// Le texte est publié dans la langue où le client l'a écrit.
export type Avis = {
  prenom: string; // prénom (et initiale du nom si le client le souhaite)
  pays: string; // pays ou ville, tel que donné par le client
  date: string; // mois du voyage, ex. '2026-08'
  voyage?: string; // ex. 'RN7, 12 jours'
  langue: 'fr' | 'en' | 'de' | 'it' | 'es';
  texte: string;
};

export const avis: Avis[] = [];
