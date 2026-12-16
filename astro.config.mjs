import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { PRIVACY_POLICY_DRAFT } from './src/lib/consent.ts';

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
    lastmod: new Date().toISOString(),
  };
}

// https://astro.build/config
export default defineConfig({
  site: 'https://kittech.vn',
  // Accept both /en and /en/ in local preview; Workers still 301 → trailing slash in prod.
  trailingSlash: 'ignore',
  integrations: [
    sitemap({
      // EN pages are noindex — keep them out of the sitemap.
      // Match path prefixes only: a bare '/en' substring also hits /vi/blog/engineering/
      // and /vi/giai-phap/enterprise-platform/.
      filter: (page) => {
        const path = new URL(page).pathname;
        if (PRIVACY_POLICY_DRAFT && path.startsWith('/vi/chinh-sach-bao-mat-du-lieu')) return false;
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
