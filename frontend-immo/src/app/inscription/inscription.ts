import { HttpErrorResponse } from '@angular/common/http';
import { Component, DestroyRef, EventEmitter, Output, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule, NgForm } from '@angular/forms';
import { InscriptionService } from './inscription.service';
import type { Profil } from '../auth.service';
export interface ProfilInscription {
  prenom: string;
  nom: string;
  email: string;
  telephone: string;
  role: 'locataire' | 'proprietaire';
}

@Component({
  selector: 'app-inscription',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './inscription.html',
  styleUrl: './inscription.css'
})
export class Inscription {
  @Output() annule = new EventEmitter<void>();
  @Output() inscrit = new EventEmitter<Profil>();

  private readonly inscriptionService = inject(InscriptionService);
  private readonly destroyRef = inject(DestroyRef);

  profil: ProfilInscription = {
    prenom: '',
    nom: '',
    email: '',
    telephone: '',
    role: 'locataire'
  };

  motDePasse = '';
  envoiEnCours = false;
  erreur = '';

  valider(form: NgForm): void {
    if (form.invalid || this.envoiEnCours) return;

    this.erreur = '';

    const profil: ProfilInscription = {
      prenom: this.profil.prenom.trim(),
      nom: this.profil.nom.trim(),
      email: this.profil.email.trim(),
      telephone: this.profil.telephone.trim(),
      role: this.profil.role
    };

    if (!profil.prenom || !profil.nom || !profil.email || !profil.telephone ||
        !this.motDePasse.trim()) {
      this.erreur = 'Remplissez tous les champs.';
      return;
    }

    this.envoiEnCours = true;

    this.inscriptionService.inscrire(profil, this.motDePasse)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (profilConnecte) => {
          this.envoiEnCours = false;
          this.inscrit.emit(profilConnecte);
        },
        error: (err: HttpErrorResponse) => {
          this.envoiEnCours = false;
          this.erreur = err.status === 0
            ? 'Impossible de joindre le serveur.'
            : err.status === 409
              ? 'Cet e-mail est déjà utilisé.'
              : `Inscription impossible (HTTP ${err.status}).`;
        }
      });
  }
}
