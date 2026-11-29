import { Component, OnInit, inject } from '@angular/core';
import { Inscription } from './inscription/inscription';
import { Footer } from './footer/footer';
import { BienService } from './biens/bien.services';
import { Connexion } from './connexion/connexion';
import { AuthService, Profil } from './auth.service';
import { DemandeService } from './demande.service';
import { Demande } from './demande';
import { HttpErrorResponse } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { Bien, StatutBien } from './bien';
import { CarteBien } from './carte-bien/carte-bien';
import { APropos } from './a-propos/a-propos';
import { MenuPrincipal } from './menu-principal/menu-principal';
import { Contact } from './contact/contact';
type Espace = 'locataire' | 'proprietaire';
type Page = 'biens' | 'demandes';
type StatutDemande = Demande['statut'];
type PageApp = Page | 'inscription' | 'contact' | 'connexion';

@Component({
  selector: 'app-root',
  imports: [FormsModule, CarteBien, MenuPrincipal, Inscription, Connexion, APropos, Footer, Contact],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  espace: Espace = 'locataire';

  profil: Profil | null = null;
  biens: Bien[] = [];
  ville = '';
  prixMax: number | null = null;
  confirmation = '';
  page: PageApp = 'biens';
  readonly libellesBien: Record<StatutBien, string> = {
    DISPONIBLE: 'Disponible',
    LOUE: 'Loué'
  };

  readonly libellesStatut: Record<StatutDemande, string> = {
    EN_ATTENTE: 'En attente',
    ACCEPTEE: 'Acceptée',
    REJETEE: 'Rejetée'
  };


  demandes: Demande[] = [];
  bienChoisi: Bien | null = null;
  formulaireDemande = { dateDebut: '', dateFin: '', message: '' };
  formulaireBien = this.bienVide();


  private biensService = inject(BienService);
  private demandeService = inject(DemandeService);
  private auth = inject(AuthService);

  // Au démarrage : on retrouve l'utilisateur connecté (token mémorisé) et on charge les données
  ngOnInit(): void {
    this.profil = this.auth.getProfil();
    this.espace = this.profil?.role ?? 'locataire';
    this.chargerBiens();
    this.chargerDemandes();
  }

  chargerBiens(): void {
    const requete = this.espace === 'proprietaire'
      ? this.biensService.getMesBiens()
      : this.biensService.getTous();

    requete.subscribe({
      next: liste => this.biens = liste,
      error: err => this.afficherErreur(err, 'Impossible de charger les biens.')
    });
  }

  chargerDemandes(): void {
    if (!this.profil) {
      this.demandes = [];
      return;
    }
    const requete = this.espace === 'proprietaire'
      ? this.demandeService.getDemandesRecues()
      : this.demandeService.getMesDemandes();

    requete.subscribe({
      next: liste => this.demandes = liste,
      error: err => this.afficherErreur(err, 'Impossible de charger les demandes.')
    });
  }

  // Message d'erreur simple
  private afficherErreur(err: HttpErrorResponse, defaut: string): void {
    if (err.status === 401 && this.profil) {
      // token expiré : on déconnecte
      this.auth.logout();
      this.profil = null;
      this.espace = 'locataire';
      this.confirmation = 'Session expirée, reconnectez-vous.';
      return;
    }
    this.confirmation = err.status === 0
      ? 'Impossible de joindre le serveur.'
      : (err.error?.message || defaut);
  }

  get biensFiltres(): Bien[] {
    const recherche = this.ville.trim().toLowerCase();

    return this.biens.filter(bien =>
      bien.ville.toLowerCase().includes(recherche) &&
      (this.prixMax === null || bien.prix <= this.prixMax)
    );
  }

  get demandesEnAttente(): number {
    return this.demandes.filter(demande => demande.statut === 'EN_ATTENTE').length;
  }

  get datesInvalides(): boolean {
    const { dateDebut, dateFin } = this.formulaireDemande;
    return Boolean(dateDebut && dateFin && dateFin < dateDebut);
  }

  ouvrirInscription(message = ''): void {
  this.ouvrirPage('inscription');
  this.confirmation = message;
  window.scrollTo({ top: 0 });
}

terminerInscription(profil: Profil): void {
  this.demarrerSession(profil, 'Compte créé avec succès.');
}

terminerConnexion(profil: Profil): void {
  this.demarrerSession(profil, 'Connexion réussie.');
}

private demarrerSession(profil: Profil, message: string): void {
  this.profil = profil;
  this.espace = profil.role;
  this.annulerModification();
  this.chargerBiens();
  this.chargerDemandes();
  this.ouvrirPage('biens');
  this.confirmation = message;
}

deconnecter(): void {
  this.auth.logout();
  this.profil = null;
  this.espace = 'locataire';
  this.demandes = [];
  this.annulerModification();
  this.chargerBiens();
  this.ouvrirPage('biens');
}

  reinitialiserFiltres(): void {
    this.ville = '';
    this.prixMax = null;
  }

  choisirBien(bien: Bien): void {
      if (!this.profil) {
        this.ouvrirInscription('Inscris-toi pour envoyer une demande de location.');
        return;
      }
      if (this.profil.role !== 'locataire' || bien.statut !== 'DISPONIBLE') return;
      this.bienChoisi = bien;
      this.formulaireDemande = { dateDebut: '', dateFin: '', message: '' };
      this.confirmation = '';
    }

  envoyerDemande(): void {
    const profil = this.profil;
    if (!profil || profil.role !== 'locataire') return;
    const bien = this.bienChoisi;
    const { dateDebut, dateFin, message } = this.formulaireDemande;

    if (!bien || bien.statut !== 'DISPONIBLE' || !dateDebut || !dateFin ||
        this.datesInvalides || !message.trim()) {
      return;
    }

    this.demandeService.envoyer(bien.id, dateDebut, dateFin, message.trim()).subscribe({
      next: () => {
        this.chargerDemandes();
        this.ouvrirPage('demandes');
        this.confirmation = 'Demande envoyée.';
      },
      error: err => this.afficherErreur(err, 'Envoi impossible.')
    });
  }
    choisirPhoto(event: Event): void {
      const input = event.target as HTMLInputElement;
      const fichier = input.files?.[0];

      if (!fichier) return;

      const formulaire = this.formulaireBien;
      const lecteur = new FileReader();

      lecteur.onload = () => {
        if (typeof lecteur.result === 'string') {
          formulaire.photo = lecteur.result;
        }
      };

      lecteur.readAsDataURL(fichier);
    }

  modifierBien(bien: Bien): void {
    this.formulaireBien = { ...bien };
    this.confirmation = '';
  }

  enregistrerBien(): void {
    const { titre, description, adresse, ville, prix, nombreChambres } = this.formulaireBien;

    if (!titre.trim() || !description.trim() || !adresse.trim() || !ville.trim() ||
        !Number.isFinite(prix) || prix < 0 ||
        !Number.isInteger(nombreChambres) || nombreChambres < 0) {
      this.confirmation = 'Vérifie les champs du bien avant d’enregistrer.';
      return;
    }

    const bien: Bien = {
      ...this.formulaireBien,
      titre: titre.trim(),
      description: description.trim(),
      adresse: adresse.trim(),
      ville: ville.trim()
    };

    const ajout = bien.id === 0;
    const requete = ajout
      ? this.biensService.ajouter(bien)
      : this.biensService.modifier(bien);

    requete.subscribe({
      next: () => {
        this.confirmation = ajout ? 'Bien ajouté.' : 'Bien modifié.';
        this.annulerModification();
        this.chargerBiens();
      },
      error: err => this.afficherErreur(err, 'Enregistrement impossible.')
    });
  }

  supprimerBien(bien: Bien): void {
    if (!confirm(`Supprimer « ${bien.titre} » ?`)) {
      return;
    }

    this.biensService.supprimer(bien.id).subscribe({
      next: () => {
        if (this.formulaireBien.id === bien.id) {
          this.annulerModification();
        }
        this.chargerBiens();
        this.confirmation = 'Bien supprimé.';
      },
      error: err => this.afficherErreur(err, 'Suppression impossible.')
    });
  }

  annulerModification(): void {
    this.formulaireBien = this.bienVide();
  }

  traiterDemande(demande: Demande, statut: 'ACCEPTEE' | 'REJETEE'): void {
    if (this.espace !== 'proprietaire' || demande.statut !== 'EN_ATTENTE') {
      return;
    }

    const requete = statut === 'ACCEPTEE'
      ? this.demandeService.accepter(demande.id)
      : this.demandeService.refuser(demande.id);

    requete.subscribe({
      next: () => {
        this.chargerDemandes();
        this.chargerBiens();   // un bien accepté passe à "Loué"
        this.confirmation = statut === 'ACCEPTEE' ? 'Demande acceptée.' : 'Demande rejetée.';
      },
      error: err => this.afficherErreur(err, 'Action impossible.')
    });
  }

  private bienVide(): Bien {
    return {
      id: 0,
      titre: '',
      description: '',
      prix: 0,
      adresse: '',
      ville: '',
      nombreChambres: 1,
      statut: 'DISPONIBLE'
    };
  }
  ouvrirPage(page: PageApp): void {
  if (page === 'demandes' && !this.profil) {
    page = 'connexion';
  }
  this.page = page;
  this.bienChoisi = null;
  this.confirmation = '';
  if (page === 'contact') window.scrollTo({ top: 0 });
}
}
