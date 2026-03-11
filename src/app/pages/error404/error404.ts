import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-error404',
  standalone: true,
  imports: [],
  template: `
    <p>Error 404: Página no encontrada</p>
    <button (click)="inicio()">Volver al inicio</button>
  `,
  styles: [`p { color:red; font-weight:bold; }`],
})
export class Error404 {
  constructor(private router: Router) {}

  inicio() {
    this.router.navigate(['/']);
  }
}
