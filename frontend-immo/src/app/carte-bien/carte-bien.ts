import { Component, Input } from '@angular/core';
import { Bien } from '../bien';

@Component({
  selector: 'app-carte-bien',
  standalone: true,
  templateUrl: './carte-bien.html',
  styleUrl: './carte-bien.css'
})
export class CarteBien {
  @Input({ required: true }) bien!: Bien;
}
