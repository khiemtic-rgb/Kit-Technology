/**
 * Deploy gate: stop if the privacy policy is still a draft or a page still shows an image placeholder.
 * Fails when src/lib/consent.ts keeps PRIVACY_POLICY_DRAFT = true, when any
 * built file in dist/ still holds a "[KIT xác nhận" / "[KIT to confirm" placeholder,
 * or when a built page still has a grey image box (data-image-placeholder, see SiteImage.astro).
 * Run after `npm run build`, before deploying.
 */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const errors = [];

const consent = readFileSync('src/lib/consent.ts', 'utf8');
const draft = consent.match(/export const PRIVACY_POLICY_DRAFT\s*=\s*(true|false)\s*;/);
if (!draft) errors.push('PRIVACY_POLICY_DRAFT not found in src/lib/consent.ts');
else if (draft[1] !== 'false') errors.push('PRIVACY_POLICY_DRAFT is still true in src/lib/consent.ts');

const placeholders = ['[KIT xác nhận', '[KIT to confirm', '[CHỜ CHỦ ĐIỀN'];
const textExt = /\.(html|xml|txt|json|js|mjs|css)$/i;
const hits = [];
const missingImages = new Map();
function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (textExt.test(name)) {
      const body = readFileSync(p, 'utf8');
      if (placeholders.some((s) => body.includes(s))) hits.push(p);
      if (name.endsWith('.html')) {
        for (const m of body.matchAll(/data-image-placeholder="([^"]+)"/g)) {
          if (!missingImages.has(m[1])) missingImages.set(m[1], p);
        }
      }
    }
  }
}
try {
  walk('dist');
} catch {
  errors.push('dist/ not found: run npm run build first');
}
if (hits.length) {
  errors.push(`placeholder text left in ${hits.length} built file(s):\n  ${hits.slice(0, 20).join('\n  ')}`);
}

if (missingImages.size) {
  errors.push(
    `image placeholder left for ${missingImages.size} file(s) in public/images/site/ (see HUONG-DAN-THAY-ANH.md):\n  ` +
      [...missingImages].map(([file, page]) => `${file}  (e.g. ${page})`).join('\n  '),
  );
}

if (errors.length) {
  for (const e of errors) console.error(`::error::Not ready to deploy: ${e}`);
  process.exit(1);
}
console.log('Ready to deploy: privacy policy not a draft, no text or image placeholders in dist/.');
