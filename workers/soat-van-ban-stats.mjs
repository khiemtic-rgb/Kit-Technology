/**
 * /api/stats/soat-van-ban/ — lượt dùng công cụ Soát văn bản (soatvanban.kittech.vn) cho trang /vi/thong-ke/.
 *
 * - Cùng mật khẩu với /api/stats/ (secret STATS_VIEW_KEY, gửi bằng Authorization: Bearer).
 * - Chỉ đọc (SELECT) từ D1 riêng của công cụ đó, binding SOAT_DB = kit-soat-van-ban-dem.
 *   Bảng `dem` do Worker kit-soat-van-ban ghi: số cộng dồn theo ngày giờ Việt Nam, không có IP hay thông tin trình duyệt.
 * - Đếm chính xác, không lấy mẫu. Dòng su_kien = '_tong' là bộ đếm trần chống lạm dụng, không phải lượt dùng.
 */

const SU_KIEN = ['mo-trang', 'soat-xong', 'sua', 'tai-file', 'bao-sai'];
const SO_NGAY = 30;
/** Trần dòng sự kiện mỗi ngày bên Worker kit-soat-van-ban (may-chu/dem.ts, TRAN_GHI_NGAY). */
const TRAN_GHI_NGAY = 10000;

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
      'x-robots-tag': 'noindex, nofollow',
    },
  });
}

/** YYYY-MM-DD theo giờ Việt Nam (UTC+7), giống cách Worker kit-soat-van-ban ghi cột ngay. */
function ngayVN(ms) {
  return new Date(ms + 7 * 3600_000).toISOString().slice(0, 10);
}

function readBearer(request) {
  const header = request.headers.get('authorization') || '';
  const match = header.match(/^Bearer\s+(.+)$/i);
  return match?.[1]?.trim() || '';
}

function rong() {
  return { may: 0, 'mo-trang': 0, 'soat-xong': 0, sua: 0, 'tai-file': 0, 'bao-sai': 0 };
}

/** Gom các dòng (ngay, su_kien, loai, ma_quy_tac, so) thành số liệu cho trang. Tách riêng để thử được không cần D1. */
export function gomSoLieu(dong, now = Date.now()) {
  const homNay = ngayVN(now);
  const ngay = [];
  for (let i = SO_NGAY - 1; i >= 0; i -= 1) ngay.push(ngayVN(now - i * 86400_000));
  const tu7 = ngay[ngay.length - 7];
  const tu30 = ngay[0];
  const thang = homNay.slice(0, 7);

  const theoNgay = new Map(ngay.map((d) => [d, { date: d, ...rong() }]));
  const homNayO = { ...rong() };
  const bayNgay = { ...rong(), may: null };
  const thangNay = { ...rong() };
  const theoLoai = new Map();
  const theoQuyTac = new Map();
  const chamTran = [];

  for (const d of dong) {
    const ngayD = String(d.ngay || '');
    const su = String(d.su_kien || '');
    const so = Number(d.so) || 0;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(ngayD)) continue;
    if (su === '_tong') {
      if (so >= TRAN_GHI_NGAY && ngayD >= tu30) chamTran.push(ngayD);
      continue;
    }
    const o = theoNgay.get(ngayD);
    if (su === 'may-ngay') {
      if (o) o.may += so;
      if (ngayD === homNay) homNayO.may += so;
      continue;
    }
    if (su === 'may-thang') {
      if (ngayD.slice(0, 7) === thang) thangNay.may += so;
      continue;
    }
    if (!SU_KIEN.includes(su)) continue;
    if (o) o[su] += so;
    if (ngayD === homNay) homNayO[su] += so;
    if (ngayD >= tu7) bayNgay[su] += so;
    if (ngayD.slice(0, 7) === thang) thangNay[su] += so;
    if (ngayD >= tu30 && su === 'soat-xong') {
      const k = String(d.loai || '');
      theoLoai.set(k, (theoLoai.get(k) || 0) + so);
    }
    if (ngayD >= tu30 && su === 'bao-sai') {
      const k = String(d.ma_quy_tac || '');
      theoQuyTac.set(k, (theoQuyTac.get(k) || 0) + so);
    }
  }

  const xep = (m) => [...m].map(([key, count]) => ({ key, count })).sort((a, b) => b.count - a.count || a.key.localeCompare(b.key));
  return {
    ok: true,
    generatedAt: new Date(now).toISOString(),
    today: { date: homNay, ...homNayO },
    last7Days: { from: tu7, ...bayNgay },
    thisMonth: { month: thang, ...thangNay },
    days: [...theoNgay.values()].reverse(),
    byType: xep(theoLoai),
    byRule: xep(theoQuyTac),
    cappedDays: chamTran.sort(),
  };
}

export async function handleSoatVanBanStats(request, env) {
  const expected = (env.STATS_VIEW_KEY || '').trim();
  if (!expected) return json({ ok: false, error: 'missing_view_key' }, 503);
  if (readBearer(request) !== expected) return json({ ok: false, error: 'unauthorized', message: 'Wrong password' }, 401);
  if (request.method !== 'GET') return json({ ok: false, error: 'method_not_allowed' }, 405);
  if (!env.SOAT_DB) return json({ ok: false, error: 'soat_db_not_bound' }, 503);

  const now = Date.now();
  // Đủ cho 30 ngày và cả tháng hiện tại (tháng có thể bắt đầu trước 30 ngày).
  const tu = ngayVN(now - 40 * 86400_000);
  try {
    const kq = await env.SOAT_DB.prepare(
      'SELECT ngay, su_kien, loai, ma_quy_tac, SUM(so) AS so FROM dem WHERE ngay >= ?1 GROUP BY ngay, su_kien, loai, ma_quy_tac',
    )
      .bind(tu)
      .all();
    return json(gomSoLieu(kq.results || [], now));
  } catch (err) {
    console.error('[soat-van-ban stats]', err instanceof Error ? err.message : String(err));
    return json({ ok: false, error: 'soat_db_failed' }, 502);
  }
}
