export type StatutDemande = 'EN_ATTENTE' | 'ACCEPTEE' | 'REJETEE';

export interface Demande {
  id: number;
  bienId: number;
  bienTitre: string;
  prenom: string;
  nom: string;
  email: string;
  telephone: string;
  dateDebut: string;
  dateFin: string;
  message: string;
  statut: StatutDemande;
}
