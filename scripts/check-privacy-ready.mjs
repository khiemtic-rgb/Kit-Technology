/**
 * Deploy gate: stop if the privacy policy is still a draft.
 * Fails when src/lib/consent.ts keeps PRIVACY_POLICY_DRAFT = true, or when any
 * built file in dist/ still holds a "[KIT xác nhận" / "[KIT to confirm" placeholder.
 * Run after `npm run build`, before deploying.
 */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const errors = [];

const consent = readFileSync('src/lib/consent.ts', 'utf8');
const draft = consent.match(/export const PRIVACY_POLICY_DRAFT\s*=\s*(true|false)\s*;/);
if (!draft) errors.push('PRIVACY_POLICY_DRAFT not found in src/lib/consent.ts');
else if (draft[1] !== 'false') errors.push('PRIVACY_POLICY_DRAFT is still true in src/lib/consent.ts');

const placeholders = ['[KIT xác nhận', '[KIT to confirm'];
const textExt = /\.(html|xml|txt|json|js|mjs|css)$/i;
const hits = [];
function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (textExt.test(name)) {
      const body = readFileSync(p, 'utf8');
      if (placeholders.some((s) => body.includes(s))) hits.push(p);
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

if (errors.length) {
  for (const e of errors) console.error(`::error::Privacy policy not ready: ${e}`);
  process.exit(1);
}
console.log('Privacy policy ready: not a draft, no placeholders in dist/.');
