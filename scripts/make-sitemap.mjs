import { readFileSync, writeFileSync } from 'node:fs';
import { readProjects, root } from './lib/render.mjs';

const profileSource = readFileSync(`${root}src/content/profile.ts`, 'utf8');
const siteUrl = profileSource.match(/siteUrl:\s*'([^']+)'/)?.[1]?.replace(/\/$/, '');
if (!siteUrl) throw new Error('No se encontró siteUrl en src/content/profile.ts');

const today = new Date().toISOString().slice(0, 10);
const urls = [
  { loc: `${siteUrl}/`, priority: '1.0' },
  ...readProjects().map((p) => ({ loc: `${siteUrl}/proyectos/${p.slug}`, priority: '0.8' })),
];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${u.priority}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>
`;

const robots = `User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`;

writeFileSync(`${root}public/sitemap.xml`, sitemap);
writeFileSync(`${root}public/robots.txt`, robots);
console.log(`[gen]  public/sitemap.xml (${urls.length} URLs)`);
console.log('[gen]  public/robots.txt');
