import { Component, EventEmitter, Output, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MovieSearchRequest } from './movie.model';

@Component({
  selector: 'app-search-form',
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="submit()">
      <label>
        Search term
        <input formControlName="term" placeholder="Batman" />
      </label>

      <label>
        Year (optional)
        <input formControlName="year" placeholder="2008" />
      </label>

      <button type="submit">Search</button>
    </form>

    @if (form.controls.term.invalid && form.controls.term.touched) {
      <p>Term is required and should be at least 2 characters.</p>
    }
  `
})
export class SearchFormComponent {
  private readonly fb = inject(FormBuilder);

  @Output() search = new EventEmitter<MovieSearchRequest>();

  readonly form = this.fb.group({
    term: ['', [Validators.required, Validators.minLength(2)]],
    year: ['']
  });

  submit(): void {
    if (this.form.invalid) return;
    const value = this.form.getRawValue();
    this.search.emit({
      term: value.term ?? '',
      year: value.year || undefined
    });
  }
}
