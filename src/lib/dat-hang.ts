/**
 * Trang đặt hàng: chỉ dựng khi đã mở bán (workers/dat-hang-cau-hinh.mjs), hoặc khi chạy thử trên máy
 * với biến DAT_HANG_XEM_THU=1. Bản xem thử còn chữ [CHỜ CHỦ ĐIỀN] nên scripts/check-privacy-ready.mjs chặn đưa lên.
 */
import { CHO_DIEN, dangMo } from '../../workers/dat-hang-cau-hinh.mjs';

export const datHangMo: boolean = dangMo();
export const datHangHien: boolean = datHangMo || process.env.DAT_HANG_XEM_THU === '1';
export const DAT_HANG_PATH = '/vi/dat-hang/';
export const DAT_HANG_CHINH_SACH_PATH = '/vi/dat-hang/chinh-sach/';

export const chu = (v: unknown): string => (v === null || v === undefined || v === '' ? CHO_DIEN : String(v));
