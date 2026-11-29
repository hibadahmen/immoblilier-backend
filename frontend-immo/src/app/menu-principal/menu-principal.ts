import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-menu-principal',
  standalone: true,
  templateUrl: './menu-principal.html',
  styleUrl: './menu-principal.css'
})
export class MenuPrincipal {
  @Input({ required: true }) espace!: 'locataire' | 'proprietaire';
 @Input({ required: true }) page!: 'biens' | 'demandes' | null;
  @Input() demandesEnAttente = 0;

  @Input() estInscrit = false;
  @Output() inscriptionClick = new EventEmitter<void>();
  @Output() connexionClick = new EventEmitter<void>();
  @Output() deconnexionClick = new EventEmitter<void>();
  @Output() pageChange = new EventEmitter<'biens' | 'demandes'>();
}
