export type StatutBien = 'DISPONIBLE' | 'LOUE';

export interface Bien {
  id: number;
  photo?: string;
  titre: string;
  description: string;
  prix: number;
  adresse: string;
  ville: string;
  nombreChambres: number;
  statut: StatutBien;
}
