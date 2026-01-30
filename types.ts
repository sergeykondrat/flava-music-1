
export interface Release {
  id: string;
  artist: string;
  title: string;
  date: string; // ISO format YYYY-MM-DD
  label: string;
  promoBudget: number;
  links: string[];
  coverUrl: string;
  notes: string;
}

export type SortOption = 'newest' | 'artist-az' | 'title-az';

export interface User {
  username: string;
  isAdmin: boolean;
}
