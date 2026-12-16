/**
 * Convert one source picture (PNG/JPG from Gemini, a photo, a screenshot) into the WebP the site expects.
 *
 *   node scripts/site-image-webp.mjs <source file> <key from src/lib/site-images.ts>
 *   node scripts/site-image-webp.mjs "C:/Users/me/Downloads/Gemini_Generated_Image_x.png" dv-04
 *
 * - The source file is only read, never changed or moved (keep the original).
 * - Crops to the frame ratio of that key, anchored bottom-right so the Gemini mark in that corner is kept, resizes (hero 1920 px wide, others 1200 px),
 *   then lowers WebP quality until the file fits: hero < 250 KB, others < 150 KB.
 * - Nothing is painted over the picture: the Gemini sparkle mark stays where it is.
 * - Writes public/images/site/<file>.
 */
import { readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';

const [src, key] = process.argv.slice(2);
if (!src || !key) {
  console.error('Usage: node scripts/site-image-webp.mjs <source file> <image key>');
  process.exit(1);
}

// Read file name and ratio for the key straight from site-images.ts (no TS build needed).
const registry = readFileSync('src/lib/site-images.ts', 'utf8');
const block = registry.match(new RegExp(`\\s'?${key.replace(/[-]/g, '\\-')}'?:\\s*\\{([^}]*)\\}`));
if (!block) {
  console.error(`Key "${key}" not found in src/lib/site-images.ts`);
  process.exit(1);
}
const file = block[1].match(/file:\s*'([^']+)'/)?.[1];
const ratio = block[1].match(/ratio:\s*'(\d+):(\d+)'/);
if (!file || !ratio) {
  console.error(`Key "${key}" has no file or ratio`);
  process.exit(1);
}

const isHero = key === 'hero';
const width = isHero ? 1920 : 1200;
const height = Math.round((width * Number(ratio[2])) / Number(ratio[1]));
const maxBytes = (isHero ? 250 : 150) * 1024;
const out = join('public', 'images', 'site', file);

const base = sharp(src).rotate().resize(width, height, { fit: 'cover', position: 'southeast' });
let quality = 82;
let buf;
for (;;) {
  buf = await base.clone().webp({ quality, effort: 6 }).toBuffer();
  if (buf.length <= maxBytes || quality <= 40) break;
  quality -= 4;
}
if (buf.length > maxBytes) {
  console.error(`Could not get ${file} under ${maxBytes / 1024} KB (got ${(buf.length / 1024).toFixed(0)} KB at q${quality}).`);
  process.exit(1);
}
await sharp(buf).toFile(out);
const meta = await sharp(src).metadata();
console.log(
  `${key}: ${src} (${meta.width}x${meta.height}, ${(statSync(src).size / 1024).toFixed(0)} KB) → ${out} (${width}x${height}, q${quality}, ${(buf.length / 1024).toFixed(0)} KB)`,
);
