/**
 * Ensure the D1 database for form submissions (binding LEADS_DB) before deploy.
 * - creates database `kittech-leads` if it does not exist;
 * - applies migrations/leads/*.sql (all statements are CREATE ... IF NOT EXISTS);
 * - patches wrangler.jsonc with the LEADS_DB binding (other d1_databases entries are kept).
 * If wrangler.jsonc already pins a LEADS_DB binding and the token cannot read D1 (code 10000),
 * the pinned binding is kept and the deploy continues (schema is managed with wrangler d1 execute).
 * Any other error fails the deploy (exit 1): without LEADS_DB the contact form cannot save requests.
 */
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const NAME = process.env.CF_LEADS_D1_NAME?.trim() || 'kittech-leads';
const BINDING = 'LEADS_DB';
const WRANGLER = 'wrangler.jsonc';
const MIGRATIONS = 'migrations/leads';
const ACCOUNT_ID = process.env.CLOUDFLARE_ACCOUNT_ID?.trim();
const API_TOKEN = process.env.CLOUDFLARE_API_TOKEN?.trim();

if (!ACCOUNT_ID || !API_TOKEN) {
  console.error('::error::[leads-d1] CLOUDFLARE_ACCOUNT_ID / CLOUDFLARE_API_TOKEN missing');
  process.exit(1);
}

async function cf(path, init = {}) {
  const res = await fetch(`https://api.cloudflare.com/client/v4${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${API_TOKEN}`,
      'Content-Type': 'application/json',
      ...(init.headers || {}),
    },
  });
  const body = await res.json();
  if (!body.success) {
    throw new Error(`Cloudflare API ${path}: ${JSON.stringify(body.errors || body)}`);
  }
  return body.result;
}

try {
  const listed = await cf(`/accounts/${ACCOUNT_ID}/d1/database?name=${encodeURIComponent(NAME)}&per_page=100`);
  let db = (Array.isArray(listed) ? listed : []).find((d) => d.name === NAME);

  if (!db?.uuid) {
    console.log(`[leads-d1] creating database ${NAME}`);
    db = await cf(`/accounts/${ACCOUNT_ID}/d1/database`, {
      method: 'POST',
      // Asia-Pacific: closest D1 region to Vietnam (privacy policy, section 5).
      body: JSON.stringify({ name: NAME, primary_location_hint: 'apac' }),
    });
  }
  if (!db?.uuid) throw new Error(`Could not resolve D1 database id for ${NAME}`);
  console.log(`[leads-d1] using ${NAME} → ${db.uuid}`);

  const files = readdirSync(MIGRATIONS).filter((f) => f.endsWith('.sql')).sort();
  for (const file of files) {
    const sql = readFileSync(join(MIGRATIONS, file), 'utf8')
      .split('\n')
      .filter((line) => !line.trim().startsWith('--'))
      .join('\n');
    const statements = sql.split(';').map((s) => s.trim()).filter(Boolean);
    for (const statement of statements) {
      await cf(`/accounts/${ACCOUNT_ID}/d1/database/${db.uuid}/query`, {
        method: 'POST',
        body: JSON.stringify({ sql: statement }),
      });
    }
    console.log(`[leads-d1] applied ${file} (${statements.length} statements)`);
  }

  const raw = readFileSync(WRANGLER, 'utf8');
  const conf = JSON.parse(raw.replace(/^﻿/, '').replace(/^\s*\/\/.*$/gm, ''));
  // Only replace LEADS_DB: other D1 bindings (SOAT_DB, read by /api/stats/soat-van-ban/) stay as pinned.
  conf.d1_databases = [
    ...(conf.d1_databases || []).filter((d) => d.binding !== BINDING),
    { binding: BINDING, database_name: NAME, database_id: db.uuid },
  ];
  writeFileSync(WRANGLER, `${JSON.stringify(conf, null, 2)}\n`);
  console.log(`[leads-d1] wrote ${BINDING} into ${WRANGLER}`);
} catch (err) {
  const msg = err instanceof Error ? err.message : String(err);
  let pinned;
  try {
    const c = JSON.parse(readFileSync(WRANGLER, 'utf8').replace(/^﻿/, '').replace(/^\s*\/\/.*$/gm, ''));
    pinned = (c.d1_databases || []).find((d) => d.binding === BINDING && d.database_id);
  } catch {
    pinned = undefined;
  }
  if (pinned && msg.includes('"code":10000')) {
    console.warn(`::warning::[leads-d1] token has no D1 access; keeping pinned ${BINDING} -> ${pinned.database_name}`);
    process.exit(0);
  }
  console.error(`::error::[leads-d1] ${msg}`);
  process.exit(1);
}
