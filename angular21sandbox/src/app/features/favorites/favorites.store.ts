import { Injectable, computed, signal } from '@angular/core';

const STORAGE_KEY = 'favorite-imdb-ids';

@Injectable({ providedIn: 'root' })
export class FavoritesStore {
  private readonly ids = signal<string[]>(this.load());
  readonly favoriteIds = computed(() => this.ids());

  toggle(id: string): void {
    const next = new Set(this.ids());
    if (next.has(id)) {
      next.delete(id);
    } else {
      next.add(id);
    }

    this.ids.set([...next]);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.ids()));
  }

  isFavorite(id: string): boolean {
    return this.ids().includes(id);
  }

  private load(): string[] {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]') as string[];
    } catch {
      return [];
    }
  }
}
