import { mkdirSync } from 'node:fs';
import { baseStyles, kb, launchChromium, pngToWebp, readProjects, renderHtml, root } from './lib/render.mjs';

const WIDTH = 1600;
const HEIGHT = 900;
const PADDING = 96;
const QUALITY = 82;

const escape = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function coverHtml({ number, kind, title, stack }) {
  return `<!doctype html>
<html lang="es"><head><meta charset="utf-8" />
${baseStyles({ width: WIDTH, height: HEIGHT, padding: PADDING })}
<style>
  .eyebrow { font-size: 26px; line-height: 1; color: #a9b7d6; }
  .center { flex: 1; display: flex; flex-direction: column; justify-content: center; gap: 36px; }
  h1 {
    max-width: 1200px;
    font-weight: 600; font-size: 96px; line-height: 1.04; letter-spacing: -0.03em;
    text-wrap: balance;
  }
  .stack { font-size: 28px; line-height: 1.3; color: #dbe3f3; max-width: 1200px; }
</style></head>
<body><div class="frame">
  <div class="eyebrow mono">${escape(number)} · ${escape(kind)}</div>
  <div class="center">
    <h1>${escape(title)}</h1>
    <div class="stack mono">${escape(stack)}</div>
  </div>
  <div class="brand">RB</div>
</div></body></html>`;
}

const only = process.argv.slice(2);
const projects = readProjects();
const covers = projects
  .map((p, i) => ({ ...p, number: String(i + 1).padStart(2, '0') }))
  .filter((p) => p.imageKind === 'cover' && (only.length === 0 || only.includes(p.slug)));

if (covers.length === 0) {
  console.log('No hay proyectos con image.kind "cover" para generar.');
  process.exit(0);
}

const outDir = `${root}public/images/projects/`;
mkdirSync(outDir, { recursive: true });

const browser = await launchChromium();
try {
  for (const p of covers) {
    const png = await renderHtml(browser, coverHtml(p), { width: WIDTH, height: HEIGHT });
    const outFile = `${outDir}${p.slug}.webp`;
    const info = await pngToWebp(png, outFile, QUALITY);
    console.log(`[gen]  ${outFile.replace(root, '')} ${info.width}×${info.height} ${kb(info.size)}`);
  }
} finally {
  await browser.close();
}
