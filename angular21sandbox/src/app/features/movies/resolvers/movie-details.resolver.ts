import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { MovieApiService } from '../services/movie-api.service';
import { OmdbMovieDetailsDto } from '../movie.model';

export const movieDetailsResolver: ResolveFn<OmdbMovieDetailsDto> = (route) => {
  const api = inject(MovieApiService);
  const id = route.paramMap.get('id') ?? '';
  return api.getMovieById(id);
};
