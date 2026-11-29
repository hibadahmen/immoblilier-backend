import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable, tap } from 'rxjs';
import { API } from './api';
import type { ProfilInscription } from './inscription/inscription';

// Profil du connecté, avec son id (utile pour le back-end)
export interface Profil extends ProfilInscription {
  id: number;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);

  // Connexion : le back-end renvoie le token + les infos de l'utilisateur
  login(email: string, motDePasse: string): Observable<Profil> {
    return this.http.post<any>(API + '/auth/login', { email, motDePasse }).pipe(
      tap(reponse => {
        localStorage.setItem('token', reponse.token);
      }),
      map(reponse => {
        const profil: Profil = {
          id: reponse.id,
          prenom: reponse.prenom,
          nom: reponse.nom,
          email: reponse.email,
          telephone: reponse.telephone,
          role: reponse.role === 'PROPRIETAIRE' ? 'proprietaire' : 'locataire'
        };
        localStorage.setItem('profil', JSON.stringify(profil));
        return profil;
      })
    );
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  // Profil mémorisé (pour rester connecté après un rechargement)
  getProfil(): Profil | null {
    const texte = localStorage.getItem('profil');
    return this.getToken() && texte ? JSON.parse(texte) : null;
  }

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('profil');
  }
}
