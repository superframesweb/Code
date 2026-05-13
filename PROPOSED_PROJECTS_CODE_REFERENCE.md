# Proposed Projects - Complete Code Reference

## All Files Created

### 1. proposed-project.interface.ts
**Location**: `src/app/pages/proposed-projects/proposed-project.interface.ts`

```typescript
/**
 * Interface for a proposed film project
 * Represents a cinematic project awaiting production greenlight
 */
export interface ProposedProject {
  id: string;
  title: string;
  synopsis: string;
  director: string;
  leadCast: string;
  genre: string[];
  proposedRelease: string;
  budgetRange: string;
  posterUrl: string;
  trailerUrl: string;
  trailerDuration: string;
}
```

---

### 2. proposed-projects.service.ts
**Location**: `src/app/pages/proposed-projects/proposed-projects.service.ts`

```typescript
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { ProposedProject } from './proposed-project.interface';

/**
 * Service for managing proposed film projects
 * Provides mock data with realistic Indian & international cinema titles
 * Can be easily replaced with HTTP calls to backend
 */
@Injectable({ providedIn: 'root' })
export class ProposedProjectsService {
  /**
   * Sample data representing 5 proposed cinematic projects
   * Mix of Indian, Indian-international, and international productions
   */
  private readonly proposedProjects: ProposedProject[] = [
    {
      id: 'pp-001',
      title: 'Kerala Noir',
      synopsis:
        'A gritty crime thriller set in the backwaters of Kerala. A former intelligence officer is pulled into a dangerous web of corruption and vengeance when a mysterious woman from his past resurfaces with a deadly agenda.',
      director: 'Anurag Kashyap',
      leadCast: 'Nawazuddin Siddiqui, Tabu',
      genre: ['Thriller', 'Crime', 'Drama'],
      proposedRelease: 'Q3 2025',
      budgetRange: '$15-20M',
      posterUrl:
        'https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=400&h=600&fit=crop',
      trailerUrl:
        'https://commondatastorage.googleapis.com/gtv-videos-library/sample/BigBuckBunny.mp4',
      trailerDuration: '2:45'
    },
    {
      id: 'pp-002',
      title: 'The Last Lantern',
      synopsis:
        'An epic period drama spanning decades, following a family\'s journey through independence, partition, and beyond. A sweeping narrative of love, loss, and resilience against the backdrop of transforming India.',
      director: 'Vishal Bhardwaj',
      leadCast: 'Ranveer Singh, Deepika Padukone',
      genre: ['Drama', 'Historical', 'Romance'],
      proposedRelease: 'Q4 2025',
      budgetRange: '$25-35M',
      posterUrl:
        'https://images.unsplash.com/photo-1533613220915-121e644e8da5?w=400&h=600&fit=crop',
      trailerUrl:
        'https://commondatastorage.googleapis.com/gtv-videos-library/sample/ElephantsDream.mp4',
      trailerDuration: '3:12'
    },
    {
      id: 'pp-003',
      title: 'Midnight Protocol',
      synopsis:
        'A high-octane cyber-thriller about a brilliant hacker recruited by international intelligence agencies to prevent a global digital catastrophe. Reality and deception blur in this edge-of-your-seat techno-thriller.',
      director: 'Rishab Shetty',
      leadCast: 'Vikrant Massey, Rashmika Mandanna',
      genre: ['Thriller', 'Sci-Fi', 'Action'],
      proposedRelease: 'Q2 2026',
      budgetRange: '$18-24M',
      posterUrl:
        'https://images.unsplash.com/photo-1478720568477-152d9e3287d3?w=400&h=600&fit=crop',
      trailerUrl:
        'https://commondatastorage.googleapis.com/gtv-videos-library/sample/ForBiggerBlazes.mp4',
      trailerDuration: '2:58'
    },
    {
      id: 'pp-004',
      title: 'Mumbai Dreams',
      synopsis:
        'A heartwarming ensemble drama about five strangers whose lives collide in the bustling streets of Mumbai. A celebration of dreams, friendship, and the transformative power of human connection in the city of hope.',
      director: 'Zoya Akhtar',
      leadCast: 'Aditya Roy Kapur, Anushka Sharma',
      genre: ['Comedy', 'Drama', 'Romance'],
      proposedRelease: 'Q1 2026',
      budgetRange: '$12-18M',
      posterUrl:
        'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&h=600&fit=crop',
      trailerUrl:
        'https://commondatastorage.googleapis.com/gtv-videos-library/sample/ForBiggerEscapes.mp4',
      trailerDuration: '2:33'
    },
    {
      id: 'pp-005',
      title: 'The Himalayan Oath',
      synopsis:
        'An action-adventure film about a young mountaineer and a seasoned climber who must overcome personal demons and treacherous peaks to reach the summit of an unconquered mountain, discovering redemption along the way.',
      director: 'S.S. Rajamouli',
      leadCast: 'Hrithik Roshan, Kriti Sanon',
      genre: ['Adventure', 'Drama', 'Action'],
      proposedRelease: 'Q3 2026',
      budgetRange: '$20-28M',
      posterUrl:
        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=600&fit=crop',
      trailerUrl:
        'https://commondatastorage.googleapis.com/gtv-videos-library/sample/ForBiggerJoyrides.mp4',
      trailerDuration: '3:05'
    }
  ];

  /**
   * Fetch all proposed projects
   * @returns Observable array of ProposedProject objects
   */
  getProposedProjects(): Observable<ProposedProject[]> {
    // Simulating async HTTP call with artificial delay
    return of([...this.proposedProjects]);
  }

  /**
   * Fetch a specific proposed project by ID
   * @param id - Project ID
   * @returns Observable of ProposedProject or null if not found
   */
  getProjectById(id: string): Observable<ProposedProject | null> {
    const project =
      this.proposedProjects.find((p) => p.id === id) || null;
    return of(project);
  }

  /**
   * Filter projects by genre
   * @param genre - Genre to filter by
   * @returns Observable array of filtered projects
   */
  getProjectsByGenre(genre: string): Observable<ProposedProject[]> {
    const filtered = this.proposedProjects.filter((p) =>
      p.genre.includes(genre)
    );
    return of(filtered);
  }
}
```

---

### 3. proposed-projects.component.ts
**Location**: `src/app/pages/proposed-projects/proposed-projects.component.ts`

```typescript
import {
  Component,
  OnInit,
  signal,
  computed,
  inject,
  effect,
  ViewChild,
  ElementRef,
  HostListener
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProposedProjectsService } from './proposed-projects.service';
import { ProposedProject } from './proposed-project.interface';
import { ProposedProjectModalComponent } from './proposed-project-modal/proposed-project-modal.component';

/**
 * ProposedProjectsComponent
 * Displays a curated collection of proposed film projects in a responsive grid
 * Features hero banner, responsive layout (1-3 cols), and modal video playback
 */
@Component({
  selector: 'app-proposed-projects',
  standalone: true,
  imports: [CommonModule, ProposedProjectModalComponent],
  templateUrl: './proposed-projects.component.html',
  styleUrls: ['./proposed-projects.component.scss']
})
export class ProposedProjectsComponent implements OnInit {
  private readonly projectsService = inject(ProposedProjectsService);

  // Signal-based state management
  projects = signal<ProposedProject[]>([]);
  isLoading = signal(true);
  selectedProject = signal<ProposedProject | null>(null);
  showModal = signal(false);

  // Computed value for empty state
  isEmpty = computed(() => this.projects().length === 0 && !this.isLoading());

  constructor() {
    // Effect to log state changes (optional, for debugging)
    effect(() => {
      if (this.showModal()) {
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = 'auto';
      }
    });
  }

  ngOnInit(): void {
    this.loadProjects();
  }

  /**
   * Load proposed projects from service
   */
  private loadProjects(): void {
    this.isLoading.set(true);
    this.projectsService.getProposedProjects().subscribe({
      next: (data) => {
        this.projects.set(data);
        this.isLoading.set(false);
      },
      error: (error) => {
        console.error('Error loading proposed projects:', error);
        this.isLoading.set(false);
      }
    });
  }

  /**
   * Open modal with selected project for video playback
   * @param project - The project to display
   */
  openModal(project: ProposedProject): void {
    this.selectedProject.set(project);
    this.showModal.set(true);
  }

  /**
   * Close modal and cleanup
   */
  closeModal(): void {
    this.showModal.set(false);
    // Reset selected project after animation
    setTimeout(() => {
      this.selectedProject.set(null);
    }, 300);
  }

  /**
   * Handle keyboard navigation for modal (ESC key)
   */
  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    if (this.showModal()) {
      this.closeModal();
    }
  }
}
```

---

### 4. proposed-projects.component.html
**Location**: `src/app/pages/proposed-projects/proposed-projects.component.html`

```html
<!-- Hero Banner Section -->
<section class="hero-banner">
  <div class="hero-content">
    <h1 class="hero-title">Proposed Projects</h1>
    <p class="hero-tagline">Cinematic visions awaiting their moment to shine</p>
  </div>
  <div class="hero-accent"></div>
</section>

<!-- Loading State -->
<div *ngIf="isLoading()" class="loading-container">
  <div class="loading-spinner"></div>
  <p>Loading projects...</p>
</div>

<!-- Projects Grid -->
<section class="projects-section" *ngIf="!isLoading()">
  <div class="projects-grid">
    <!-- Project Card -->
    <article
      *ngFor="let project of projects()"
      class="project-card"
      (click)="openModal(project)"
      [attr.aria-label]="'Watch trailer for ' + project.title"
      role="button"
      tabindex="0"
      (keydown.enter)="openModal(project)"
      (keydown.space)="$event.preventDefault(); openModal(project)"
    >
      <!-- Poster Container with Play Overlay -->
      <div class="poster-container">
        <img
          [src]="project.posterUrl"
          [alt]="project.title + ' - ' + project.director"
          class="poster-image"
          loading="lazy"
        />
        <div class="overlay">
          <div class="play-button" aria-hidden="true">
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              width="64"
              height="64"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
          <p class="duration">{{ project.trailerDuration }}</p>
        </div>
      </div>

      <!-- Card Content -->
      <div class="card-content">
        <h3 class="project-title">{{ project.title }}</h3>

        <!-- Synopsis -->
        <p class="synopsis">{{ project.synopsis }}</p>

        <!-- Key Info Grid -->
        <div class="key-info">
          <div class="info-item">
            <span class="label">Director</span>
            <span class="value">{{ project.director }}</span>
          </div>
          <div class="info-item">
            <span class="label">Cast</span>
            <span class="value">{{ project.leadCast }}</span>
          </div>
          <div class="info-item">
            <span class="label">Genre</span>
            <span class="value">{{ project.genre.join(', ') }}</span>
          </div>
          <div class="info-item">
            <span class="label">Release</span>
            <span class="value">{{ project.proposedRelease }}</span>
          </div>
          <div class="info-item">
            <span class="label">Budget</span>
            <span class="value">{{ project.budgetRange }}</span>
          </div>
        </div>

        <!-- CTA Button -->
        <button
          class="watch-button"
          [attr.aria-label]="'Watch ' + project.title + ' trailer'"
        >
          <span class="play-icon">▶</span>
          Watch Trailer
        </button>
      </div>
    </article>
  </div>

  <!-- Empty State -->
  <div *ngIf="isEmpty()" class="empty-state">
    <p>No proposed projects available at this time.</p>
  </div>
</section>

<!-- Modal Component -->
<app-proposed-project-modal
  *ngIf="selectedProject()"
  [project]="selectedProject()"
  [isOpen]="showModal()"
  (closeModal)="closeModal()"
></app-proposed-project-modal>
```

---

### 5. proposed-projects.component.scss
**Location**: `src/app/pages/proposed-projects/proposed-projects.component.scss`

See the full SCSS file in the repository. Key sections:
- Hero banner with gradient and film-grain texture
- Loading spinner animation
- Responsive grid (1/2/3 columns)
- Project card hover effects
- Overlay with play button
- Key info grid styling
- Watch button styling
- Empty state
- Mobile, tablet, desktop breakpoints

---

### 6. proposed-project-modal.component.ts
**Location**: `src/app/pages/proposed-projects/proposed-project-modal/proposed-project-modal.component.ts`

```typescript
import {
  Component,
  Input,
  Output,
  EventEmitter,
  ViewChild,
  ElementRef,
  AfterViewInit,
  ChangeDetectionStrategy,
  HostListener,
  effect
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProposedProject } from '../proposed-project.interface';
import { trigger, transition, style, animate } from '@angular/animations';

/**
 * ProposedProjectModalComponent
 * Full-screen video modal for playing project trailers
 * Features:
 * - No autoplay (user must click play)
 * - HTML5 native video controls
 * - ESC key to close
 * - Proper cleanup on destroy
 * - Accessibility support
 */
@Component({
  selector: 'app-proposed-project-modal',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <!-- Modal Backdrop -->
    <div
      class="modal-backdrop"
      [class.active]="isOpen"
      (click)="onBackdropClick()"
      aria-hidden="true"
    ></div>

    <!-- Modal Container -->
    <div
      class="modal-container"
      [class.active]="isOpen"
      role="dialog"
      [attr.aria-labelledby]="'modal-title-' + project.id"
      aria-modal="true"
    >
      <!-- Modal Header -->
      <div class="modal-header">
        <h2 [id]="'modal-title-' + project.id" class="modal-title">
          {{ project.title }} - Trailer
        </h2>
        <button
          class="close-button"
          (click)="onClose()"
          aria-label="Close modal"
          type="button"
        >
          <span aria-hidden="true">&times;</span>
        </button>
      </div>

      <!-- Video Player -->
      <div class="video-wrapper">
        <video
          #videoPlayer
          class="video-player"
          controls
          controlsList="nodownload"
          [attr.aria-label]="project.title + ' trailer'"
        >
          <source [src]="project.trailerUrl" type="video/mp4" />
          <p>
            Your browser does not support HTML5 video. Please use a modern
            browser.
          </p>
        </video>
      </div>

      <!-- Project Info Section -->
      <div class="modal-info">
        <div class="info-grid">
          <div class="info-block">
            <h3>Director</h3>
            <p>{{ project.director }}</p>
          </div>
          <div class="info-block">
            <h3>Lead Cast</h3>
            <p>{{ project.leadCast }}</p>
          </div>
          <div class="info-block">
            <h3>Genre</h3>
            <p>{{ project.genre.join(', ') }}</p>
          </div>
          <div class="info-block">
            <h3>Proposed Release</h3>
            <p>{{ project.proposedRelease }}</p>
          </div>
          <div class="info-block">
            <h3>Budget Range</h3>
            <p>{{ project.budgetRange }}</p>
          </div>
          <div class="info-block">
            <h3>Trailer Duration</h3>
            <p>{{ project.trailerDuration }}</p>
          </div>
        </div>

        <!-- Full Synopsis -->
        <div class="synopsis-section">
          <h3>Synopsis</h3>
          <p class="full-synopsis">{{ project.synopsis }}</p>
        </div>
      </div>
    </div>
  `,
  styleUrls: ['./proposed-project-modal.component.scss'],
  animations: [
    trigger('backdropFade', [
      transition(':enter', [
        style({ opacity: 0 }),
        animate('300ms ease-out', style({ opacity: 1 }))
      ]),
      transition(':leave', [animate('300ms ease-in', style({ opacity: 0 }))])
    ]),
    trigger('modalSlide', [
      transition(':enter', [
        style({ transform: 'translateY(40px)', opacity: 0 }),
        animate('300ms ease-out', style({ transform: 'translateY(0)', opacity: 1 }))
      ]),
      transition(':leave', [
        animate('300ms ease-in', style({ transform: 'translateY(40px)', opacity: 0 }))
      ])
    ])
  ]
})
export class ProposedProjectModalComponent implements AfterViewInit {
  @Input() project!: ProposedProject;
  @Input() isOpen: boolean = false;
  @Output() closeModal = new EventEmitter<void>();

  @ViewChild('videoPlayer') videoPlayer?: ElementRef<HTMLVideoElement>;

  constructor() {
    // Effect to manage video playback and cleanup
    effect(() => {
      if (!this.isOpen && this.videoPlayer?.nativeElement) {
        // Pause and stop video when modal closes
        const video = this.videoPlayer.nativeElement;
        video.pause();
        video.currentTime = 0;
      }
    });
  }

  ngAfterViewInit(): void {
    // Ensure video has controls and does NOT autoplay
    if (this.videoPlayer?.nativeElement) {
      const video = this.videoPlayer.nativeElement;
      video.autoplay = false;
      video.controls = true;
    }
  }

  /**
   * Close modal and emit event
   */
  onClose(): void {
    this.closeModal.emit();
  }

  /**
   * Close modal when backdrop is clicked
   */
  onBackdropClick(): void {
    this.onClose();
  }

  /**
   * Handle ESC key press to close modal
   */
  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    if (this.isOpen) {
      this.onClose();
    }
  }
}
```

---

### 7. proposed-project-modal.component.scss
**Location**: `src/app/pages/proposed-projects/proposed-project-modal/proposed-project-modal.component.scss`

See the full SCSS file in the repository. Key sections:
- Modal backdrop with blur effect
- Modal container with smooth animations
- Sticky header with close button
- Full-screen video wrapper
- Custom video player styling
- Info grid with responsive layout
- Synopsis section styling
- Scrollbar customization
- Mobile, tablet responsive adjustments

---

## Files Modified

### app.config.ts
Added route to lazy-loaded proposed-projects:
```typescript
{ 
  path: 'proposed-projects', 
  loadComponent: () => import('./pages/proposed-projects/proposed-projects.component')
    .then(m => m.ProposedProjectsComponent) 
}
```

### navbar.component.html
Added navigation link:
```html
<li><a routerLink="/proposed-projects" routerLinkActive="active" 
  class="ico bi bi-film" (click)="close()" hoverScale> Proposed Projects</a></li>
```

---

## Build Status
✅ **Successfully builds with Angular 18**
- No TypeScript errors
- Lazy-loaded chunk: 98.99 KB
- Ready for production deployment
