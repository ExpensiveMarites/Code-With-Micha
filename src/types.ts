export interface SkillNode {
  id: string;
  name: string;
  category: 'frontend' | 'backend' | 'tools' | 'soft-skills';
  level: number; // 0-100 percentage
  x: number; // custom SVG relative X percent
  y: number; // custom SVG relative Y percent
  iconName: string;
  description: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  tech: string[];
  bannerUrl: string;
  githubUrl: string;
  demoUrl: string;
  note?: string;
  status?: string;
  type: 'web' | 'hardware' | 'fullstack' | 'automation';
  stats?: { label: string; value: string }[];
  overview?: string;
  highlights?: string[];
  challenge?: string;
  solution?: string;
  lessons?: string;
  impact?: string;
  role?: string;
  repoLabel?: string;
  demoLabel?: string;
  imageAlt?: string;
}

export interface JourneyNode {
  id: string;
  year: string;
  role: string;
  company: string;
  description: string;
  achievements: string[];
  icon: string;
  type: 'education' | 'work' | 'milestone';
}

export interface TMDBMovie {
  id: string;
  title: string;
  overview: string;
  rating: number;
  releaseDate: string;
  genres: string[];
  backdropUrl: string;
  posterUrl: string;
  videoUrl: string; // youtube trailer embed id
}
