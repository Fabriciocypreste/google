export interface Content {
  id: string;
  title: string;
  description: string;
  type: 'movie' | 'series' | 'channel';
  genres: string[];
  posterUrl: string;
  backdropUrl: string;
  releaseYear: number;
  rating: number;
  duration?: string;
  seasons?: number;
  streamUrl?: string;
}
