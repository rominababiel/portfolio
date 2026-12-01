import sharp from 'sharp';
import { baseStyles, kb, launchChromium, renderHtml, root } from './lib/render.mjs';

const WIDTH = 1200;
const HEIGHT = 630;
const PADDING = 72;

const NAME = 'Romina Babiel';
const ROLE = 'Desarrolladora Full Stack';
const LINE = 'React · TypeScript · Node.js · PostgreSQL · AWS · LLMs';

const html = `<!doctype html>
<html lang="es"><head><meta charset="utf-8" />
${baseStyles({ width: WIDTH, height: HEIGHT, padding: PADDING })}
<style>
  .center { flex: 1; display: flex; flex-direction: column; justify-content: center; gap: 22px; }
  h1 { font-weight: 600; font-size: 92px; line-height: 1; letter-spacing: -0.03em; }
  .role { font-weight: 500; font-size: 40px; line-height: 1.1; color: #dbe3f3; letter-spacing: -0.01em; }
  .line { margin-top: 26px; font-size: 24px; line-height: 1.3; color: #a9b7d6; }
  .brand { font-size: 36px; }
</style></head>
<body><div class="frame">
  <div class="center">
    <h1>${NAME}</h1>
    <div class="role">${ROLE}</div>
    <div class="line mono">${LINE}</div>
  </div>
  <div class="brand">RB</div>
</div></body></html>`;

const browser = await launchChromium();
try {
  const png = await renderHtml(browser, html, { width: WIDTH, height: HEIGHT });
  const outFile = `${root}public/og.png`;
  const info = await sharp(png).png({ compressionLevel: 9, palette: true }).toFile(outFile);
  console.log(`[gen]  ${outFile.replace(root, '')} ${info.width}×${info.height} ${kb(info.size)}`);
} finally {
  await browser.close();
}
