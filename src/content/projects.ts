import type { Project } from '@/types/project';

const GH = 'https://github.com/rominababiel/';

export const projects: Project[] = [
  {
    slug: 'ai-driven-ecommerce',
    title: 'AI Driven E-Commerce',
    kind: 'Web + IA',
    short: 'Comercio electrónico con acceso por roles y un asistente conectado al catálogo.',
    stack: 'React · TypeScript · Tailwind · AWS Amplify · Bedrock',
    summary:
      'E-commerce de ropa urbana con catálogo, filtros, carrito, checkout, roles de admin y cliente, y un agente de IA que recomienda prendas y arma outfits con el catálogo real.',
    problem:
      'Una tienda online necesita que el cliente encuentre rápido qué comprar. Un buscador con filtros no alcanza para sugerir combinaciones, y un chatbot genérico puede inventar productos que no existen.',
    points: [
      'Arquitectura por features con puertos y adaptadores: cambiar de proveedor solo afecta un archivo.',
      'Funciona en modo local sin AWS o conectada a Amplify Gen 2 con Cognito, AppSync y DynamoDB.',
      'Agente con Amazon Bedrock y una herramienta que consulta el catálogo: responde en streaming y solo recomienda productos reales.',
      'Seguridad en el backend: escritura solo para admins y pedidos visibles para su dueño.',
    ],
    tags: ['React 19', 'TypeScript', 'Tailwind CSS', 'AWS Amplify Gen 2', 'Cognito', 'DynamoDB', 'Amazon Bedrock', 'Vitest'],
    metrics: [
      { value: '2', label: 'roles con permisos' },
      { value: '4', label: 'puertos de servicio' },
      { value: 'AWS', label: 'o modo local' },
    ],
    links: [
      { label: 'Ver aplicación', href: 'https://main.d1hdx6f49r2alg.amplifyapp.com' },
      { label: 'Código', href: GH + 'ai-driven-ecommerce' },
    ],
    image: { src: '/images/projects/ai-driven-ecommerce.webp', alt: 'Portada de la tienda AI Driven E-Commerce con el menú, el buscador y el hero de la colección', kind: 'screenshot' },
  },
  {
    slug: 'miniblog-api',
    title: 'MiniBlog API',
    kind: 'Backend',
    short: 'API REST con PostgreSQL, documentación interactiva y pruebas automatizadas.',
    stack: 'Node.js · Express · PostgreSQL · OpenAPI · Jest',
    summary:
      'API REST para gestionar autores, publicaciones y comentarios, con validaciones, manejo centralizado de errores, documentación OpenAPI y deploy en Railway.',
    problem:
      'Un servicio de contenidos necesitaba una API confiable: que valide cada dato, que responda con el código HTTP correcto y que otro equipo pueda usarla sin preguntar.',
    points: [
      'Consultas SQL parametrizadas con el driver pg, sin ORM.',
      'Los errores de PostgreSQL se traducen según su código SQLSTATE en lugar de devolver un 500 genérico.',
      'Validación de entrada con express-validator y detalle por campo.',
      'Documentación interactiva con Swagger UI servida desde la propia API.',
    ],
    tags: ['Node.js', 'Express', 'PostgreSQL', 'OpenAPI', 'Jest', 'Supertest', 'Railway'],
    metrics: [
      { value: '14', label: 'endpoints' },
      { value: '54', label: 'tests' },
      { value: '100%', label: 'cobertura' },
    ],
    links: [
      { label: 'Documentación', href: 'https://miniblog-api-production-9b50.up.railway.app/docs' },
      { label: 'Código', href: GH + 'miniblog-api' },
    ],
    image: { src: '/images/projects/miniblog-api.webp', alt: 'Portada de MiniBlog API', kind: 'cover' },
  },
  {
    slug: 'github-mcp-server',
    title: 'GitHub MCP Server',
    kind: 'IA · Tooling',
    short: 'Integración de asistentes de IA con operaciones de GitHub mediante MCP.',
    stack: 'Node.js · TypeScript · MCP SDK · Octokit · Zod',
    summary:
      'Servidor Model Context Protocol que permite a un agente de IA operar GitHub con lenguaje natural: repositorios, issues, ramas, commits y pull requests.',
    problem:
      'Los equipos repiten varias veces por día las mismas tareas en GitHub y cada una obliga a salir del editor. Un asistente que solo conversa puede explicar cómo hacerlo, pero no lo hace.',
    points: [
      'Cada input se valida con Zod antes de llamar a GitHub.',
      'Errores clasificados y traducidos a lenguaje natural para que el agente pueda explicarlos.',
      'Reintentos según el tipo de fallo: el rate limit siempre, los fallos de red solo en lecturas.',
      'Logs en stderr con tokens y datos sensibles ocultos.',
    ],
    tags: ['Node.js', 'TypeScript', 'MCP SDK', 'Octokit', 'Zod', 'Vitest'],
    metrics: [
      { value: '10', label: 'tools' },
      { value: '127', label: 'tests' },
      { value: 'stdio', label: 'entrada y salida estándar, sin puertos abiertos' },
    ],
    links: [{ label: 'Código', href: GH + 'github-mcp-server' }],
    image: { src: '/images/projects/github-mcp-server.webp', alt: 'Portada de GitHub MCP Server', kind: 'cover' },
    prompt: {
      text: 'Creá la rama feat/docs en demo-mcp, agregá docs/guia.md con una guía breve y abrí un pull request hacia main',
      steps: ['create_branch', 'create_commit', 'create_pull_request'],
      outcome: 'enlace al pull request',
    },
  },
  {
    slug: 'gestor-estrategico-tareas',
    title: 'Gestor estratégico de tareas',
    kind: 'Web app',
    short: 'Tareas por usuario con autenticación, tiempo real y resúmenes por email.',
    stack: 'React · TypeScript · Firebase · AWS SES · Vercel',
    summary:
      'Aplicación para que cada empleado gestione sus tareas diarias, con su propia cuenta, sincronización en tiempo real entre dispositivos y un resumen por email.',
    problem:
      'El cliente necesitaba que sus empleados organicen sus tareas de forma persistente y desde cualquier dispositivo, sin un servidor propio que mantener.',
    points: [
      'Login con email o Google, verificación de email y rutas protegidas.',
      'Tareas sincronizadas en tiempo real con Cloud Firestore.',
      'Reglas de seguridad verificadas con dos usuarios reales en 10 casos.',
      'Resumen por email con AWS SES desde una Vercel Function: el servidor decide el destinatario.',
    ],
    tags: ['React', 'TypeScript', 'Firebase Auth', 'Firestore', 'AWS SES', 'Vercel', 'Vitest'],
    metrics: [
      { value: '10', label: 'casos de seguridad verificados' },
      { value: '75', label: 'tests' },
      { value: 'Tiempo real', label: 'entre dispositivos' },
    ],
    links: [
      { label: 'Ver aplicación', href: 'https://gestor-estrategico-tareas-tan.vercel.app' },
      { label: 'Código', href: GH + 'gestor-estrategico-tareas' },
    ],
    image: { src: '/images/projects/gestor-estrategico-tareas.webp', alt: 'Vista Mis tareas del gestor: formulario de nueva tarea, barra de progreso, filtros y lista de tareas', kind: 'screenshot' },
  },
  {
    slug: 'comicsanscon-chat',
    title: 'ComicSansCon Chat',
    kind: 'IA',
    short: 'Chat con Google Gemini, streaming e historial por personaje.',
    stack: 'JavaScript · Gemini · Vercel Functions · Vitest',
    summary:
      'Aplicación para conversar con personajes de cómic, con respuestas de Google Gemini servidas desde una función serverless.',
    problem:
      'Una agencia quería validar si un personaje de IA mantiene su voz, si se puede integrar el modelo sin exponer la clave y si la demo funciona en el celular.',
    points: [
      'Respuestas en streaming: el texto aparece palabra a palabra.',
      'Si un modelo no empieza a responder en 3,5 s se lanza otro en paralelo y gana el primero.',
      'La clave y los prompts viven solo en el servidor.',
      'JavaScript sin framework, con router propio sobre History API.',
    ],
    tags: ['JavaScript', 'Google Gemini', 'Vercel Functions', 'Vite', 'Vitest'],
    metrics: [
      { value: '146', label: 'tests' },
      { value: '4', label: 'personajes' },
      { value: '3,5 s', label: 'para lanzar el modelo alternativo' },
    ],
    links: [
      { label: 'Ver aplicación', href: 'https://comicsanscon-chat.vercel.app' },
      { label: 'Código', href: GH + 'comicsanscon-chat' },
    ],
    image: { src: '/images/projects/comicsanscon-chat.webp', alt: 'Captura del chat de ComicSansCon en escritorio', kind: 'screenshot' },
  },
];

export function findProject(slug: string | undefined): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function projectNumber(index: number): string {
  return String(index + 1).padStart(2, '0');
}
