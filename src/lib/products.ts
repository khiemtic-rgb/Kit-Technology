/**
 * Sản phẩm do KIT phát triển: nguồn chung cho trang chủ, /vi/san-pham/ và footer.
 * Danh sách lấy từ các gói đang có trong KitPlatform (mã nguồn và tài liệu nội bộ).
 *
 * status:
 * - 'dang-dung'        : đã có người dùng thật → hiện, nút dẫn tới trang sản phẩm.
 * - 'theo-yeu-cau'     : đã có phần mềm chạy được; chưa có khách tự đăng ký. KIT hoàn thiện khi có đơn vị cần.
 *                        → hiện với nhãn "Triển khai theo yêu cầu", nút "Yêu cầu demo" dẫn về form. Demo chỉ dùng dữ liệu mẫu.
 * - 'noi-bo'           : chỉ KIT dùng, không giới thiệu → không hiện.
 * - 'dang-phat-trien'  : chưa xong → không hiện.
 *
 * Không ghi số khách, không ghi "nhiều đơn vị đang dùng", không ghi tính năng chưa có trong mã.
 */
import { REQUEST_PATH } from './services';

export type ProductStatus = 'dang-dung' | 'theo-yeu-cau' | 'noi-bo' | 'dang-phat-trien';

/** 'van-hoa' không có trong productGroups: Đền Việt hiện thành khối lớn riêng (spotlight), không nằm trong nhóm. */
export type ProductGroup = 'y-te' | 'doi-song' | 'doanh-nghiep' | 'van-hoa';

export type Product = {
  key: string;
  name: string;
  /** Công dụng, rất ngắn: "Novixa – Nhà thuốc". */
  use: string;
  /** Một câu mô tả. */
  summary: string;
  /** Vài ý chính, chỉ ghi điều đã có trong mã. */
  points?: string[];
  /** Trang ngoài của sản phẩm (nếu có). Sản phẩm 'theo-yeu-cau' không có thì dẫn về form. */
  href?: string;
  /** Trang giới thiệu trên kittech.vn nếu có. */
  page?: string;
  status: ProductStatus;
  group: ProductGroup;
  /** Khối lớn riêng như Novixa, đặt ngay sau nhóm `after` (trang chủ: khối nhỏ hơn). image là key trong site-images.ts. */
  spotlight?: { after: ProductGroup; image: string };
};

export const productGroups: { key: ProductGroup; title: string }[] = [
  { key: 'y-te', title: 'Nhà thuốc và phòng khám' },
  { key: 'doi-song', title: 'Gia đình và địa phương' },
  { key: 'doanh-nghiep', title: 'Công cụ cho doanh nghiệp' },
];

export const products: Product[] = [
  {
    key: 'novixa',
    name: 'Novixa',
    use: 'Nhà thuốc',
    summary: 'Phần mềm quản lý nhà thuốc, đang được nhà thuốc dùng hằng ngày.',
    points: ['Bán hàng tại quầy, in hóa đơn', 'Kho theo lô và hạn dùng', 'Khách hàng, nhập hàng, báo cáo cho chủ nhà thuốc'],
    href: 'https://novixa.vn/vi',
    status: 'dang-dung',
    group: 'y-te',
  },
  {
    key: 'novixa-clinic',
    name: 'Novixa Clinic',
    use: 'Phòng khám',
    summary: 'Quản lý phòng khám nhỏ: lịch hẹn, hồ sơ khám rút gọn, kê đơn và in đơn.',
    status: 'theo-yeu-cau',
    group: 'y-te',
  },
  {
    key: 'novixa-connect',
    name: 'Novixa Connect',
    use: 'Kết nối phòng khám và nhà thuốc',
    summary: 'Liên kết phòng khám, bác sĩ và nhà thuốc: giới thiệu bệnh nhân, đặt lịch, chuyển đơn thuốc.',
    status: 'theo-yeu-cau',
    group: 'y-te',
  },
  {
    key: 'den-viet',
    name: 'Đền Việt',
    use: 'Văn hóa',
    summary: 'Đi lễ đền, chùa, đình trong không gian 3D, ngay trên trình duyệt. Miễn phí.',
    points: ['Có người dẫn qua từng bàn thờ', 'Chọn mâm lễ, thắp hương', 'Lịch âm và tính ngày giỗ'],
    href: 'https://denvietso.vn/',
    status: 'dang-dung',
    group: 'van-hoa',
    spotlight: { after: 'y-te', image: 'den-viet' },
  },
  {
    key: 'famixa',
    name: 'Famixa',
    use: 'Gia đình',
    summary: 'Ứng dụng giúp gia đình sắp xếp nếp sinh hoạt hằng ngày.',
    href: 'https://famixa.vn/vi',
    status: 'dang-dung',
    group: 'doi-song',
  },
  {
    key: 'thai-nguyen-life',
    name: 'Thái Nguyên Life',
    use: 'Địa phương',
    summary: 'Thông tin việc làm, sự kiện và phòng trọ tại Thái Nguyên.',
    href: 'https://thainguyenlife.vn',
    status: 'dang-dung',
    group: 'doi-song',
  },
  {
    key: 'kit-content',
    name: 'KIT Content',
    use: 'Nội dung đa kênh',
    summary: 'Viết bài cho nhiều thương hiệu từ một ý gốc, kiểm tra trước khi duyệt, lên lịch và đăng lên website, Fanpage.',
    status: 'theo-yeu-cau',
    group: 'doanh-nghiep',
  },
  {
    key: 'kit-video',
    name: 'KIT Video',
    use: 'Dựng video theo kịch bản',
    summary: 'Từ kịch bản ra phân cảnh, hình, lồng tiếng và video; bước nào tốn chi phí đều phải xác nhận trước.',
    status: 'theo-yeu-cau',
    group: 'doanh-nghiep',
  },
  {
    key: 'kit-sales',
    name: 'KIT Sales',
    use: 'Tìm và chăm sóc khách hàng',
    summary: 'Danh sách khách tiềm năng, các bước bán hàng, việc cần làm trong ngày và tin nhắn soạn sẵn để người bán gửi.',
    status: 'theo-yeu-cau',
    group: 'doanh-nghiep',
  },
];

/** Hiện trên website: đang dùng + triển khai theo yêu cầu. */
export const shownProducts = products.filter((p) => p.status === 'dang-dung' || p.status === 'theo-yeu-cau');
export const liveProducts = products.filter((p) => p.status === 'dang-dung');
/** Sản phẩm có khối lớn riêng (trừ sản phẩm đầu tiên, vốn đã là khối lớn). */
export const spotlightProducts = shownProducts.filter((p) => p.spotlight);

export const ON_REQUEST_LABEL = 'Triển khai theo yêu cầu';
export const ON_REQUEST_NOTE =
  'Có bản demo khi đơn vị yêu cầu. Sau buổi demo, KIT khảo sát nhu cầu, thống nhất phạm vi và báo giá trước khi triển khai.';

export function productLabel(p: Product): string {
  return `${p.name} – ${p.use}`;
}

/** Link chính của sản phẩm: trang ngoài, hoặc form "Yêu cầu demo". */
export function productHref(p: Product): { href: string; external: boolean; cta: string } {
  if (p.status === 'dang-dung' && p.href) return { href: p.href, external: true, cta: `Xem ${p.name}` };
  const q = new URLSearchParams({ loai: 'tu-van', 'san-pham': p.name });
  return { href: `${REQUEST_PATH}?${q.toString()}#contact-form`, external: false, cta: 'Yêu cầu demo' };
}
