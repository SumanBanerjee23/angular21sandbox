export interface OmdbSearchItemDto {
  imdbID: string;
  Title: string;
  Year: string;
  Poster: string;
  Type: string;
}

export interface OmdbSearchResponseDto {
  Search?: OmdbSearchItemDto[];
  totalResults?: string;
  Response: 'True' | 'False';
  Error?: string;
}

export interface OmdbMovieDetailsDto {
  imdbID: string;
  Title: string;
  Year: string;
  Runtime: string;
  Genre: string;
  Plot: string;
  Poster: string;
  imdbRating: string;
  Response: 'True' | 'False';
  Error?: string;
}

export interface MovieSearchRequest {
  term: string;
  year?: string;
}