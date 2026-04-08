import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found-page',
  imports: [RouterLink],
  template: `
    <section>
      <h2>Page not found</h2>
      <a routerLink="/">Go Home</a>
    </section>
  `
})
export class NotFoundPage {}
