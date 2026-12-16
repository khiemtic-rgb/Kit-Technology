/**
 * Cloudflare Worker — static assets + SEO redirects + stats API + cron → GitHub Actions.
 * One-time setup: Cloudflare Dashboard → Workers → kittech → Settings → Variables
 *   GITHUB_PAT = fine-grained token with Actions: read + write on this repo
 *   CF_API_TOKEN = API token (Account Analytics Read + Zone Read) for /api/stats/
 *   CF_ACCOUNT_ID = Cloudflare account id (optional if token can resolve zone account)
 */
import { bumpPageView, handleStatsApi } from './stats-api.mjs';
import { LEAD_PATH, handleLeadPost, leadsMaintenance } from './leads.mjs';

/**
 * Temporary (302) redirects for pages that are being updated.
 * Remove (or change to 301) when the page is back. Keys and values use a trailing slash.
 */
const TEMP_REDIRECTS = {
  // Temporary redirect while the page is being updated.
  '/vi/blog/products/case-study-novixa/': '/vi/san-pham/novixa/',
};

async function triggerGithubWorkflow(env) {
  if (!env.GITHUB_PAT) {
    console.warn('GITHUB_PAT not set — skip workflow dispatch');
    return;
  }

  const res = await fetch(
    'https://api.github.com/repos/khiemtic-rgb/Kit-Technology/actions/workflows/scheduled-publish.yml/dispatches',
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.GITHUB_PAT}`,
        Accept: 'application/vnd.github+json',
        'Content-Type': 'application/json',
        'User-Agent': 'kittech-cron-worker',
      },
      body: JSON.stringify({ ref: 'main' }),
    },
  );

  if (!res.ok) {
    console.error('GitHub dispatch failed', res.status, await res.text());
  } else {
    console.log('GitHub workflow dispatched');
  }
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    // Prefer apex host (avoid www + non-www duplicates in Google).
    if (url.hostname === 'www.kittech.vn') {
      url.hostname = 'kittech.vn';
      return Response.redirect(url.toString(), 301);
    }

    if (url.pathname === '/' || url.pathname === '') {
      return Response.redirect(`${url.origin}/vi/`, 301);
    }

    const slashPath = url.pathname.endsWith('/') ? url.pathname : `${url.pathname}/`;

    // Before the trailing-slash 301: a redirect would turn the POST into a GET.
    if (slashPath === LEAD_PATH) {
      return handleLeadPost(request, env, ctx);
    }
    const tempTarget = TEMP_REDIRECTS[slashPath];
    if (tempTarget) {
      return Response.redirect(`${url.origin}${tempTarget}`, 302);
    }

    // Permanent trailing slash — Cloudflare static dirs return 200 on /path/, 307 without.
    const isFile = /\.[a-zA-Z0-9]+$/.test(url.pathname);
    if (!isFile && !url.pathname.endsWith('/')) {
      url.pathname = `${url.pathname}/`;
      return Response.redirect(url.toString(), 301);
    }

    if (url.pathname === '/api/stats/' || url.pathname === '/api/stats') {
      return handleStatsApi(request, env);
    }

    const response = await env.ASSETS.fetch(request);
    ctx.waitUntil(bumpPageView(env, request).catch(() => {}));
    return response;
  },

  async scheduled(event, env, ctx) {
    ctx.waitUntil(triggerGithubWorkflow(env));
    ctx.waitUntil(leadsMaintenance(env).catch((err) => console.error('[leads] maintenance', err)));
  },
};
