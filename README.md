# Portfolio · Romina Babiel

Portfolio personal de Romina Babiel, desarrolladora Full Stack: presentación, stack y cinco proyectos con su caso, métricas y enlaces.

**Producción:** https://portfolio-rominababiel.vercel.app

## Stack

React 19 · TypeScript · Vite 8 · React Router · Tailwind CSS 4 · Vitest 5 + Testing Library · oxlint · Node 22 · Vercel.

Los assets (portadas, imagen Open Graph, sitemap) se generan con scripts en Node usando `sharp` y Playwright.

## Estructura del proyecto

```
├─ api/
│  ├─ contact.ts           Vercel Function: recibe el formulario y envía el email con AWS SES
│  └─ _lib/                Validación del mensaje, cliente de SES y variables de entorno
├─ public/
│  ├─ cv/                  CV en PDF
│  ├─ images/              Foto del hero, capturas y portadas (WebP)
│  ├─ og.png               Imagen Open Graph
│  └─ robots.txt, sitemap.xml
├─ scripts/                Generación de imágenes, portadas, OG y sitemap
├─ src/
│  ├─ components/          UI por dominio: layout, projects, contact
│  ├─ content/             Contenido tipado: profile.ts y projects.ts
│  ├─ features/            Lógica pura (mensajes de error del contacto)
│  ├─ pages/               Home, proyecto y 404
│  ├─ routes/              Router y rutas
│  ├─ services/            Llamada a /api/contact
│  ├─ styles/              Tailwind y tokens de diseño
│  ├─ types/               Tipos de contenido
│  └─ utils/               Helpers
├─ tests/                  Tests de páginas, unitarios y de la API
└─ .github/workflows/      Lint, typecheck, tests y build en cada push y PR
```

## Ejecución local

```bash
npm install
npm run dev
```

La app queda en http://localhost:5173. El servidor de desarrollo también sirve `/api/contact` con la misma firma que usa Vercel, así que el formulario funciona en local si creás un `.env` a partir de `.env.example`. Sin esas variables, el formulario responde "No se pudo enviar el mensaje" y el resto del sitio funciona igual.

Para verificar todo antes de subir cambios:

```bash
npm run lint && npm run typecheck && npm test && npm run build
```

## Formulario de contacto

El email no aparece en la página: el formulario hace `POST /api/contact` y una Vercel Function envía el mensaje con AWS SES a tu casilla, con el remitente como `Reply-To` para responder directo desde el correo.

- Validación en el servidor: nombre de 2 a 80 caracteres, email con formato válido, mensaje de 10 a 2000 caracteres.
- Campo trampa para bots (`website`, oculto): si viene completo, se responde `ok` y el mensaje se descarta.
- Las credenciales viven solo en el servidor. Nunca uses el prefijo `VITE_` para estas variables.

| Variable | Descripción |
| --- | --- |
| `SES_REGION` | Región de SES, por ejemplo `us-east-1` |
| `SES_ACCESS_KEY_ID` | Clave de un usuario IAM con permiso `ses:SendEmail` |
| `SES_SECRET_ACCESS_KEY` | Secreto de esa clave |
| `SES_FROM_EMAIL` | Remitente verificado en SES |
| `CONTACT_TO_EMAIL` | Casilla donde querés recibir los mensajes. Mientras SES esté en modo sandbox también tiene que estar verificada |

En Vercel se cargan en **Settings → Environment Variables** del proyecto. Podés reutilizar las credenciales de SES del gestor de tareas.

## Cómo agregar o editar un proyecto

1. Editá `src/content/projects.ts`. Cada proyecto es un objeto `Project` (ver `src/content/types.ts`) con `slug`, `title`, `kind`, `stack`, `summary`, `problem`, `points`, `tags`, exactamente tres `metrics`, al menos un `links` (el primero es el principal) y una `image`. El orden del array es el orden en que se muestran.
2. Elegí la imagen:
   - Si tenés una captura real, ponela en `public/images/projects/<slug>.webp` (ancho 1600 recomendado) y usá `image.kind: 'screenshot'`. Si la captura está en `assets-src/`, agregá la entrada en `scripts/optimize-images.mjs` y corré `npm run assets:images`.
   - Si no tenés captura, usá `image.kind: 'cover'` y corré `npm run assets:covers` (o `node scripts/make-covers.mjs <slug>` para una sola): genera una portada con el número, el título y el stack.
3. Corré `node scripts/make-sitemap.mjs` para sumar la URL nueva al sitemap.
4. Corré `npm test`: `tests/projects.test.ts` valida slugs, links, métricas y que exista la imagen.

## Scripts

| Script                           | Descripción                                                                   |
| -------------------------------- | ----------------------------------------------------------------------------- |
| `npm run dev`                    | Servidor de desarrollo                                                        |
| `npm run build`                  | Type-check y build de producción en `dist/`                                   |
| `npm run typecheck`              | `tsc -b` sin emitir                                                           |
| `npm run lint`                   | Linter (oxlint)                                                               |
| `npm test`                       | Tests con Vitest (páginas y contenido)                                        |
| `npm run assets:images`          | Convierte `assets-src/` a WebP (hero y capturas). `--force` regenera todo     |
| `npm run assets:covers`          | Genera las portadas de los proyectos con `image.kind: 'cover'`                |
| `npm run assets:og`              | Genera `public/og.png`                                                        |
| `node scripts/make-sitemap.mjs`  | Genera `public/robots.txt` y `public/sitemap.xml` a partir de `src/content`   |

Los scripts `assets:covers` y `assets:og` usan Playwright con Chromium. No es dependencia del proyecto: se carga desde la instalación global (`npm i -g playwright && npx playwright install chromium`). Las imágenes de origen en `assets-src/` no se versionan; los WebP generados en `public/` sí.

## Deploy en Vercel

1. Importá el repositorio en Vercel.
2. Framework preset: **Vite**. Build command: `npm run build`. Output directory: `dist`.
3. No hace falta configurar nada más: `vercel.json` ya tiene el rewrite SPA (`/(.*)` → `/index.html`) para que las rutas `/proyectos/<slug>` funcionen al recargar.

Si cambiás el dominio, actualizá `siteUrl` en `src/content/profile.ts`, las metas `og:url` / `og:image` / `twitter:image` en `index.html` y volvé a correr `node scripts/make-sitemap.mjs`.

## Publicar el repositorio

Creá el repositorio vacío `rominababiel/portfolio` en GitHub (sin README ni .gitignore) y después:

```bash
git remote add origin https://github.com/rominababiel/portfolio.git
git push -u origin main
```

Con GitHub CLI, en un solo paso:

```bash
gh repo create rominababiel/portfolio --public --source=. --remote=origin --push
```

El workflow de `.github/workflows/ci.yml` corre lint, typecheck, tests y build en cada push y pull request a `main`.

## Decisiones

- **Mismo toolchain que `ai-driven-ecommerce`**: Vite, React 19, TypeScript, Tailwind 4, Vitest y oxlint, para no aprender dos configuraciones distintas y reutilizar lo que ya funciona.
- **Contenido tipado en un solo archivo**: perfil y proyectos viven en `src/content/` con tipos en `types.ts`; agregar un proyecto es editar un objeto y el compilador avisa si falta un campo.
- **Portadas generadas para proyectos sin captura**: las APIs y herramientas de línea de comandos no tienen pantalla que mostrar, así que `make-covers.mjs` genera una portada consistente con el título y el stack.
- **Métricas verificadas**: los números de cada tarjeta (tests, endpoints, cobertura) salen de correr las suites de cada repositorio, no de memoria.
