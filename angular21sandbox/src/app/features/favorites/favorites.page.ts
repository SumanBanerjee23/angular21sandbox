import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FavoritesStore } from './favorites.store';

@Component({
  selector: 'app-favorites-page',
  imports: [RouterLink],
  template: `
    <section>
      <h2>Favorites</h2>

      @if (favoriteIds().length === 0) {
        <p>No favorites yet.</p>
      } @else {
        <ul>
          @for (id of favoriteIds(); track id) {
            <li>
              <a [routerLink]="['/movies', id]">{{ id }}</a>
              <button (click)="remove(id)">Remove</button>
            </li>
          }
        </ul>
      }
    </section>
  `
})
export class FavoritesPage {
  private readonly favoritesStore = inject(FavoritesStore);
  readonly favoriteIds = computed(() => this.favoritesStore.favoriteIds());

  remove(id: string): void {
    this.favoritesStore.toggle(id);
  }
}
