import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

export interface Movie {
  id: number;
  title: string;
  poster: string;
  rating: number;
  desc: string;
}

@Injectable({
  providedIn: 'root'
})
export class MovieService {
  // build the full URL using the <base> tag value.  This respects whatever
  // <base href> is configured (helpful when the app is deployed under a
  // sub-directory like "/LiveSite/") and avoids relative-path 404s when the
  // current route isn’t "/".  However, the Angular dev server does **not**
  // automatically serve assets from the base path when running `ng serve` so
  // requests such as "/LiveSite/assets/..." will fail locally unless you also
  // start the server with `--base-href /LiveSite/` or configure a proxy.  To
  // make development easier we fall back to a plain "/assets/..." URL if the
  // first request returns a 404.
  private readonly url = (() => {
    const base = document.getElementsByTagName('base')[0]?.href || '';
    return base + 'assets/films/films.json';
  })();

  constructor(private http: HttpClient) {}

  getMovies(): Observable<Movie[]> {
    return this.http.get<Movie[]>(this.url).pipe(
      // if server returns 404 (common when dev server isn't aware of baseHref),
      // retry once using a root-relative path
      catchError(err => {
        if (err.status === 404) {
          const alt = '/assets/films/films.json';
          console.warn('MovieService: retrying with', alt);
          return this.http.get<Movie[]>(alt);
        }
        return throwError(() => err);
      })
    );
  }
}
