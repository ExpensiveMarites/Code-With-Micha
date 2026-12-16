export interface ProjectImage {
  src: string;
  alt: string;
}

export interface ProjectItem {
  id: string;
  /** Background colour of the project, and the text colour that reads on it. */
  color: string;
  ink: string;
  title: string;
  /** Short name for the gallery menu. */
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
