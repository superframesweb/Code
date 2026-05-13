# Proposed Projects - Quick Reference Guide

## 📁 File Structure
```
src/app/pages/proposed-projects/
├── proposed-project.interface.ts              (45 lines)
├── proposed-projects.service.ts              (95 lines)
├── proposed-projects.component.ts            (72 lines)
├── proposed-projects.component.html          (85 lines)
├── proposed-projects.component.scss          (500+ lines, responsive)
└── proposed-project-modal/
    ├── proposed-project-modal.component.ts   (120 lines)
    └── proposed-project-modal.component.scss (280+ lines)
```

---

## 🎯 Key Code Snippets

### 1. ProposedProject Interface
```typescript
interface ProposedProject {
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

### 2. Service Sample Data Entry
```typescript
{
  id: 'pp-001',
  title: 'Kerala Noir',
  synopsis: 'A gritty crime thriller set in the backwaters of Kerala...',
  director: 'Anurag Kashyap',
  leadCast: 'Nawazuddin Siddiqui, Tabu',
  genre: ['Thriller', 'Crime', 'Drama'],
  proposedRelease: 'Q3 2025',
  budgetRange: '$15-20M',
  posterUrl: 'https://images.unsplash.com/photo-...',
  trailerUrl: 'https://commondatastorage.googleapis.com/gtv-videos-library/sample/BigBuckBunny.mp4',
  trailerDuration: '2:45'
}
```

### 3. Component State Management (Signals)
```typescript
export class ProposedProjectsComponent implements OnInit {
  projects = signal<ProposedProject[]>([]);      // All projects
  isLoading = signal(true);                      // Loading state
  selectedProject = signal<ProposedProject | null>(null);
  showModal = signal(false);                     // Modal visibility
  isEmpty = computed(() => this.projects().length === 0 && !this.isLoading());
}
```

### 4. Opening Modal
```typescript
openModal(project: ProposedProject): void {
  this.selectedProject.set(project);
  this.showModal.set(true);
}
```

### 5. Closing Modal
```typescript
closeModal(): void {
  this.showModal.set(false);
  setTimeout(() => {
    this.selectedProject.set(null);
  }, 300); // After animation
}
```

### 6. HTML Card Template
```html
<article class="project-card" 
  (click)="openModal(project)"
  tabindex="0"
  (keydown.enter)="openModal(project)"
>
  <div class="poster-container">
    <img [src]="project.posterUrl" [alt]="project.title" />
    <div class="overlay">
      <div class="play-button">▶</div>
      <p class="duration">{{ project.trailerDuration }}</p>
    </div>
  </div>
  <div class="card-content">
    <h3>{{ project.title }}</h3>
    <p class="synopsis">{{ project.synopsis }}</p>
    <!-- Key Info Grid -->
    <div class="key-info">
      <div class="info-item">
        <span class="label">Director</span>
        <span class="value">{{ project.director }}</span>
      </div>
      <!-- More info items... -->
    </div>
  </div>
</article>
```

### 7. Modal Template (Video Player)
```html
<video #videoPlayer controls controlsList="nodownload">
  <source [src]="project.trailerUrl" type="video/mp4" />
</video>
```

### 8. Grid Responsive Layout
```scss
.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 2.5rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;  // 1 column on mobile
  }

  @media (max-width: 1200px) and (min-width: 769px) {
    grid-template-columns: repeat(2, 1fr);  // 2 columns on tablet
  }
}
// 3 columns on desktop automatically
```

### 9. Hover Animation
```scss
.project-card {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

  &:hover {
    transform: translateY(-8px) scale(1.02);
    border-color: #d4af37;
    box-shadow: 0 12px 40px rgba(212, 175, 55, 0.2);

    .play-button {
      transform: scale(1.2);
    }
  }
}
```

### 10. Route Configuration
```typescript
{
  path: 'proposed-projects',
  loadComponent: () => import('./pages/proposed-projects/proposed-projects.component')
    .then(m => m.ProposedProjectsComponent)
}
```

---

## 🎨 CSS Color System
```scss
// Dark Cinematic Palette
$primary-bg: #0a0e1a;      // Main background
$card-bg: #0f172a;         // Card background
$accent: #d4af37;          // Gold accent
$text-primary: #eef2ff;    // Main text
$text-secondary: rgba(238, 242, 255, 0.75);
$text-muted: rgba(238, 242, 255, 0.6);
$border: rgba(212, 175, 55, 0.2);
```

---

## 🎬 Video Implementation Details

### No Autoplay (Critical)
```typescript
// In modal ngAfterViewInit
if (this.videoPlayer?.nativeElement) {
  const video = this.videoPlayer.nativeElement;
  video.autoplay = false;  // ← Prevents autoplay
  video.controls = true;   // ← Shows native controls
}
```

### HTML5 Video Element
```html
<video #videoPlayer controls controlsList="nodownload">
  <source [src]="project.trailerUrl" type="video/mp4" />
</video>
```

### Video Cleanup on Modal Close
```typescript
// When modal closes, video stops
if (this.videoPlayer?.nativeElement) {
  const video = this.videoPlayer.nativeElement;
  video.pause();
  video.currentTime = 0;
}
```

### ESC Key Handler
```typescript
@HostListener('document:keydown.escape')
onEscapeKey(): void {
  if (this.isOpen) {
    this.onClose();
  }
}
```

---

## ♿ Accessibility Features

### ARIA Labels
```html
<!-- Card button -->
<article 
  role="button"
  [attr.aria-label]="'Watch trailer for ' + project.title"
  tabindex="0"
></article>

<!-- Close button -->
<button aria-label="Close modal">×</button>

<!-- Modal -->
<div role="dialog" aria-modal="true" [attr.aria-labelledby]="'modal-title-' + project.id">
```

### Keyboard Navigation
- **Tab**: Move between elements
- **Enter/Space**: Activate button/card
- **ESC**: Close modal
- **Arrow Keys**: (native video player controls)

### Focus Indicators
```scss
&:focus-visible {
  outline: 2px solid #d4af37;
  outline-offset: 2px;
}
```

---

## 🔄 State Management Flow

```
User navigates to /proposed-projects
    ↓
ngOnInit() called
    ↓
loadProjects() → Service returns Observable<ProposedProject[]>
    ↓
projects.set(data) → Signal updated
isLoading.set(false) → Signal updated
    ↓
Template re-renders with grid of cards
    ↓
User clicks card
    ↓
openModal(project) → selectedProject & showModal signals update
    ↓
Modal component receives @Input properties
Modal opens with smooth animation
Video element loads (no autoplay)
    ↓
User clicks video play or close button
    ↓
closeModal() → showModal.set(false)
    ↓
Video pauses & resets
    ↓
Modal closes with animation
```

---

## 🚀 Performance Metrics

### Bundle Impact
- Lazy-loaded chunk: **98.99 KB**
- Import file size: ~0.5 KB (service) + ~2 KB (components)
- No additional npm packages required

### Rendering
- `ChangeDetectionStrategy.OnPush` on modal
- Signal-based reactivity (minimal re-renders)
- CSS animations on GPU (transform, opacity)
- Image lazy loading (`loading="lazy"`)

---

## 🛠️ Common Tasks

### Add a New Project
```typescript
// In proposed-projects.service.ts, add to proposedProjects array:
{
  id: 'pp-006',
  title: 'New Film Title',
  synopsis: 'Synopsis here...',
  director: 'Director Name',
  leadCast: 'Actor1, Actor2',
  genre: ['Genre1', 'Genre2'],
  proposedRelease: 'Q2 2026',
  budgetRange: '$X-YM',
  posterUrl: 'https://...',
  trailerUrl: 'https://...',
  trailerDuration: 'X:XX'
}
```

### Change Video URL Format
If your videos are in a different format:
```html
<!-- MP4 only (current) -->
<source [src]="project.trailerUrl" type="video/mp4" />

<!-- Add WebM for better compatibility -->
<source [src]="project.trailerUrl.replace('.mp4', '.webm')" type="video/webm" />
<source [src]="project.trailerUrl" type="video/mp4" />
```

### Modify Grid Columns
```scss
// For 4 columns on desktop:
grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));

// For 2 columns always:
grid-template-columns: repeat(2, 1fr);
```

### Change Color Scheme
Update all instances of `#d4af37` (gold) and `#0a0e1a` (black) to your preferred colors.

---

## 🐛 Debugging

### Check if Projects Loaded
```typescript
// In component
ngOnInit() {
  this.loadProjects();
  effect(() => {
    console.log('Projects:', this.projects());
    console.log('Loading:', this.isLoading());
  });
}
```

### Check Modal State
```typescript
console.log('Selected Project:', this.selectedProject());
console.log('Modal Open:', this.showModal());
```

### Check Video Element
```typescript
// In browser console
document.querySelector('video').play()
document.querySelector('video').pause()
document.querySelector('video').currentTime = 0
```

---

## ✅ Verification Checklist

- [ ] All 7 files created in correct locations
- [ ] Route added to app.config.ts
- [ ] Navbar link added and visible
- [ ] Build succeeds: `ng build`
- [ ] No TypeScript errors
- [ ] Page loads at `/proposed-projects`
- [ ] Grid displays all 5 projects
- [ ] Cards are clickable
- [ ] Modal opens on card click
- [ ] Video loads without autoplay
- [ ] ESC key closes modal
- [ ] Responsive on mobile (1 col)
- [ ] Responsive on tablet (2 col)
- [ ] Responsive on desktop (3 col)
- [ ] Hover effects work
- [ ] Focus indicators visible
- [ ] No console errors
- [ ] Accessibility features working (keyboard nav)

---

## 📚 Related Files Modified

1. [src/app/app.config.ts](src/app/app.config.ts#L8)
   - Added proposed-projects route

2. [src/app/shared/navbar/navbar.component.html](src/app/shared/navbar/navbar.component.html#L11)
   - Added navigation link to Proposed Projects

---

## 🎓 Learning Resources

- **Angular Signals**: https://angular.io/guide/signals
- **Lazy Loading Routes**: https://angular.io/guide/lazy-loading-ngmodules
- **HTML5 Video**: https://developer.mozilla.org/en-US/docs/Web/HTML/Element/video
- **CSS Grid**: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Grid_Layout
- **Accessibility (a11y)**: https://www.a11y-101.com/
