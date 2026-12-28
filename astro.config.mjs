import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { PRIVACY_POLICY_DRAFT } from './src/lib/consent.ts';

/**
 * Writes dist/_stats/page-titles.json ({ "/vi/…/": "Tiêu đề" }) so the stats page
 * can show page titles instead of bare paths (read by workers/stats-api.mjs).
 */
function pageTitles() {
  const decode = (t) =>
    t
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/&#0?39;|&apos;/g, "'")
      .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)));
  return {
    name: 'kit-page-titles',
    hooks: {
      'astro:build:done': async ({ dir, pages }) => {
        const titles = {};
        for (const { pathname } of pages) {
          const trimmed = pathname.replace(/^\/+|\/+$/g, '');
          const rel = trimmed ? `${trimmed}/` : '';
          const path = `/${rel}`;
          let html;
          try {
            html = await readFile(new URL(`${rel}index.html`, dir), 'utf8');
          } catch {
            continue;
          }
          const m = html.match(/<title>([^<]*)<\/title>/i);
          if (!m) continue;
          const title = decode(m[1])
            .replace(/\s+[—–|-]\s+KIT Technology\s*$/, '')
            .trim();
          if (!title || title.startsWith('Redirecting to')) continue;
          titles[path] = title;
        }
        await mkdir(new URL('_stats/', dir), { recursive: true });
        await writeFile(new URL('_stats/page-titles.json', dir), JSON.stringify(titles));
      },
    },
  };
}

/** Priority / changefreq hints for Google (VI indexable URLs only). */
function sitemapItem(page) {
  // Keep trailing slash — matches Cloudflare static hosting (200 on /path/, 307 without).
  let url = page;
  if (!url.endsWith('/') && !/\.[a-z0-9]+$/i.test(url)) {
    url = `${url}/`;
  }
  const path = url.replace('https://kittech.vn', '') || '/';

  let priority = 0.5;
  let changefreq = 'monthly';

  if (path === '/' || path === '/vi/') {
    priority = 1;
    changefreq = 'daily';
  } else if (path === '/vi/blog/' || path === '/vi/lien-he/') {
    priority = 0.9;
    changefreq = 'daily';
  } else if (path.startsWith('/vi/blog/')) {
    const depth = path.split('/').filter(Boolean).length;
    priority = depth >= 4 ? 0.8 : 0.85;
    changefreq = 'weekly';
  } else if (path.startsWith('/vi/san-pham') || path.startsWith('/vi/giai-phap')) {
    priority = 0.8;
    changefreq = 'weekly';
  } else if (path.startsWith('/vi/gioi-thieu') || path.startsWith('/vi/cong-nghe')) {
    priority = 0.7;
    changefreq = 'monthly';
  }

  return {
    url,
    changefreq,
    priority,
  };
}

// https://astro.build/config
export default defineConfig({
  site: 'https://kittech.vn',
  // Accept both /en and /en/ in local preview; Workers still 301 → trailing slash in prod.
  trailingSlash: 'ignore',
  integrations: [
    pageTitles(),
    sitemap({
      // EN pages are noindex — keep them out of the sitemap.
      // Match path prefixes only: a bare '/en' substring also hits /vi/blog/engineering/
      // and /vi/giai-phap/enterprise-platform/.
      filter: (page) => {
        const path = new URL(page).pathname;
        if (PRIVACY_POLICY_DRAFT && path.startsWith('/vi/chinh-sach-bao-mat-du-lieu')) return false;
        // '/' chỉ chuyển hướng sang /vi/; trang đơn hàng là của riêng từng khách.
        if (path === '/' || path.startsWith('/vi/dat-hang/don')) return false;
        return !path.startsWith('/en/') && path !== '/en' && !path.startsWith('/vi/thong-ke');
      },
      serialize: (item) => sitemapItem(item.url),
    }),
  ],
  i18n: {
    defaultLocale: 'vi',
    locales: ['vi', 'en'],
    routing: {
      prefixDefaultLocale: true,
    },
  },
});
