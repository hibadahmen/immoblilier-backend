import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { API } from './api';
import { Demande } from './demande';

@Injectable({ providedIn: 'root' })
export class DemandeService {
  private http = inject(HttpClient);
  private url = API + '/demandes';

  // Locataire : mes demandes
  getMesDemandes(): Observable<Demande[]> {
    return this.http.get<any[]>(this.url + '/mes-demandes')
      .pipe(map(liste => liste.map(d => this.versDemande(d))));
  }

  // Propriétaire : demandes reçues
  getDemandesRecues(): Observable<Demande[]> {
    return this.http.get<any[]>(this.url + '/recues')
      .pipe(map(liste => liste.map(d => this.versDemande(d))));
  }

  // Locataire : envoyer une demande
  envoyer(bienId: number, dateDebut: string, dateFin: string, message: string) {
    return this.http.post(this.url, {
      logement: { id: bienId },
      dateDebut,
      dateFin,
      message
    });
  }

  accepter(id: number) {
    return this.http.put(this.url + '/' + id + '/accepter', {});
  }

  refuser(id: number) {
    return this.http.put(this.url + '/' + id + '/refuser', {});
  }

  // Transforme la réponse du back-end en objet Demande
  private versDemande(d: any): Demande {
    return {
      id: d.id,
      bienId: d.logement.id,
      bienTitre: d.logement.titre,
      prenom: d.locataire.prenom,
      nom: d.locataire.nom,
      email: d.locataire.email,
      telephone: d.locataire.telephone,
      dateDebut: d.dateDebut,
      dateFin: d.dateFin,
      message: d.message,
      statut: d.statut
    };
  }
}
