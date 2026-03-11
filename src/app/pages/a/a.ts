import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-a',
  standalone: true,
  imports: [CommonModule, RouterModule, RouterOutlet],
  template: `
    <p>
      Este es el componente A
    </p>
    <router-outlet></router-outlet>
  `,
  styles: ``,
})
export class A {}
