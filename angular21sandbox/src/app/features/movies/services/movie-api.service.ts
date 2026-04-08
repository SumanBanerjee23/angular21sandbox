import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../../../environments/environment';
import {
  OmdbMovieDetailsDto,
  OmdbSearchResponseDto
} from '../movie.model';

@Injectable({ providedIn: 'root' })
export class MovieApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = environment.omdbApiBaseUrl;
  private readonly apiKey = environment.omdbApiKey;

  searchMovies(term: string, year?: string): Observable<OmdbSearchResponseDto> {
    let params = new HttpParams()
      .set('apikey', this.apiKey)
      .set('s', term.trim());

    if (year?.trim()) {
      params = params.set('y', year.trim());
    }

    return this.http
      .get<OmdbSearchResponseDto>(this.baseUrl, { params })
      .pipe(
        map((res) => {
          if (res.Response === 'False') {
            throw new Error(res.Error || 'Search failed');
          }
          return res;
        })
      );
  }

  getMovieById(imdbId: string): Observable<OmdbMovieDetailsDto> {
    const params = new HttpParams()
      .set('apikey', this.apiKey)
      .set('i', imdbId);

    return this.http.get<OmdbMovieDetailsDto>(this.baseUrl, { params }).pipe(
      map((res) => {
        if (res.Response === 'False') {
          throw new Error(res.Error || 'Movie details failed');
        }
        return res;
      })
    );
  }
}