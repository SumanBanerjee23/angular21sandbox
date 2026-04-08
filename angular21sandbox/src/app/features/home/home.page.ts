import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home-page',
  imports: [RouterLink],
  template: `
    <section>
      <h1>Angular 21 Movie Sandbox</h1>
      <p>Practice routing, forms, HTTP, pipes, and state management.</p>
      <a routerLink="/movies">Start with Movie Search</a>
    </section>
  `
})
export class HomePage {}
