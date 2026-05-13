import { Component, OnInit, signal, effect } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { CommonModule, NgOptimizedImage } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { trigger, transition, style, animate } from '@angular/animations';
import { ProjectNavComponent } from '../../shared/project-nav/project-nav.component';
import { MovieService } from '../../core/movie.service';

interface Movie {
  id: number;
  title: string;
  poster: string;
  rating: number;
  desc: string;
}

@Component({
  selector: 'app-film-details',
  standalone: true,
  imports: [CommonModule, NgOptimizedImage, RouterModule, HttpClientModule, ProjectNavComponent],
  templateUrl: './film-details.component.html',
  styleUrls: ['./film-details.component.scss'],
  animations: [
    trigger('fadeIn', [transition(':enter', [style({ opacity: 0, transform: 'translateY(20px)' }), animate('500ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))])]),
    trigger('slideIn', [transition(':enter', [style({ opacity: 0, transform: 'translateX(-30px)' }), animate('600ms cubic-bezier(0.25, 0.1, 0.25, 1)', style({ opacity: 1, transform: 'translateX(0)' }))])])
  ]
})
export class FilmDetailsComponent implements OnInit {
  film = signal<Movie | null>(null);
  loading = signal(true);
  allMovies: Movie[] = [];
  suggestedMovies = signal<Movie[]>([]);

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private movieService: MovieService
  ) {
    // Auto-suggest similar movies when film changes
    effect(() => {
      const currentFilm = this.film();
      if (currentFilm) {
        this.suggestedMovies.set(
          this.allMovies.filter(m => m.id !== currentFilm.id).slice(0, 4)
        );
      }
    });
  }

  ngOnInit(): void {
    // Load all movies from JSON
    this.movieService.getMovies().subscribe({
      next: (data: Movie[]) => {
        this.allMovies = data;
        this.loadFilmFromSource();
      },
      error: (err) => {
        console.error('Failed to load movies:', err);
        this.loading.set(false);
      }
    });
  }

  private loadFilmFromSource(): void {
    // Priority 1: Check navigation state (passed from carousel)
    const navState = history.state?.movie as Movie | undefined;
    if (navState) {
      this.film.set(navState);
      this.loading.set(false);
      return;
    }

    // Priority 2: Check route parameter (e.g., /film-details/1)
    this.route.params.subscribe(params => {
      const filmId = params['id'];
      if (filmId) {
        const foundFilm = this.allMovies.find(m => m.id === +filmId);
        if (foundFilm) {
          this.film.set(foundFilm);
          this.loading.set(false);
          return;
        }
      }
      
      // Priority 3: Load first film by default if no navigation state or ID param
      if (this.allMovies.length > 0) {
        this.film.set(this.allMovies[0]);
      }
      this.loading.set(false);
    });
  }

  /**
   * Navigate to another film's details
   */
  viewFilmDetails(movie: Movie): void {
    this.loading.set(true);
    this.film.set(movie);
    this.loading.set(false);
  }

  /**
   * Navigate back to home
   */
  goBack(): void {
    this.router.navigate(['/']);
  }
}
