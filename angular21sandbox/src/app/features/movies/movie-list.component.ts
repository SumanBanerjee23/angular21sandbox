import { Component, EventEmitter, Input, Output } from '@angular/core';
import { OmdbSearchItemDto } from './movie.model';
import { MovieCardComponent } from './movie-card.component';

@Component({
  selector: 'app-movie-list',
  imports: [MovieCardComponent],
  template: `
    @for (movie of movies; track movie.imdbID) {
      <app-movie-card
        [movie]="movie"
        [isFavorite]="isFavorite(movie.imdbID)"
        (favorite)="favorite.emit($event)"
      />
    } @empty {
      <p>No movies to show.</p>
    }
  `
})
export class MovieListComponent {
  @Input() movies: OmdbSearchItemDto[] = [];
  @Input() favoriteIds: string[] = [];
  @Output() favorite = new EventEmitter<string>();

  isFavorite(imdbId: string): boolean {
    return this.favoriteIds.includes(imdbId);
  }
}