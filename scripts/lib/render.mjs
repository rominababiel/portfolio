import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

export const root = fileURLToPath(new URL('../..', import.meta.url));

export const FONTS_URL =
  'https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&family=Geist+Mono:wght@400;500&display=swap';

export async function loadPlaywright() {
  try {
    return await import('playwright');
  } catch {
    const globalRoot = execSync('npm root -g', { encoding: 'utf8' }).trim();
    return createRequire(`${globalRoot}/`)('playwright');
  }
}

export async function launchChromium() {
  const { chromium } = await loadPlaywright();
  try {
    return await chromium.launch();
  } catch (err) {
    const executablePath = '/opt/pw-browsers/chromium';
    if (!existsSync(executablePath)) throw err;
    return chromium.launch({ executablePath });
  }
}

export async function renderHtml(browser, html, { width, height }) {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
  await page.setContent(html, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  const png = await page.screenshot({ type: 'png', clip: { x: 0, y: 0, width, height } });
  await page.close();
  return png;
}

export async function pngToWebp(png, outFile, quality) {
  const info = await sharp(png).webp({ quality, effort: 6 }).toFile(outFile);
  return info;
}

export const kb = (bytes) => `${(bytes / 1024).toFixed(1)} KB`;

export function readProjects() {
  const source = readFileSync(`${root}src/content/projects.ts`, 'utf8');
  const field = (block, name) => {
    const m = block.match(new RegExp(`^\\s*${name}:\\s*'((?:[^'\\\\]|\\\\.)*)'`, 'm'));
    return m ? m[1].replace(/\\'/g, "'") : undefined;
  };
  const blocks = source.split(/\n {2}\{\n(?= {4}slug:)/).slice(1);
  return blocks.map((block) => {
    const imageKind = block.match(/image:\s*\{[^}]*kind:\s*'(\w+)'/)?.[1];
    return {
      slug: field(block, 'slug'),
      title: field(block, 'title'),
      kind: field(block, 'kind'),
      stack: field(block, 'stack'),
      imageKind,
    };
  });
}

export function baseStyles({ width, height, padding }) {
  return `
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link rel="stylesheet" href="${FONTS_URL}" />
    <style>
      * { box-sizing: border-box; margin: 0; padding: 0; }
      html, body { width: ${width}px; height: ${height}px; overflow: hidden; }
      body {
        position: relative;
        background: #1f2f52;
        color: #fff;
        font-family: 'Geist', system-ui, sans-serif;
        -webkit-font-smoothing: antialiased;
      }
      body::before {
        content: '';
        position: absolute; inset: 0;
        background: repeating-linear-gradient(
          -45deg,
          rgba(255,255,255,.04) 0 1px,
          transparent 1px 16px
        );
        pointer-events: none;
      }
      .frame {
        position: relative;
        width: 100%; height: 100%;
        padding: ${padding}px;
        display: flex; flex-direction: column;
      }
      .mono { font-family: 'Geist Mono', ui-monospace, monospace; font-weight: 400; }
      .brand {
        position: absolute;
        right: ${padding}px; bottom: ${padding}px;
        display: flex; align-items: center; gap: 14px;
        font-weight: 600; font-size: 40px; line-height: 1; letter-spacing: -0.02em;
      }
      .brand::after {
        content: ''; width: 14px; height: 14px; border-radius: 50%; background: #4f74c9;
      }
    </style>`;
}
