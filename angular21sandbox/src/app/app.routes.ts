import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/home/home.page').then((m) => m.HomePage)
  },
  {
    path: 'movies',
    loadChildren: () =>
      import('./features/movies/movies.routes').then((m) => m.MOVIES_ROUTES)
  },
  {
    path: 'favorites',
    loadComponent: () =>
      import('./features/favorites/favorites.page').then((m) => m.FavoritesPage)
  },
  {
    path: '**',
    loadComponent: () =>
      import('./features/home/not-found.page').then((m) => m.NotFoundPage)
  }
];