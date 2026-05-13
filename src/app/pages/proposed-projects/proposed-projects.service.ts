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
      title: 'The final verdict',
      synopsis:
        'A gritty crime thriller set in the backwaters of Kerala. A former intelligence officer is pulled into a dangerous web of corruption and vengeance when a mysterious woman from his past resurfaces with a deadly agenda.',
      director: 'Abhilash',
      leadCast: 'Nawazuddin Siddiqui, Tabu',
      genre: ['Thriller', 'Crime', 'Drama'],
      proposedRelease: 'Q3 2026',
      budgetRange: '$15-20M',
      posterUrl:
        'assets/Images/ProposedProjects/pp-001-poster.jpg',
      trailerUrl:
        'assets/videos/Policestation.mp4',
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
        'assets/Images/ProposedProjects/pp-001-poster.jpg',
      trailerUrl:
        'assets/videos/Policestation.mp4',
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
        'assets/Images/ProposedProjects/pp-001-poster.jpg',
      trailerUrl:
        'assets/videos/Policestation.mp4',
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
        'assets/Images/ProposedProjects/pp-004-poster.jpg',
      trailerUrl:
        'assets/videos/Policestation.mp4',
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
        'assets/Images/ProposedProjects/pp-001-poster.jpg',
      trailerUrl:
        'assets/videos/Policestation.mp4',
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
