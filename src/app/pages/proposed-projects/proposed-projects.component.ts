import { Component, OnInit, signal, computed, inject, effect, HostListener, ViewContainerRef, Injector } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProposedProjectsService } from './proposed-projects.service';
import { ProposedProject } from './proposed-project.interface';
import { ProposedProjectModalComponent } from './proposed-project-modal/proposed-project-modal.component';
import { ProjectNavComponent } from '../../shared/project-nav/project-nav.component';

/**
 * ProposedProjectsComponent
 * Displays a curated collection of proposed film projects in a responsive grid
 * Features hero banner, responsive layout (1-3 cols), and modal video playback
 */
@Component({
  selector: 'app-proposed-projects',
  standalone: true,
  imports: [CommonModule, RouterModule, ProposedProjectModalComponent, ProjectNavComponent],
  templateUrl: './proposed-projects.component.html',
  styleUrls: ['./proposed-projects.component.scss'],
  schemas: []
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
