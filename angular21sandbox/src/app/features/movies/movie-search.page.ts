import { Component, computed, inject, signal } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { toObservable } from '@angular/core/rxjs-interop';
import { finalize, map, startWith } from 'rxjs';
import { MovieApiService } from './services/movie-api.service';
import { MovieListComponent } from './movie-list.component';
import { MovieSearchRequest, OmdbSearchItemDto } from './movie.model';
import { FavoritesStore } from '../favorites/favorites.store';
import { SearchFormComponent } from './search-form.component';

@Component({
  selector: 'app-movie-search-page',
  imports: [AsyncPipe, FormsModule, MovieListComponent, SearchFormComponent],
  templateUrl: './movie-search.page.html'
})
export class MovieSearchPage {
  private readonly movieApi = inject(MovieApiService);
  private readonly favoritesStore = inject(FavoritesStore);

  readonly loading = signal(false);
  readonly errorMessage = signal('');
  readonly movies = signal<OmdbSearchItemDto[]>([]);
  readonly onlyFavorites = signal(false);
  readonly displayedMovies = computed(() => {
    if (!this.onlyFavorites()) return this.movies();
    return this.movies().filter((movie) =>
      this.favoritesStore.isFavorite(movie.imdbID)
    );
  });
  readonly resultsCount$ = toObservable(this.displayedMovies).pipe(
    map((movies) => movies.length),
    startWith(0)
  );

  onSearch(search: MovieSearchRequest): void {
    this.loading.set(true);
    this.errorMessage.set('');

    this.movieApi
      .searchMovies(search.term, search.year)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (res) => this.movies.set(res.Search ?? []),
        error: (err: Error) => this.errorMessage.set(err.message)
      });
  }

  onFavorite(imdbId: string): void {
    this.favoritesStore.toggle(imdbId);
  }

  setOnlyFavorites(value: boolean): void {
    this.onlyFavorites.set(value);
  }

  favoriteIds(): string[] {
    return this.favoritesStore.favoriteIds();
  }
}