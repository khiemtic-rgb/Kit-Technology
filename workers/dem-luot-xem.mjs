/**
 * Bộ đếm lượt xem chính xác của kittech.vn (thay số lấy mẫu của Cloudflare Web Analytics trên trang thống kê).
 *
 * POST /api/dem/ — trang gửi {"p": "<đường dẫn>", "m": 0|1} sau khi trang hiện trên màn hình
 *   (script trong src/components/DemLuotXem.astro). m = 1 khi trình duyệt chưa được đếm hôm nay (giờ VN).
 *   - Chỉ nhận từ chính trang (Origin trùng), đường dẫn phải là trang có thật (dist/_stats/page-titles.json).
 *   - Bỏ máy đọc tự động: User-Agent trống hoặc có dấu hiệu bot. User-Agent chỉ dùng để so, không lưu.
 *   - Không ghi IP, User-Agent, cookie hay mã người dùng. D1 chỉ có số cộng dồn theo ngày và đường dẫn.
 *   - Trần TRAN_NGAY lượt/ngày và giới hạn tần suất theo bản chạy, để giữ hạn mức D1 miễn phí của cả tài khoản.
 *   - Lỗi gì cũng chỉ trả mã lỗi; trang không chờ kết quả nên người xem không thấy gì.
 *
 * GET /api/stats/luot-xem/ — số liệu cho /vi/thong-ke/, cùng mật khẩu STATS_VIEW_KEY với /api/stats/.
 */

export const DEM_PATH = '/api/dem/';
export const TRAN_NGAY = 20000;
const KICH_THUOC_TOI_DA = 300;
const SO_NGAY = 30;
const CUA_SO_MS = 10_000;
const TOI_DA_TRONG_CUA_SO = 60;
const STATS_PAGE = /^\/(vi|en)\/(thong-ke|stats)\//;

export const BOT_UA =
  /bot|crawl|spider|slurp|scrap|fetch|headless|lighthouse|pagespeed|preview|inspect|monitor|facebookexternalhit|embedly|curl|wget|python|httpclient|okhttp|axios|go-http|java\/|libwww|phantom|puppeteer|playwright|selenium|cypress/i;

const HEADER = {
  'cache-control': 'no-store',
  'x-content-type-options': 'nosniff',
  'x-robots-tag': 'noindex, nofollow',
  'referrer-policy': 'no-referrer',
};
const tra = (status, them = {}) => new Response(null, { status, headers: { ...HEADER, ...them } });

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...HEADER, 'content-type': 'application/json; charset=utf-8' },
  });
}

/** YYYY-MM-DD theo giờ Việt Nam (UTC+7). */
export function ngayVN(ms) {
  return new Date(ms + 7 * 3600_000).toISOString().slice(0, 10);
}

/** Giới hạn tần suất trong một bản chạy của Worker: chỉ đếm số gói, không giữ gì về người gửi. */
export function taoBoGioiHan(toiDa = TOI_DA_TRONG_CUA_SO, cuaSoMs = CUA_SO_MS) {
  let batDau = 0;
  let so = 0;
  return (nowMs) => {
    if (nowMs - batDau >= cuaSoMs) {
      batDau = nowMs;
      so = 0;
    }
    so += 1;
    return so <= toiDa;
  };
}
const gioiHanChung = taoBoGioiHan();

/** Gói hợp lệ: đúng hai khóa p, m. Trả {p, m} hoặc null. Đường dẫn còn phải có trong danh sách trang. */
export function kiemGoi(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const keys = Object.keys(raw).sort().join(',');
  if (keys !== 'm,p') return null;
  const { p, m } = raw;
  if (m !== 0 && m !== 1) return null;
  if (typeof p !== 'string' || p.length > 200 || !/^\/[a-z0-9\-/]*\/$/.test(p) || p.includes('//')) return null;
  if (STATS_PAGE.test(p)) return null;
  return { p, m };
}

let trangCache = null;
let trangCacheMs = 0;
/** Danh sách trang có thật (đường dẫn → tiêu đề) do bản dựng ghi ra. Giữ 10 phút trong bản chạy. */
export async function docDanhSachTrang(env, requestUrl, nowMs = Date.now()) {
  if (trangCache && nowMs - trangCacheMs < 600_000) return trangCache;
  if (!env.ASSETS) return {};
  try {
    const res = await env.ASSETS.fetch(new URL('/_stats/page-titles.json', requestUrl));
    if (!res.ok) return trangCache || {};
    const data = await res.json();
    if (data && typeof data === 'object') {
      trangCache = data;
      trangCacheMs = nowMs;
    }
  } catch {
    // giữ bản cũ nếu có
  }
  return trangCache || {};
}

async function docThan(request) {
  if (!request.body) return '';
  const reader = request.body.getReader();
  const phan = [];
  let tong = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    tong += value.byteLength;
    if (tong > KICH_THUOC_TOI_DA) {
      await reader.cancel();
      return null;
    }
    phan.push(value);
  }
  const buf = new Uint8Array(tong);
  let o = 0;
  for (const x of phan) {
    buf.set(x, o);
    o += x.byteLength;
  }
  try {
    return new TextDecoder('utf-8', { fatal: true }).decode(buf);
  } catch {
    return null;
  }
}

/** Cộng một lượt vào trang, chỉ khi tổng của ngày chưa chạm trần. */
export const SQL_TRANG = `INSERT INTO luot_xem (ngay, duong_dan, luot, may)
SELECT ?1, ?2, 1, ?3
WHERE COALESCE((SELECT luot FROM luot_xem WHERE ngay = ?1 AND duong_dan = '_tong'), 0) < ?4
ON CONFLICT (ngay, duong_dan) DO UPDATE SET luot = luot + 1, may = may + excluded.may`;
/** Tổng lượt của ngày (để giữ trần). */
export const SQL_TONG = `INSERT INTO luot_xem (ngay, duong_dan, luot, may) VALUES (?1, '_tong', 1, 0)
ON CONFLICT (ngay, duong_dan) DO UPDATE SET luot = luot + 1 WHERE luot < ?2`;

export async function handleDemPost(request, env, now = Date.now(), gioiHan = gioiHanChung) {
  if (request.method !== 'POST') return tra(405, { allow: 'POST' });
  const url = new URL(request.url);
  if (request.headers.get('origin') !== url.origin) return tra(403);
  const site = request.headers.get('sec-fetch-site');
  if (site && site !== 'same-origin') return tra(403);
  const ua = request.headers.get('user-agent') || '';
  // Máy đọc tự động: nhận rồi bỏ, không báo gì khác.
  if (!ua || BOT_UA.test(ua)) return tra(204);
  const dai = Number(request.headers.get('content-length') ?? '0');
  if (!Number.isFinite(dai) || dai > KICH_THUOC_TOI_DA) return tra(413);
  if (!gioiHan(now)) return tra(429);
  const than = await docThan(request);
  if (than === null) return tra(413);
  let raw;
  try {
    raw = JSON.parse(than);
  } catch {
    return tra(400);
  }
  const goi = kiemGoi(raw);
  if (!goi) return tra(400);
  const trang = await docDanhSachTrang(env, request.url, now);
  if (!Object.prototype.hasOwnProperty.call(trang, goi.p)) return tra(204);
  if (!env.DEM_DB) return tra(503);
  const ngay = ngayVN(now);
  try {
    await env.DEM_DB.batch([
      env.DEM_DB.prepare(SQL_TRANG).bind(ngay, goi.p, goi.m, TRAN_NGAY),
      env.DEM_DB.prepare(SQL_TONG).bind(ngay, TRAN_NGAY),
    ]);
  } catch {
    return tra(503);
  }
  return tra(204);
}

/** Gom các dòng (ngay, duong_dan, luot, may) thành số liệu cho trang thống kê. Tách riêng để thử không cần D1. */
export function gomLuotXem(dong, titles = {}, now = Date.now(), batDauDem = null) {
  const homNay = ngayVN(now);
  const ngay = [];
  for (let i = SO_NGAY - 1; i >= 0; i -= 1) ngay.push(ngayVN(now - i * 86400_000));
  const tu7 = ngay[ngay.length - 7];
  const tu30 = ngay[0];
  const theoNgay = new Map(ngay.map((d) => [d, { date: d, luot: 0, may: 0 }]));
  const theoTrang = new Map();
  const chamTran = [];

  for (const d of dong) {
    const ngayD = String(d.ngay || '');
    const duong = String(d.duong_dan || '');
    const luot = Number(d.luot) || 0;
    const may = Number(d.may) || 0;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(ngayD)) continue;
    if (duong === '_tong') {
      if (luot >= TRAN_NGAY && ngayD >= tu30) chamTran.push(ngayD);
      continue;
    }
    const o = theoNgay.get(ngayD);
    if (!o) continue;
    o.luot += luot;
    o.may += may;
    const t = theoTrang.get(duong) || { path: duong, title: titles[duong] || '', today: 0, last7Days: 0, last30Days: 0 };
    if (ngayD === homNay) t.today += luot;
    if (ngayD >= tu7) t.last7Days += luot;
    if (ngayD >= tu30) t.last30Days += luot;
    theoTrang.set(duong, t);
  }

  const days = [...theoNgay.values()];
  const cong = (tu) => days.filter((d) => d.date >= tu).reduce((a, d) => ({ luot: a.luot + d.luot, mayNgay: a.mayNgay + d.may }), { luot: 0, mayNgay: 0 });
  const homNayO = theoNgay.get(homNay) || { luot: 0, may: 0 };
  return {
    ok: true,
    generatedAt: new Date(now).toISOString(),
    since: batDauDem,
    today: { date: homNay, luot: homNayO.luot, may: homNayO.may },
    last7Days: { from: tu7, ...cong(tu7) },
    last30Days: { from: tu30, ...cong(tu30) },
    days: days.reverse(),
    pages: [...theoTrang.values()].sort((a, b) => b.last30Days - a.last30Days || b.last7Days - a.last7Days || a.path.localeCompare(b.path)),
    cappedDays: chamTran.sort().reverse(),
  };
}

function readBearer(request) {
  const header = request.headers.get('authorization') || '';
  const match = header.match(/^Bearer\s+(.+)$/i);
  return match?.[1]?.trim() || '';
}

export async function handleLuotXemStats(request, env) {
  const expected = (env.STATS_VIEW_KEY || '').trim();
  if (!expected) return json({ ok: false, error: 'missing_view_key' }, 503);
  if (readBearer(request) !== expected) return json({ ok: false, error: 'unauthorized' }, 401);
  if (request.method !== 'GET') return json({ ok: false, error: 'method_not_allowed' }, 405);
  if (!env.DEM_DB) return json({ ok: false, error: 'missing_db' }, 503);
  const now = Date.now();
  try {
    const [rows, first] = await env.DEM_DB.batch([
      env.DEM_DB.prepare('SELECT ngay, duong_dan, luot, may FROM luot_xem WHERE ngay >= ?1').bind(ngayVN(now - 40 * 86400_000)),
      env.DEM_DB.prepare('SELECT MIN(ngay) AS bat_dau FROM luot_xem'),
    ]);
    const titles = await docDanhSachTrang(env, request.url, now);
    return json(gomLuotXem(rows?.results || [], titles, now, first?.results?.[0]?.bat_dau || null));
  } catch {
    return json({ ok: false, error: 'db_error' }, 502);
  }
}
