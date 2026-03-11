import { Component, OnInit, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-acerca-de',
  templateUrl: 'acerca-de.html',
  styles: [``],
})
export class AcercaDe implements OnInit {
  src = 'https://mercadotecniaelectronicamjmm.home.blog/wp-content/uploads/2019/05/acercade.jpg';
  url = 'https://api.kanye.rest/';
  mensaje = '';

  private http = inject(HttpClient);

  ngOnInit(): void {
    console.log("INICIO");
    this.http.get<{ quote: string }>(this.url).subscribe({
      next: data => this.mensaje = data.quote,
      error: err => console.error('Error al obtener la cita:', err)
    });
    console.log("FINAL");
  }
}
