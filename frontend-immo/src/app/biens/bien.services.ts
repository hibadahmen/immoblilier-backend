import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { API } from '../api';
import { Bien } from '../bien';

@Injectable({ providedIn: 'root' })
export class BienService {
  private http = inject(HttpClient);
  private url = API + '/logements';

  // Tous les biens (public)
  getTous(): Observable<Bien[]> {
    return this.http.get<Bien[]>(this.url);
  }

  // Les biens du propriétaire connecté
  getMesBiens(): Observable<Bien[]> {
    return this.http.get<Bien[]>(this.url + '/mes-logements');
  }

  ajouter(bien: Bien): Observable<Bien> {
    return this.http.post<Bien>(this.url, bien);
  }

  modifier(bien: Bien): Observable<Bien> {
    return this.http.put<Bien>(this.url + '/' + bien.id, bien);
  }

  supprimer(id: number): Observable<void> {
    return this.http.delete<void>(this.url + '/' + id);
  }
}
