/**
 * Nhận đơn từ /vi/dat-hang/ và hiện trang chuyển khoản.
 *
 * POST /api/dat-hang/ → kiểm → ghi D1 (LEADS_DB, form_type 'dat-hang') → 303 sang /vi/dat-hang/don/<mã ngẫu nhiên>/.
 * Địa chỉ trang đơn chỉ có mã ngẫu nhiên. Trang đơn không hiện tên, số điện thoại, email của khách,
 * vì ai có đường dẫn cũng mở được. Giá do Worker tự tính, không lấy từ form.
 * Đơn dùng chung bảng với form liên hệ nên cũng tự xóa sau 24 tháng và thư hỏng được gửi lại theo lịch.
 */
import { clean, clientHash, sameSite, sendLeadEmail, tooMany, insertLead } from './leads.mjs';
import { CHO_DIEN, DAT_HANG, DAT_HANG_DONG_Y, dangMo, tien, tienTraTruoc } from './dat-hang-cau-hinh.mjs';
import { qrSvg, vietQrPayload } from './vietqr.mjs';

export const ORDER_API_PATH = '/api/dat-hang/';
export const ORDER_PAGE_PATH = '/vi/dat-hang/';
const TEMPLATE_PATH = '/vi/dat-hang/don/';
const ID_RE = /^\/vi\/dat-hang\/don\/([0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12})\/$/;
const MAX_BODY_BYTES = 20_000;

const configOf = (env) => env.DAT_HANG_THU || DAT_HANG;
/** DAT_HANG_XEM_THU=1 chỉ dùng khi chạy thử trên máy. */
export const orderOpen = (env) => dangMo(configOf(env)) || env.DAT_HANG_XEM_THU === '1';

function orderCode() {
  const letters = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  return `KIT${[...crypto.getRandomValues(new Uint8Array(7))].map((b) => letters[b % 31]).join('')}`;
}

const oneLine = (value, max) => clean(value, max).replace(/\s+/g, ' ');

/** Bốn dòng đầu do Worker viết, trang đơn chỉ đọc bốn dòng này. Lời khách nằm sau dòng trống. */
export function orderMessage({ code, item, total, now, shop, note }) {
  return [
    `Mã đơn: ${code}`,
    `Gói: ${item.ma}`,
    `Tổng tiền: ${total ?? '-'}`,
    `Trả lần đầu: ${now ?? '-'}`,
    '',
    `Tên gói: ${item.ten}`,
    `Tên cửa hàng: ${shop || '(không ghi)'}`,
    `Khách dặn: ${note || '(không)'}`,
    '',
    `Chưa chắc khách đã chuyển tiền. Mở ứng dụng ngân hàng, tìm nội dung ${code} rồi hãy bắt đầu làm.`,
  ].join('\n');
}

export function parseOrder(message) {
  const m = /^Mã đơn: (KIT[A-Z0-9]{7})\nGói: ([a-z0-9-]+)\nTổng tiền: (\d+|-)\nTrả lần đầu: (\d+|-)\n/.exec(message || '');
  if (!m) return null;
  const num = (v) => (v === '-' ? null : Number(v));
  return { code: m[1], item: m[2], total: num(m[3]), now: num(m[4]) };
}

export async function handleOrderPost(request, env, ctx) {
  const url = new URL(request.url);
  if (request.method !== 'POST') return new Response('Method Not Allowed', { status: 405, headers: { Allow: 'POST' } });
  const back = (query) => Response.redirect(`${url.origin}${ORDER_PAGE_PATH}?${query}#dat-hang`, 303);

  let f;
  try {
    if (Number(request.headers.get('content-length') || 0) > MAX_BODY_BYTES) throw new Error('too_large');
    f = Object.fromEntries([...(await request.formData()).entries()].map(([k, v]) => [k, typeof v === 'string' ? v : '']));
  } catch {
    return back('loi=1');
  }
  if (clean(f.website, 200)) return back('loi=1'); // ô bẫy máy tự điền
  if (!sameSite(request, url)) return back('loi=1');

  const config = configOf(env);
  const item = config.goi.find((g) => g.ma === f.goi);
  if (!item) return back('loi=goi');
  const name = oneLine(f.name, 120);
  const phone = oneLine(f.phone, 20);
  const email = oneLine(f.email, 160);
  if (name.length < 2) return back('loi=ten');
  if (!/^(0|\+84)\d{9}$/.test(phone.replace(/[\s.()-]/g, ''))) return back('loi=dt');
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return back('loi=email');
  if (f.dongy !== 'yes') return back('loi=dongy');
  if (!env.LEADS_DB) return back('loi=1');

  try {
    const ipHash = await clientHash(request);
    if (await tooMany(env, ipHash)) return back('loi=nhieu');
    const total = item.gia;
    const now = tienTraTruoc(item.gia, config.traTruoc);
    const createdAt = new Date().toISOString();
    const lead = {
      id: crypto.randomUUID(),
      created_at: createdAt,
      form_type: 'dat-hang',
      name,
      phone,
      email,
      message: orderMessage({ code: orderCode(), item, total, now, shop: oneLine(f.shop, 160), note: oneLine(f.note, 1000) }),
      page: ORDER_PAGE_PATH,
      consent_version: DAT_HANG_DONG_Y,
      consent_at: createdAt,
    };
    await insertLead(env, lead, ipHash, request);
    ctx.waitUntil(sendLeadEmail(env, lead));
    return Response.redirect(`${url.origin}${TEMPLATE_PATH}${lead.id}/`, 303);
  } catch (err) {
    console.error('[dat-hang] save failed', err instanceof Error ? err.message : String(err));
    return back('loi=1');
  }
}

/** Trả về null khi địa chỉ không phải trang đơn. */
export async function handleOrderPage(request, env) {
  const url = new URL(request.url);
  if (!url.pathname.startsWith(TEMPLATE_PATH)) return null;
  const notFound = () => env.ASSETS.fetch(new Request(`${url.origin}/vi/khong-co-don/`));
  const id = ID_RE.exec(url.pathname)?.[1];
  if (!id || !orderOpen(env) || !env.LEADS_DB) return notFound();
  const row = await env.LEADS_DB.prepare(`SELECT message FROM lead WHERE id = ?1 AND form_type = 'dat-hang'`).bind(id).first();
  const order = parseOrder(row?.message);
  if (!order) return notFound();

  const config = configOf(env);
  const bank = config.nganHang;
  let qr = `<p class="dh-cho">Mã QR: ${CHO_DIEN}</p>`;
  try {
    qr = qrSvg(vietQrPayload({ bin: bank.bin, account: bank.stk, amount: order.now, note: order.code }));
  } catch {
    // Chưa điền đủ tài khoản: chỉ xảy ra ở bản xem thử.
  }
  const text = {
    ma: order.code,
    goi: config.goi.find((g) => g.ma === order.item)?.ten ?? order.item,
    tong: tien(order.total),
    tra: tien(order.now),
    'ngan-hang': bank.ten ?? CHO_DIEN,
    stk: bank.stk ?? CHO_DIEN,
    'chu-tk': bank.chuTk ?? CHO_DIEN,
  };
  const page = await env.ASSETS.fetch(new Request(`${url.origin}${TEMPLATE_PATH}`));
  if (!page.ok) return notFound();
  const filled = new HTMLRewriter()
    .on('[data-dh]', {
      element(el) {
        const key = el.getAttribute('data-dh');
        if (key === 'qr') el.setInnerContent(qr, { html: true });
        else if (key in text) el.setInnerContent(text[key]);
      },
    })
    .transform(page);
  const headers = new Headers(filled.headers);
  headers.delete('etag');
  headers.set('cache-control', 'no-store');
  headers.set('x-robots-tag', 'noindex');
  headers.set('referrer-policy', 'no-referrer');
  return new Response(filled.body, { status: 200, headers });
}
