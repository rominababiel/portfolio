import type { Profile } from '@/types/profile';

export const profile: Profile = {
  name: 'Romina Babiel',
  role: 'Desarrolladora Full Stack',
  headline: 'Desarrolladora Full Stack de aplicaciones web completas.',
  subheadline:
    'React y TypeScript en el frontend, Node.js, Express y PostgreSQL en el backend, servicios en AWS e integraciones con modelos de lenguaje.',
  available: true,
  location: 'San Juan, Argentina',
  modality: 'remoto o híbrido',
  about:
    'Soy desarrolladora Full Stack. Construyo aplicaciones web completas con React y TypeScript, Node.js y Express, PostgreSQL y servicios en AWS, y les sumo funcionalidades con modelos de lenguaje. Uso herramientas de IA para agilizar el desarrollo y revisar código, verificando siempre los resultados.',
  education: 'Henry · Carrera Full Stack Developer (2026) · Español nativo, inglés B2',
  github: 'https://github.com/rominababiel',
  linkedin: 'https://linkedin.com/in/rominababiel',
  cvPath: '/cv/CV_Romina_Babiel.pdf',
  cvFileName: 'CV Romina Babiel.pdf',
  siteUrl: 'https://portfolio-rominababiel.vercel.app',
  stack: [
    { group: 'Frontend', items: ['React', 'TypeScript', 'JavaScript', 'Tailwind CSS'] },
    { group: 'Backend', items: ['Node.js', 'Express', 'APIs REST'] },
    { group: 'Datos y cloud', items: ['PostgreSQL', 'Firestore', 'Firebase', 'AWS', 'Vercel'] },
    { group: 'IA e integraciones', items: ['LLMs', 'MCP', 'Claude Code', 'Gemini API', 'Amazon Bedrock'] },
    { group: 'Testing y herramientas', items: ['Vitest', 'Jest', 'Supertest', 'Git', 'GitHub'] },
    { group: 'Complementarios', items: ['Python', 'FastAPI'] },
  ],
};
