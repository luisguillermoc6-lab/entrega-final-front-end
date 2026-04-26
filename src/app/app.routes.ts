import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./home/home').then(m => m.HomeComponent)
  },
  {
    path: 'servicios',
    loadComponent: () => import('./servicios/servicios').then(m => m.ServiciosComponent)
  },
  {
    path: 'favoritos',
    loadComponent: () => import('./favoritos/favoritos').then(m => m.FavoritosComponent)
  },
  {
    path: 'contacto',
    loadComponent: () => import('./contacto/contacto').then(m => m.ContactoComponent)
  }
];
