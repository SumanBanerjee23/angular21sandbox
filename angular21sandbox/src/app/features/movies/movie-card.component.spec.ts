import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MovieCardComponent } from './movie-card.component';

describe('MovieCardComponent', () => {
  let fixture: ComponentFixture<MovieCardComponent>;
  let component: MovieCardComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MovieCardComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(MovieCardComponent);
    component = fixture.componentInstance;
    component.movie = {
      imdbID: 'tt0372784',
      Title: 'Batman Begins',
      Year: '2005',
      Poster: 'N/A',
      Type: 'movie'
    };
    fixture.detectChanges();
  });

  it('emits favorite event with imdbID', () => {
    let emittedId = '';
    component.favorite.subscribe((id) => {
      emittedId = id;
    });
    const buttons = fixture.nativeElement.querySelectorAll('button');

    buttons[1].click();

    expect(emittedId).toBe('tt0372784');
  });
});
