/**
 * Mã QR chuyển khoản theo chuẩn VietQR (Napas), dựng ngay trong Worker:
 * số tiền và mã đơn không gửi cho dịch vụ vẽ QR nào bên ngoài.
 */
import qr from 'qrcode-generator';

const field = (id, value) => id + String(value.length).padStart(2, '0') + value;

/** CRC16-CCITT-FALSE. */
export function crc16(text) {
  let c = 0xffff;
  for (let i = 0; i < text.length; i++) {
    c ^= text.charCodeAt(i) << 8;
    for (let k = 0; k < 8; k++) c = c & 0x8000 ? ((c << 1) ^ 0x1021) & 0xffff : (c << 1) & 0xffff;
  }
  return c.toString(16).toUpperCase().padStart(4, '0');
}

export function vietQrPayload({ bin, account, amount, note }) {
  if (
    !/^\d{6}$/.test(bin ?? '') ||
    !/^[A-Za-z0-9]{4,19}$/.test(account ?? '') ||
    !(Number.isInteger(amount) && amount > 0) ||
    !/^[A-Z0-9 ]{1,25}$/.test(note ?? '')
  ) {
    throw new Error('thiếu hoặc sai thông tin chuyển khoản');
  }
  const receiver = field('00', bin) + field('01', account);
  const body =
    field('00', '01') +
    field('01', '12') +
    field('38', field('00', 'A000000727') + field('01', receiver) + field('02', 'QRIBFTTA')) +
    field('53', '704') +
    field('54', String(amount)) +
    field('58', 'VN') +
    field('62', field('08', note)) +
    '6304';
  return body + crc16(body);
}

export function qrSvg(payload, label = 'Mã QR chuyển khoản') {
  const code = qr(0, 'M');
  code.addData(payload);
  code.make();
  const n = code.getModuleCount();
  const pad = 4;
  let d = '';
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) if (code.isDark(y, x)) d += `M${x + pad} ${y + pad}h1v1h-1z`;
  }
  const size = n + 2 * pad;
  return `<svg viewBox="0 0 ${size} ${size}" role="img" aria-label="${label}" shape-rendering="crispEdges"><path fill="#fff" d="M0 0h${size}v${size}H0z"/><path fill="#000" d="${d}"/></svg>`;
}
