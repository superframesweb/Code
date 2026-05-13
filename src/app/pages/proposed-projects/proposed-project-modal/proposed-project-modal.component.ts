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
  templateUrl: './proposed-project-modal.component.html',
  styleUrls: ['./proposed-project-modal.component.scss']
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
