import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { switchMap } from 'rxjs';
import { API } from '../api';
import { AuthService } from '../auth.service';
import type { ProfilInscription } from './inscription';

@Injectable({ providedIn: 'root' })
export class InscriptionService {
  private readonly http = inject(HttpClient);
  private readonly auth = inject(AuthService);

  // 1) créer le compte  2) se connecter directement
  inscrire(profil: ProfilInscription, motDePasse: string) {
    return this.http.post(API + '/utilisateurs', {
      prenom: profil.prenom,
      nom: profil.nom,
      email: profil.email,
      telephone: profil.telephone,
      motDePasse,
      role: profil.role === 'proprietaire' ? 'PROPRIETAIRE' : 'LOCATAIRE'
    }).pipe(
      switchMap(() => this.auth.login(profil.email, motDePasse))
    );
  }
}
