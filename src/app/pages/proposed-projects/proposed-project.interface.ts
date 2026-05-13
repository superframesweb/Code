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
