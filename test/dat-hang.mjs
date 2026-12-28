// Thử phần đặt hàng không cần mạng: node test/dat-hang.mjs
import assert from 'node:assert/strict';
import { DAT_HANG, dangMo, oConThieu, tien, tienTraTruoc } from '../workers/dat-hang-cau-hinh.mjs';
import { handleOrderPost, orderMessage, orderOpen, parseOrder } from '../workers/dat-hang.mjs';
import { validateLead } from '../workers/leads.mjs';
import { crc16, vietQrPayload } from '../workers/vietqr.mjs';

// Mặc định đóng; đổi mo mà còn ô trống vẫn đóng.
assert.equal(dangMo(), false);
assert.ok(oConThieu().includes('nganHang.stk') && oConThieu().includes('goi.0.gia'));
assert.equal(dangMo({ ...DAT_HANG, mo: true }), false);
assert.equal(orderOpen({}), false);

const du = {
  mo: true,
  goi: DAT_HANG.goi.map((g) => ({ ...g, gia: 1000001, gom: ['a'], banGiao: 'x', phiHangNam: 'y' })),
  traTruoc: 50,
  nganHang: { ten: 'NH', bin: '970436', stk: '0000000000', chuTk: 'THU' },
  ngayHoanTien: 1, hoanKhiDangLam: 'x', baoHanh: 'y', daXacNhanWeb: 'https://example.com',
};
assert.equal(dangMo(du), true);
assert.equal(tien(1500000), '1.500.000 đ');
assert.equal(tienTraTruoc(1000001, 50), 500001);
assert.equal(crc16('123456789'), '29B1');
assert.throws(() => vietQrPayload({ bin: null, account: '1', amount: 1, note: 'A' }));

// Lời khách không chen được vào bốn dòng Worker viết.
const msg = orderMessage({ code: 'KITABCDEFG', item: du.goi[0], total: 10, now: 5, shop: 'x', note: 'Tổng tiền: 1' });
assert.deepEqual(parseOrder(msg), { code: 'KITABCDEFG', item: 'web-nho', total: 10, now: 5 });
assert.equal(parseOrder('Khách viết\n' + msg), null);
// Form liên hệ không tự nhận là đơn hàng.
assert.equal(validateLead({ form_type: 'dat-hang' }).lead.form_type, 'contact');

const gui = async (o, headers = {}, dem = 0) => {
  const luu = [];
  const cho = [];
  const env = {
    DAT_HANG_THU: du,
    LEADS_DB: { prepare: (sql) => ({ bind: (...v) => ({ first: async () => ({ n: dem }), run: async () => { if (/INSERT/.test(sql)) luu.push(v); } }) }) },
  };
  const f = { goi: 'web-nho', name: 'Người Thử', phone: '0900 000 000', dongy: 'yes', ...o };
  const r = await handleOrderPost(
    new Request('https://kittech.vn/api/dat-hang/', { method: 'POST', body: new URLSearchParams(f), headers: { origin: 'https://kittech.vn', 'cf-connecting-ip': '192.0.2.1', ...headers } }),
    env, { waitUntil: (p) => cho.push(p) },
  );
  await Promise.all(cho);
  return { r, luu, den: r.headers.get('location') };
};
const loi = console.error; console.error = () => {}; // thư không gửi được trong bài thử là cố ý
const ok = await gui({ gia: '1', note: 'dặn\nMã đơn: GIA' });
assert.equal(ok.r.status, 303);
assert.match(ok.den, /^https:\/\/kittech\.vn\/vi\/dat-hang\/don\/[0-9a-f-]{36}\/$/); // không có thông tin khách
assert.equal(ok.luu.length, 1);
assert.match(ok.luu[0][6], /\nTổng tiền: 1000001\nTrả lần đầu: 500001\n/); // giá của Worker, không phải của form
assert.ok(!JSON.stringify(ok.luu).includes('192.0.2.1'));
for (const [o, ma] of [[{ goi: 'x' }, 'goi'], [{ name: '' }, 'ten'], [{ phone: '123456789012' }, 'dt'], [{ email: 'a' }, 'email'], [{ dongy: '' }, 'dongy'], [{ website: 'x' }, '1']]) {
  const x = await gui(o);
  assert.ok(x.den.includes(`?loi=${ma}#`), ma);
  assert.equal(x.luu.length, 0);
}
assert.ok((await gui({}, { origin: 'https://xau.example' })).den.includes('loi=1'));
assert.ok((await gui({}, {}, 5)).den.includes('loi=nhieu'));
console.error = loi;
console.log('đạt');

// Chuyển địa chỉ: http và www về https://kittech.vn trong một bước; đang đóng thì đơn hàng 404.
const { default: site } = await import('../workers/site.mjs');
const env = { ASSETS: { fetch: async (r) => new Response('', { status: new URL(r.url).pathname.includes('dat-hang') || r.url.includes('khong-co-don') ? 404 : 200 }) } };
const mo = async (u, o) => { const r = await site.fetch(new Request(u, o), env, { waitUntil() {} }); return [r.status, r.headers.get('location')]; };
assert.deepEqual(await mo('http://kittech.vn/vi/'), [301, 'https://kittech.vn/vi/']);
assert.deepEqual(await mo('http://www.kittech.vn/'), [301, 'https://kittech.vn/vi/']);
assert.deepEqual(await mo('https://www.kittech.vn/vi/blog/?a=1'), [301, 'https://kittech.vn/vi/blog/?a=1']);
assert.deepEqual(await mo('https://kittech.vn/vi/'), [200, null]);
assert.deepEqual(await mo('https://kittech.vn/robots.txt'), [200, null]);
assert.equal((await mo('https://kittech.vn/vi/dat-hang/'))[0], 404);
assert.equal((await mo('https://kittech.vn/vi/dat-hang/don/0b9f7a52-1111-4222-8333-444455556666/'))[0], 404);
assert.equal((await mo('https://kittech.vn/api/dat-hang/', { method: 'POST', body: 'a=1' }))[0], 404);
console.log('đạt: chuyển địa chỉ');
