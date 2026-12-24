/**
 * Stop a deploy whose build has no Cloudflare Web Analytics beacon.
 *
 * The beacon is only rendered when PUBLIC_CF_WEB_ANALYTICS_TOKEN is set at build
 * time (src/components/CloudflareAnalytics.astro). A build without it still works,
 * but /vi/thong-ke/ stops counting visits. Version 0a9d5e8c went live like that.
 *
 * Usage: node scripts/check-analytics-beacon.mjs   (after `npm run build`)
 */
import { readFileSync, existsSync } from 'node:fs';

const pages = ['dist/vi/index.html', 'dist/vi/san-pham/index.html', 'dist/en/index.html'];
const beacon = 'static.cloudflareinsights.com/beacon.min.js';
let failed = false;

for (const file of pages) {
  if (!existsSync(file)) {
    console.error(`::error::${file} not found. Run npm run build first.`);
    failed = true;
    continue;
  }
  const html = readFileSync(file, 'utf8');
  if (!html.includes(beacon) || !html.includes('data-cf-beacon')) {
    console.error(
      `::error::${file} has no Web Analytics beacon. Build with PUBLIC_CF_WEB_ANALYTICS_TOKEN set (deploy-site.yml does this).`,
    );
    failed = true;
  } else {
    console.log(`ok  ${file}`);
  }
}

if (failed) process.exit(1);
