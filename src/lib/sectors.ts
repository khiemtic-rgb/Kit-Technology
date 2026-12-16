/**
 * Nhu cầu thường gặp theo ngành (trang /vi/giai-phap/).
 * Chỉ mô tả nhu cầu chung của ngành, không phải dự án đã làm.
 */
import type { IconName } from './icons';

export type Sector = { name: string; icon: IconName; needs: string; services: string[] };

export const sectors: Sector[] = [
  { name: 'Cơ quan nhà nước và đơn vị sự nghiệp', icon: 'government', needs: 'Cổng thông tin, số hóa hồ sơ, hội nghị trực tuyến, hạ tầng mạng.', services: ['website-thuong-mai-dien-tu', 'so-hoa-du-lieu', 'dien-nhe-he-thong-thong-minh'] },
  { name: 'Doanh nghiệp sản xuất và khu công nghiệp', icon: 'manufacturing', needs: 'Camera, chấm công, mạng nhà xưởng, phần mềm kho và sản xuất.', services: ['dien-nhe-he-thong-thong-minh', 'ha-tang-thiet-bi', 'phan-mem-ung-dung'] },
  { name: 'Thương mại và phân phối', icon: 'retail', needs: 'Phần mềm bán hàng, website bán hàng, báo cáo doanh thu theo chi nhánh.', services: ['phan-mem-ung-dung', 'website-thuong-mai-dien-tu', 'so-hoa-du-lieu'] },
  { name: 'Trường học và giáo dục', icon: 'education', needs: 'Phòng máy, Wi-Fi, website trường, đào tạo kỹ năng số cho giáo viên.', services: ['ha-tang-thiet-bi', 'website-thuong-mai-dien-tu', 'dao-tao-chuyen-giao'] },
  { name: 'Y tế và chăm sóc sức khỏe', icon: 'healthcare', needs: 'Phần mềm quản lý nhà thuốc, phòng khám, sao lưu dữ liệu, bảo trì máy tính.', services: ['phan-mem-ung-dung', 'cloud-may-chu', 'bao-tri-ho-tro-ky-thuat'] },
  { name: 'Nông nghiệp, hợp tác xã và OCOP', icon: 'agriculture', needs: 'Website giới thiệu sản phẩm, bán hàng trực tuyến, nội dung và video.', services: ['website-thuong-mai-dien-tu', 'truyen-thong-noi-dung-so', 'tu-van-chuyen-doi-so'] },
  { name: 'Tài chính, kế toán và dịch vụ chuyên môn', icon: 'billing', needs: 'Sao lưu dữ liệu, email doanh nghiệp, xử lý chứng từ bằng AI, bảo trì máy trạm.', services: ['cloud-may-chu', 'ai-tu-dong-hoa', 'bao-tri-ho-tro-ky-thuat'] },
  { name: 'Du lịch, khách sạn và dịch vụ', icon: 'globe', needs: 'Website đặt phòng, Wi-Fi cho khách, camera, nội dung quảng bá.', services: ['website-thuong-mai-dien-tu', 'ha-tang-thiet-bi', 'truyen-thong-noi-dung-so'] },
  { name: 'Doanh nghiệp vừa và nhỏ', icon: 'enterprise', needs: 'Một đầu mối lo toàn bộ CNTT: máy tính, mạng, email, website, phần mềm.', services: ['bao-tri-ho-tro-ky-thuat', 'cloud-may-chu', 'tu-van-chuyen-doi-so'] },
];
