export interface ProjectLink {
  label: 'Ver aplicación' | 'Documentación' | 'Código';
  href: string;
}

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface ProjectImage {
  src: string;
  alt: string;
  kind: 'screenshot' | 'cover';
}

export interface ProjectPrompt {
  text: string;
  steps: string[];
  outcome: string;
}

export interface Project {
  slug: string;
  title: string;
  kind: string;
  short: string;
  stack: string;
  summary: string;
  problem: string;
  points: string[];
  tags: string[];
  metrics: ProjectMetric[];
  links: ProjectLink[];
  image: ProjectImage;
  prompt?: ProjectPrompt;
}
