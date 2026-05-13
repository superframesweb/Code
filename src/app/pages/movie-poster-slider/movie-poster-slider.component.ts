// movie-poster-slider.component.ts
import { 
  Component, 
  signal, 
  effect, 
  ViewChild, 
  ElementRef, 
  AfterViewInit, 
  OnDestroy, 
  HostListener
} from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { trigger, transition, style, animate, state } from '@angular/animations';
import { Router } from '@angular/router';
import { MovieService } from '../../core/movie.service';

interface Movie {
  id: number;
  title: string;
  poster: string;
  rating: number;
  desc: string;
}

@Component({
  selector: 'app-movie-poster-slider',
  standalone: true,
  imports: [CommonModule, NgOptimizedImage, HttpClientModule],
  templateUrl: './movie-poster-slider.component.html',
  styleUrl: './movie-poster-slider.component.scss',
  animations: [
    trigger('fadeSlide', [
      state('void', style({ opacity: 0, transform: 'translateX(30px)' })),
      state('*', style({ opacity: 1, transform: 'translateX(0)' })),
      transition('void <=> *', animate('600ms cubic-bezier(0.25, 0.1, 0.25, 1)'))
    ])
  ]
})
export class MoviePosterSliderComponent implements AfterViewInit, OnDestroy {

  movies: Movie[] = [];

  currentIndex = signal(0);
  isPaused = signal(false);

  private intervalId: any = null;
  private isHovering = false;

  @ViewChild('filmStrip') filmStripRef!: ElementRef<HTMLDivElement>;

  constructor(private router: Router, private movieService: MovieService) {
    // Auto-center film strip when index changes
    effect(() => {
      const idx = this.currentIndex();
      setTimeout(() => this.scrollFilmStripToCenter(idx), 100);
    });
  }

  ngAfterViewInit(): void {
    this.startAutoSlide();
    // load movies from JSON file
    this.movieService.getMovies().subscribe({
      next: data => { this.movies = data; },
      error: err => console.error('Failed to load movies', err)
    });
  }

  ngOnDestroy(): void {
    this.stopAutoSlide();
  }

  /**
   * Starts the auto-slide interval (3 seconds per slide)
   */
  startAutoSlide(): void {
    this.stopAutoSlide();
    this.intervalId = setInterval(() => {
      if (!this.isHovering && !this.isPaused()) {
        this.next();
      }
    }, 3000);
  }

  /**
   * Stops the auto-slide interval
   */
  stopAutoSlide(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  /**
   * Navigate to the next movie
   */
  next(): void {
    if (this.movies.length === 0) {
      return; // nothing to advance
    }
    this.currentIndex.update(idx => (idx + 1) % this.movies.length);
  }

  /**
   * Navigate to the previous movie
   */
  prev(): void {
    if (this.movies.length === 0) {
      return;
    }
    this.currentIndex.update(idx => (idx - 1 + this.movies.length) % this.movies.length);
  }

  /**
   * Jump to a specific movie by index
   */
  goTo(index: number): void {
    if (index >= 0 && index < this.movies.length) {
      this.currentIndex.set(index);
    }
  }

  /**
   * Open film details page for a given movie (passes movie via navigation state)
   */
  openDetails(movie: Movie): void {
    if (!movie) return;
    this.router.navigate(['/film-details'], { state: { movie } });
  }

  /**
   * Scrolls the film strip to center the active thumbnail
   */
  private scrollFilmStripToCenter(index: number): void {
    if (!this.filmStripRef?.nativeElement) return;
    
    const container = this.filmStripRef.nativeElement;
    const thumbs = container.querySelectorAll('.film-thumb') as NodeListOf<HTMLElement>;
    const activeThumb = thumbs[index];
    
    if (!activeThumb) return;

    const thumbWidth = activeThumb.offsetWidth;
    const containerWidth = container.clientWidth;
    const thumbLeft = activeThumb.offsetLeft;
    const thumbRight = thumbLeft + thumbWidth;
    const currentScroll = container.scrollLeft;
    const visibleStart = currentScroll;
    const visibleEnd = currentScroll + containerWidth;

    // Only scroll if thumb is out of view
    if (thumbLeft < visibleStart) {
      container.scrollTo({
        left: thumbLeft - 30,
        behavior: 'smooth'
      });
    } else if (thumbRight > visibleEnd) {
      container.scrollTo({
        left: thumbRight - containerWidth + 30,
        behavior: 'smooth'
      });
    }
  }


  /**
   * Watch trailer button click handler
   */
  watchTrailer(movie: Movie, event: Event): void {
    event.stopPropagation();
    // In a real app, this would open a modal with YouTube embed or video player
    console.log(`🎬 Playing trailer for: ${movie.title}`);
    // Example: this.modalService.openTrailer(movie.id);
  }

  /**
   * Keyboard navigation support (arrow keys)
   */
  @HostListener('window:keydown', ['$event'])
  onKeydown(event: KeyboardEvent): void {
    if (event.key === 'ArrowRight' || event.key === ' ') {
      event.preventDefault();
      this.next();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      this.prev();
    }
  }

  /**
   * Pause auto-slide on hero hover
   */
  onHeroMouseEnter(): void {
    this.isHovering = true;
    this.stopAutoSlide();
  }

  /**
   * Resume auto-slide when leaving hero
   */
  onHeroMouseLeave(): void {
    this.isHovering = false;
    this.startAutoSlide();
  }
}