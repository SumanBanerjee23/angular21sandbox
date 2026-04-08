import { Component, EventEmitter, Input, Output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { OmdbSearchItemDto } from './movie.model';

@Component({
  selector: 'app-movie-card',
  imports: [RouterLink],
  template: `
    <article>
      <h3>{{ movie.Title }}</h3>
      <p>{{ movie.Year }}</p>
      <button [routerLink]="['/movies', movie.imdbID]">Details</button>
      <button (click)="favorite.emit(movie.imdbID)">
        {{ isFavorite ? 'Unfavorite' : 'Favorite' }}
      </button>
    </article>
  `
})
export class MovieCardComponent {
  @Input({ required: true }) movie!: OmdbSearchItemDto;
  @Input() isFavorite = false;
  @Output() favorite = new EventEmitter<string>();
}