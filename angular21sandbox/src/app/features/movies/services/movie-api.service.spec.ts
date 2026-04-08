import { TestBed } from '@angular/core/testing';
import {
  HttpTestingController,
  provideHttpClientTesting
} from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';
import { MovieApiService } from './movie-api.service';

describe('MovieApiService', () => {
  let service: MovieApiService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [MovieApiService, provideHttpClient(), provideHttpClientTesting()]
    });

    service = TestBed.inject(MovieApiService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('searches movies and returns results', () => {
    let responseSearchLength = 0;

    service.searchMovies('batman').subscribe((response) => {
      responseSearchLength = response.Search?.length ?? 0;
    });

    const req = httpMock.expectOne((r) => r.url.includes('omdbapi.com'));
    expect(req.request.method).toBe('GET');
    req.flush({
      Response: 'True',
      Search: [
        {
          imdbID: 'tt0372784',
          Title: 'Batman Begins',
          Year: '2005',
          Poster: 'N/A',
          Type: 'movie'
        }
      ]
    });

    expect(responseSearchLength).toBe(1);
  });
});
