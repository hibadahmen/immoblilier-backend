import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { API } from '../api';

export interface MessageContact {
  type: 'MESSAGE' | 'RECLAMATION';
  nom: string;
  email: string;
  sujet: string;
  message: string;
}

@Injectable({ providedIn: 'root' })
export class ContactService {
  private http = inject(HttpClient);

  envoyer(message: MessageContact) {
    return this.http.post<void>(API + '/api/contact', message);
  }
}
