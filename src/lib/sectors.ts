/**
 * Nhu cầu thường gặp theo ngành (trang /vi/giai-phap/).
 * Chỉ mô tả nhu cầu chung của ngành, không phải dự án đã làm.
 */
import type { IconName } from './icons';

/** demo: link xem thử (mở tab mới), đặt cuối danh sách link của ngành. */
export type Sector = { name: string; icon: IconName; needs: string; services: string[]; demo?: { label: string; href: string } };

const KET_NOI_DEMO = { label: 'Xem thử kết nối phần mềm', href: 'https://demo.kittech.vn/ket-noi/' };

export const sectors: Sector[] = [
  { name: 'Cơ quan nhà nước và đơn vị sự nghiệp', icon: 'government', needs: 'Cổng thông tin, số hóa hồ sơ, lập dự án CNTT, giám sát và kiểm thử khi triển khai.', services: ['website-thuong-mai-dien-tu', 'so-hoa-du-lieu', 'tu-van-lap-du-an-cntt'] },
  { name: 'Doanh nghiệp sản xuất và khu công nghiệp', icon: 'manufacturing', needs: 'Phần mềm kho và sản xuất, báo cáo số liệu, tự động hóa nhập chứng từ.', services: ['phan-mem-ung-dung', 'so-hoa-du-lieu', 'ai-tu-dong-hoa'], demo: KET_NOI_DEMO },
  { name: 'Thương mại và phân phối', icon: 'retail', needs: 'Phần mềm bán hàng, website bán hàng, báo cáo doanh thu theo chi nhánh.', services: ['phan-mem-ung-dung', 'website-thuong-mai-dien-tu', 'so-hoa-du-lieu'], demo: KET_NOI_DEMO },
  { name: 'Trường học và giáo dục', icon: 'education', needs: 'Website trường, phần mềm quản lý, đào tạo kỹ năng số cho giáo viên.', services: ['website-thuong-mai-dien-tu', 'phan-mem-ung-dung', 'dao-tao-chuyen-giao'] },
  { name: 'Y tế và chăm sóc sức khỏe', icon: 'healthcare', needs: 'Phần mềm quản lý nhà thuốc, phòng khám, lập dự án CNTT cho bệnh viện, sao lưu dữ liệu, bảo trì phần mềm.', services: ['phan-mem-ung-dung', 'tu-van-lap-du-an-cntt', 'cloud-may-chu', 'bao-tri-ho-tro-ky-thuat'] },
  { name: 'Nông nghiệp, hợp tác xã và OCOP', icon: 'agriculture', needs: 'Website giới thiệu sản phẩm, bán hàng trực tuyến, nội dung và video.', services: ['website-thuong-mai-dien-tu', 'truyen-thong-noi-dung-so', 'tu-van-chuyen-doi-so'] },
  { name: 'Tài chính, kế toán và dịch vụ chuyên môn', icon: 'billing', needs: 'Sao lưu dữ liệu, email doanh nghiệp, xử lý chứng từ bằng AI, hỗ trợ người dùng phần mềm.', services: ['cloud-may-chu', 'ai-tu-dong-hoa', 'bao-tri-ho-tro-ky-thuat'] },
  { name: 'Du lịch, khách sạn và dịch vụ', icon: 'globe', needs: 'Website đặt phòng, phần mềm quản lý đặt phòng, nội dung và video quảng bá.', services: ['website-thuong-mai-dien-tu', 'phan-mem-ung-dung', 'truyen-thong-noi-dung-so'] },
  { name: 'Doanh nghiệp vừa và nhỏ', icon: 'enterprise', needs: 'Một đầu mối lo phần mềm, email, website, máy chủ thuê ngoài và hỗ trợ người dùng.', services: ['bao-tri-ho-tro-ky-thuat', 'cloud-may-chu', 'tu-van-chuyen-doi-so'] },
];
