import { Routes } from '@angular/router';
import { ListaFilmesComponent } from './lista-filmes.component';

export const LISTA_FILMES_ROUTES: Routes = [
  {
    path: '',
    component: ListaFilmesComponent,
    title: 'List | Golden Raspberry Awards',
  },
];
