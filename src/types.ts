export interface ProjectImage {
  src: string;
  alt: string;
  /** Tall phone screenshots are shown whole instead of cropped. */
  portrait?: boolean;
}

export interface ProjectItem {
  id: string;
  title: string;
  /** Short name for stories. */
  shortTitle: string;
  kind: string;
  role: string;
  summary: string;
  highlights: string[];
  tech: string[];
  images: ProjectImage[];
  challenge: string;
  solution: string;
  lessons: string;
  githubUrl?: string;
  demoUrl?: string;
  demoLabel?: string;
  note?: string;
}
