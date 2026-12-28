/**
 * Cloudflare Worker — static assets + SEO redirects + stats API + cron → GitHub Actions.
 * One-time setup: Cloudflare Dashboard → Workers → kittech → Settings → Variables
 *   GITHUB_PAT = fine-grained token with Actions: read + write on this repo
 *   CF_API_TOKEN = API token (Account Analytics Read + Zone Read) for /api/stats/
 *   CF_ACCOUNT_ID = Cloudflare account id (optional if token can resolve zone account)
 */
import { bumpPageView, handleStatsApi } from './stats-api.mjs';
import { LEAD_PATH, handleLeadPost, leadsMaintenance } from './leads.mjs';
import { handleSoatVanBanStats } from './soat-van-ban-stats.mjs';
import { ORDER_API_PATH, ORDER_PAGE_PATH, handleOrderPage, handleOrderPost, orderOpen } from './dat-hang.mjs';
import { DEM_PATH, handleDemPost, handleLuotXemStats } from './dem-luot-xem.mjs';

/**
 * Temporary (302) redirects for pages that are being updated.
 * Remove (or change to 301) when the page is back. Keys and values use a trailing slash.
 */
const TEMP_REDIRECTS = {
  // Temporary redirect while the page is being updated.
  '/vi/blog/products/case-study-novixa/': '/vi/san-pham/',
  // Tạm ẩn phần cứng theo yêu cầu Ban Giám đốc 17/12/2026 (status 'hidden' trong src/lib/services.ts).
  // Mở lại: đổi status về 'live' và xoá hai dòng này. Không đổi thành 301.
  '/vi/dich-vu/ha-tang-thiet-bi/': '/vi/dich-vu/',
  '/vi/dich-vu/dien-nhe-he-thong-thong-minh/': '/vi/dich-vu/',
};

/**
 * Permanent (301) redirects: old Vietnamese pages replaced by the 2026-12 redesign.
 * These pages are no longer built (see OLD_VI_PAGES in src/lib/old-pages.ts), so the request reaches the Worker.
 * Keep this list in sync with src/lib/old-pages.ts.
 */
const OLD_PAGE_REDIRECTS = {
  // Bài trùng: giữ bản business/ (đăng trước, đang ở trang chủ), 17/12/2026.
  '/vi/blog/ai/sau-ngay-go-live-thu-thach-that-su-cua-san-pham-cong-nghe/':
    '/vi/blog/business/sau-ngay-go-live-thu-thach-that-su-cua-san-pham-cong-nghe/',
  // Bản sao lạc ở thư mục gốc nội dung: giữ bản technology/, 17/12/2026.
  '/vi/blog/technology/2026-08-12-cong-nghe-khong-chi-de-hien-dai-hoa-goc-nhin-ve-gia-tri-thuc-te-cho-doanh-nghiep/':
    '/vi/blog/technology/cong-nghe-khong-chi-de-hien-dai-hoa-goc-nhin-ve-gia-tri-thuc-te-cho-doanh-nghiep/',
  '/vi/gioi-thieu/ve-chung-toi/': '/vi/gioi-thieu/',
  '/vi/gioi-thieu/cau-chuyen-kit/': '/vi/gioi-thieu/',
  '/vi/gioi-thieu/tam-nhin/': '/vi/gioi-thieu/',
  '/vi/gioi-thieu/su-menh/': '/vi/gioi-thieu/',
  '/vi/gioi-thieu/gia-tri-cot-loi/': '/vi/gioi-thieu/',
  '/vi/gioi-thieu/cong-nghe/': '/vi/gioi-thieu/',
  '/vi/gioi-thieu/vi-sao-chon-kit/': '/vi/gioi-thieu/',
  '/vi/gioi-thieu/doi-ngu/': '/vi/gioi-thieu/',
  '/vi/gioi-thieu/lien-he/': '/vi/lien-he/',
  '/vi/san-pham/novixa/': '/vi/san-pham/',
  '/vi/san-pham/novixa/gioi-thieu/': '/vi/san-pham/',
  '/vi/san-pham/novixa/pos-nha-thuoc/': '/vi/san-pham/',
  '/vi/san-pham/novixa/quan-ly-chuoi/': '/vi/san-pham/',
  '/vi/san-pham/novixa/app-khach-hang/': '/vi/san-pham/',
  '/vi/san-pham/novixa/ai-assistant/': '/vi/san-pham/',
  '/vi/san-pham/novixa/api/': '/vi/san-pham/',
  '/vi/san-pham/novixa/demo/': '/vi/san-pham/',
  '/vi/san-pham/ai-agent/': '/vi/dich-vu/ai-tu-dong-hoa/',
  '/vi/san-pham/ai-automation/': '/vi/dich-vu/ai-tu-dong-hoa/',
  '/vi/san-pham/tuong-lai/': '/vi/san-pham/',
  '/vi/giai-phap/healthcare/': '/vi/giai-phap/',
  '/vi/giai-phap/retail/': '/vi/giai-phap/',
  '/vi/giai-phap/enterprise-platform/': '/vi/giai-phap/',
  '/vi/giai-phap/ai-transformation/': '/vi/dich-vu/ai-tu-dong-hoa/',
  '/vi/nen-tang/': '/vi/san-pham/',
  '/vi/cong-nghe/': '/vi/gioi-thieu/',
  '/vi/cong-nghe/ai/': '/vi/dich-vu/ai-tu-dong-hoa/',
  '/vi/cong-nghe/cloud/': '/vi/dich-vu/cloud-may-chu/',
  '/vi/cong-nghe/docker/': '/vi/dich-vu/cloud-may-chu/',
  '/vi/cong-nghe/flutter/': '/vi/dich-vu/phan-mem-ung-dung/',
  '/vi/cong-nghe/kien-truc-he-thong/': '/vi/dich-vu/phan-mem-ung-dung/',
  '/vi/cong-nghe/nodejs/': '/vi/dich-vu/phan-mem-ung-dung/',
  '/vi/cong-nghe/postgresql/': '/vi/dich-vu/so-hoa-du-lieu/',
  '/vi/ky-thuat/': '/vi/blog/',
  '/vi/du-an/': '/vi/san-pham/',
  '/vi/du-an/novixa/': '/vi/san-pham/',
  '/vi/du-an/website/': '/vi/dich-vu/website-thuong-mai-dien-tu/',
  '/vi/du-an/mobile-app/': '/vi/dich-vu/phan-mem-ung-dung/',
  '/vi/du-an/ai-automation/': '/vi/dich-vu/ai-tu-dong-hoa/',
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

    // Bộ đếm lượt xem chính xác (D1 kittech-dem). Trước chuyển hướng www: 301 làm mất gói POST từ www.
    if (url.pathname === DEM_PATH) {
      return handleDemPost(request, env);
    }

    const slashPath = url.pathname.endsWith('/') ? url.pathname : `${url.pathname}/`;

    // Before the www and trailing-slash 301s: a redirect would turn the POST into a GET.
    if (slashPath === LEAD_PATH) {
      return handleLeadPost(request, env, ctx);
    }

    if (slashPath === ORDER_API_PATH && orderOpen(env)) {
      return handleOrderPost(request, env, ctx);
    }

    // One address per page for Google: https + apex host, in a single 301.
    // Runs for built pages too, because assets.run_worker_first is set in wrangler.jsonc.
    if (url.hostname === 'www.kittech.vn' || (url.hostname === 'kittech.vn' && url.protocol === 'http:')) {
      url.hostname = 'kittech.vn';
      url.protocol = 'https:';
      if (url.pathname === '/') url.pathname = '/vi/';
      return Response.redirect(url.toString(), 301);
    }

    if (url.pathname === '/' || url.pathname === '') {
      return Response.redirect(`${url.origin}/vi/`, 301);
    }

    const oldTarget = OLD_PAGE_REDIRECTS[slashPath];
    if (oldTarget) {
      return Response.redirect(`${url.origin}${oldTarget}`, 301);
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

    // Lượt dùng công cụ Soát văn bản (D1 kit-soat-van-ban-dem, chỉ đọc), cùng mật khẩu với /api/stats/.
    if (url.pathname === '/api/stats/soat-van-ban/') {
      return handleSoatVanBanStats(request, env);
    }

    // Lượt xem chính xác của kittech.vn (D1 kittech-dem), cùng mật khẩu với /api/stats/.
    if (url.pathname === '/api/stats/luot-xem/') {
      return handleLuotXemStats(request, env);
    }

    if (url.pathname === '/api/stats/' || url.pathname === '/api/stats') {
      return handleStatsApi(request, env);
    }

    // Closed shop: order pages are not built, so they fall through to the 404 page below.
    if (url.pathname.startsWith(ORDER_PAGE_PATH)) {
      const orderPage = await handleOrderPage(request, env);
      if (orderPage) return orderPage;
    }

    const response = await env.ASSETS.fetch(request);
    // Same requests as before run_worker_first: only those with no built file.
    // Counting every page here would use one KV write per view (free plan: 1000 a day).
    if (response.status === 404) ctx.waitUntil(bumpPageView(env, request).catch(() => {}));
    return response;
  },

  async scheduled(event, env, ctx) {
    ctx.waitUntil(triggerGithubWorkflow(env));
    ctx.waitUntil(leadsMaintenance(env).catch((err) => console.error('[leads] maintenance', err)));
  },
};
