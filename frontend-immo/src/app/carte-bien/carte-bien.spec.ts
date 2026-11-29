import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CarteBien } from './carte-bien';

describe('CarteBien', () => {
  let component: CarteBien;
  let fixture: ComponentFixture<CarteBien>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CarteBien]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CarteBien);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('bien', {
      id: 1,
      titre: 'Appartement',
      description: 'Deux pièces',
      prix: 500,
      adresse: '10 rue du Parc',
      ville: 'Tunis',
      nombreChambres: 1,
      statut: 'DISPONIBLE'
    });
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
