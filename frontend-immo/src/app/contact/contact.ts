import { Component, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { ContactService, MessageContact } from './contact.service';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class Contact {
  private contactService = inject(ContactService);

  formulaire: MessageContact = {
    type: 'MESSAGE',
    nom: '',
    email: '',
    sujet: '',
    message: ''
  };

  envoiEnCours = false;
  confirmation = '';
  erreur = '';

  envoyer(form: NgForm): void {
    if (form.invalid || this.envoiEnCours) return;

    this.erreur = '';
    this.confirmation = '';

    const message: MessageContact = {
      type: this.formulaire.type,
      nom: this.formulaire.nom.trim(),
      email: this.formulaire.email.trim(),
      sujet: this.formulaire.sujet.trim(),
      message: this.formulaire.message.trim()
    };

    if (!message.nom || !message.sujet || !message.message) {
      this.erreur = 'Renseignez votre nom, le sujet et le contenu de votre message.';
      return;
    }

    this.envoiEnCours = true;

    this.contactService.envoyer(message).subscribe({
      next: () => {
        this.envoiEnCours = false;
        form.resetForm({
          type: 'MESSAGE',
          nom: '',
          email: '',
          sujet: '',
          message: ''
        });
        this.confirmation = 'Votre envoi a bien été reçu.';
      },
      error: () => {
        this.envoiEnCours = false;
        this.erreur = 'L’envoi a échoué. Vos informations sont toujours dans le formulaire.';
      }
    });
  }
}
