import { Routes } from '@angular/router';
import { movieDetailsResolver } from './resolvers/movie-details.resolver';
import { validImdbIdGuard } from './guards/valid-imdb-id.guard';

export const MOVIES_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./movie-search.page').then((m) => m.MovieSearchPage)
  },
  {
    path: ':id',
    canActivate: [validImdbIdGuard],
    resolve: { movie: movieDetailsResolver },
    loadComponent: () =>
      import('./movie-details.page').then((m) => m.MovieDetailsPage)
  }
];