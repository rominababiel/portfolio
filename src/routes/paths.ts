export const ROUTES = {
  home: '/',
  projects: '/#proyectos',
  about: '/#sobre-mi',
  stack: '/#stack',
  contact: '/#contacto',
  project: (slug: string) => `/proyectos/${slug}`,
} as const;
