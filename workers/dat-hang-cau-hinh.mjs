/**
 * Bán gói dịch vụ ngay trên kittech.vn: giá, tài khoản, chính sách. Trang và Worker cùng đọc tệp này.
 *
 * Ô nào ghi null là CHỜ CHỦ ĐIỀN. Trang đặt hàng chỉ có cho khách khi mo = true VÀ không còn ô null.
 * Chưa đủ thì các trang /vi/dat-hang/ không được dựng và /api/dat-hang/ trả 404.
 * Trước khi đổi mo thành true: thủ tục thông báo website bán hàng phải được xác nhận xong
 * (Luật Thương mại điện tử 122/2025/QH15).
 *
 * Kho mã này công khai: chỉ ghi điều được phép hiện trên trang. Không ghi thông tin khách ở đây.
 */
export const DAT_HANG = {
  mo: false,
  goi: [
    {
      ma: 'web-nho',
      ten: 'Web nhỏ cho cửa hàng',
      moTa: 'Trang giới thiệu cửa hàng, hàng hoặc dịch vụ đang bán, bản đồ, nút gọi và form để khách nhắn.',
      gia: null, // đồng, giá cuối cho một gói
      gom: null, // danh sách chữ: gói gồm những gì, mấy trang, tên miền và chỗ đặt web tính riêng hay đã gồm
      banGiao: null, // ví dụ: 'trong … ngày làm việc từ khi đủ ảnh và chữ'
      phiHangNam: null, // chữ: năm sau phải trả những khoản nào
    },
    {
      ma: 'hoa-don',
      ten: 'Hỗ trợ hóa đơn điện tử',
      moTa: 'Giúp hộ kinh doanh đăng ký, cài đặt và xuất thử hóa đơn điện tử. Chủ hộ tự ký và giữ mật khẩu.',
      gia: null,
      gom: null, // ghi rõ phí phần mềm hóa đơn, chữ ký số tính riêng hay đã gồm
      banGiao: null,
      phiHangNam: null,
    },
  ],
  /** Phần trăm trả trước khi bắt đầu làm. 100 là trả đủ một lần. */
  traTruoc: null,
  nganHang: { ten: null, bin: null, stk: null, chuTk: null },
  /** Số ngày kể từ lúc hai bên thống nhất. */
  ngayHoanTien: null,
  /** Chữ: đã bắt đầu làm mà khách dừng thì hoàn thế nào. */
  hoanKhiDangLam: null,
  /** Chữ: sửa lỗi miễn phí trong bao lâu. */
  baoHanh: null,
  /** Địa chỉ trang xác nhận đã thông báo website bán hàng. */
  daXacNhanWeb: null,
};

/** Phiên bản câu đồng ý riêng của form đặt hàng. Khác consent của form liên hệ. */
export const DAT_HANG_DONG_Y = 'dat-hang-nhap-2026-12-28';
export const CHO_DIEN = '[CHỜ CHỦ ĐIỀN]';

/** Tên các ô còn trống. */
export function oConThieu(config = DAT_HANG) {
  const out = [];
  const walk = (obj, prefix) => {
    for (const [k, v] of Object.entries(obj)) {
      if (v === null || v === '') out.push(prefix + k);
      else if (typeof v === 'object') walk(v, `${prefix}${k}.`);
    }
  };
  walk(config, '');
  return out;
}

export const dangMo = (config = DAT_HANG) => config.mo === true && oConThieu(config).length === 0;

export const tien = (n) =>
  n === null || n === undefined ? CHO_DIEN : `${String(n).replace(/\B(?=(\d{3})+$)/g, '.')} đ`;

export const tienTraTruoc = (gia, phanTram) =>
  gia === null || phanTram === null ? null : Math.round((gia * phanTram) / 100);
