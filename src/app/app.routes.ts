import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
  {
    path: 'dashboard',
    loadChildren: () =>
      import('./features/dashboard/dashboard.routes').then((m) => m.DASHBOARD_ROUTES),
  },
  {
    path: 'lista',
    loadChildren: () =>
      import('./features/lista-filmes/lista-filmes.routes').then((m) => m.LISTA_FILMES_ROUTES),
  },
  { path: '**', redirectTo: 'dashboard' },
];
