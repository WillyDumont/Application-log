
export enum GamificationLevel {
  PADAWAN = 'Padawan',
  CHEVALIER = 'Chevalier',
  MAITRE = 'Maître',
  GRAND_MAITRE = 'Grand Maître',
}

export enum SiteLevel {
  BRONZE = 'Bronze',
  ARGENT = 'Argent',
  OR = 'Or',
  PLATINE = 'Platine',
}

export interface User {
  id: number;
  name: string;
  avatar: string;
  level: GamificationLevel;
  points: number;
  site: string;
  innovationTeam: string;
  friends: number[];
}

export interface Comment {
  id: number;
  authorId: number;
  text: string;
  timestamp: string;
}

export interface Idea {
  id: number;
  title: string;
  description: string;
  authorId: number;
  votes: number;
  comments: Comment[];
}

export interface Newsletter {
  id: number;
  title: string;
  summary: string;
  imageUrl: string;
  date: string;
  featured: boolean;
}

export interface Contact {
  id: number;
  name: string;
  role: string;
  email: string;
  phone: string;
  avatar: string;
  siteId?: number;
}

export interface Site {
  id: number;
  name: string;
  level: SiteLevel;
  score: number;
  evolutionPoints: number;
  maxPointsForLevel: number;
  imageUrl: string;
  metrics: {
    assiduite: number; // percentage
    questionsPosees: number;
    personnesSurSite: number;
    evolutions: number;
  };
}