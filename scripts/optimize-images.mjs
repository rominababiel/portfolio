import { existsSync, mkdirSync, statSync } from 'node:fs';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = fileURLToPath(new URL('..', import.meta.url));
const src = (name) => `${root}assets-src/${name}`;
const out = (name) => `${root}public/images/${name}`;
const force = process.argv.includes('--force');

const jobs = [
  { from: src('romina.png'), to: out('hero/romina-1200.webp'), width: 1200, quality: 80, maxKB: 200, enlarge: true },
  { from: src('romina.png'), to: out('hero/romina-600.webp'), width: 600, quality: 80, maxKB: 200 },
  { from: src('chat-desktop.png'), to: out('projects/comicsanscon-chat.webp'), width: 1600, quality: 80 },
];

function encode(job, quality) {
  return sharp(job.from)
    .resize({ width: job.width, withoutEnlargement: !job.enlarge })
    .webp({ quality, effort: 6 })
    .toFile(job.to);
}

function upToDate(from, to) {
  return existsSync(to) && statSync(to).mtimeMs >= statSync(from).mtimeMs;
}

for (const job of jobs) {
  if (!existsSync(job.from)) {
    console.warn(`[skip] no existe ${job.from}`);
    continue;
  }
  if (!force && upToDate(job.from, job.to)) {
    console.log(`[ok]   ${job.to.replace(root, '')} ya está actualizado`);
    continue;
  }
  mkdirSync(dirname(job.to), { recursive: true });

  let quality = job.quality;
  let info = await encode(job, quality);
  while (job.maxKB && info.size > job.maxKB * 1024 && quality > 40) {
    quality -= 5;
    info = await encode(job, quality);
  }

  console.log(
    `[gen]  ${job.to.replace(root, '')} ${info.width}×${info.height} ${(info.size / 1024).toFixed(1)} KB (q${quality})`,
  );
}
