import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TitleCasePipe } from '@angular/common';
import { OmdbMovieDetailsDto } from './movie.model';
import { RuntimeFormatPipe } from '../../shared/pipes/runtime-format.pipe';
import { SafeTextPipe } from '../../shared/pipes/safe-text.pipe';

@Component({
  selector: 'app-movie-details-page',
  imports: [RouterLink, TitleCasePipe, RuntimeFormatPipe, SafeTextPipe],
  template: `
    <section>
      <a routerLink="/movies">Back to search</a>
      <h2>{{ movie.Title | titlecase }}</h2>
      <p><strong>Year:</strong> {{ movie.Year | safeText }}</p>
      <p><strong>Runtime:</strong> {{ movie.Runtime | runtimeFormat }}</p>
      <p><strong>Genre:</strong> {{ movie.Genre | safeText }}</p>
      <p><strong>IMDb Rating:</strong> {{ movie.imdbRating | safeText }}</p>
      <p><strong>Plot:</strong> {{ movie.Plot | safeText:'Plot not available.' }}</p>
    </section>
  `
})
export class MovieDetailsPage {
  private readonly route = inject(ActivatedRoute);
  readonly movie = this.route.snapshot.data['movie'] as OmdbMovieDetailsDto;
}
