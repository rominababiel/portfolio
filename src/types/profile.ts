export interface StackGroup {
  group: string;
  items: string[];
}

export interface Profile {
  name: string;
  role: string;
  headline: string;
  subheadline: string;
  available: boolean;
  location: string;
  modality: string;
  about: string;
  education: string;
  github: string;
  linkedin: string;
  cvPath: string;
  cvFileName: string;
  siteUrl: string;
  stack: StackGroup[];
}
