import { Routes } from '@angular/router';
import { Inicio } from './pages/inicio/inicio';
import { NuevaNota } from './pages/nueva-nota/nueva-nota';
import { AcercaDe } from './pages/acerca-de/acerca-de';
import { Error404 } from './pages/error404/error404';

export const routes: Routes = [
  { path: 'inicio', component: Inicio},
  { path: 'nueva-nota', component: NuevaNota},
  { path: 'acerca-de', loadComponent: () => import('./pages/acerca-de/acerca-de').then(m => m.AcercaDe) },

  { path: '', redirectTo:'/inicio', pathMatch:'full'},
  { path: '**', component: Error404 },
];
