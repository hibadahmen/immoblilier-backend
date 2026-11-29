import { HttpErrorResponse } from '@angular/common/http';
import { Component, EventEmitter, Output, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { AuthService, Profil } from '../auth.service';

@Component({
  selector: 'app-connexion',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './connexion.html',
  styleUrl: './connexion.css',
})
export class Connexion {
  @Output() connecte = new EventEmitter<Profil>();
  @Output() annule = new EventEmitter<void>();
  @Output() versInscription = new EventEmitter<void>();

  private auth = inject(AuthService);

  email = '';
  motDePasse = '';
  envoiEnCours = false;
  erreur = '';

  valider(form: NgForm): void {
    if (form.invalid || this.envoiEnCours) return;

    this.erreur = '';
    this.envoiEnCours = true;

    this.auth.login(this.email.trim(), this.motDePasse).subscribe({
      next: profil => {
        this.envoiEnCours = false;
        this.connecte.emit(profil);
      },
      error: (err: HttpErrorResponse) => {
        this.envoiEnCours = false;
        this.erreur = err.status === 0
          ? 'Impossible de joindre le serveur.'
          : 'E-mail ou mot de passe incorrect.';
      }
    });
  }
}
