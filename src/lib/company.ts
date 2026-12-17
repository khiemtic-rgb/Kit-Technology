/**
 * Thông tin công ty: nguồn duy nhất cho chân trang, trang Giới thiệu, trang chủ, form và dữ liệu cấu trúc.
 * Chỉ ghi điều Ban Giám đốc đã xác nhận. Ô nào trống (chuỗi rỗng, danh sách rỗng) thì trang tự ẩn phần đó,
 * không hiện chữ "Đang cập nhật".
 *
 * Không tự tra mạng để điền ngành nghề, gói thầu, mã nhà thầu hay chứng chỉ: chờ Ban Giám đốc gửi.
 * Không dùng dauthau.asia làm nguồn và không đặt link tới trang đó.
 * Không ghi vốn điều lệ, số nhân sự, tỷ lệ trúng thầu, số lần trượt thầu.
 */

export type BusinessLine = { code: string; name: string };
export type CompanyContract = {
  /** Tên dự án hoặc gói thầu. */
  name: string;
  /** Chủ đầu tư hoặc bên mời thầu. */
  client: string;
  year: string;
  /** Phần việc KIT thực hiện. */
  scope: string;
  /** Nguồn để đối chiếu nội bộ (không hiện trên trang). Không dùng dauthau.asia. */
  sourceUrl: string;
};
export type CompanyCertificate = { name: string; issuer: string; year: string };

export const company = {
  /** Năm thành lập (Ban Giám đốc xác nhận 17/12/2026). */
  foundedYear: 2015 as number | null,
  legalName: 'Công ty TNHH Truyền thông và Công nghệ KIT',
  /** Mã số thuế, cũng là mã số doanh nghiệp. */
  taxCode: '4601239671',
  /** Ngày đăng ký lần đầu, dạng dd/mm/yyyy. Trống → không hiện. */
  registeredDate: '',
  /** Mã nhà thầu trên Hệ thống mạng đấu thầu quốc gia. Trống → không hiện. */
  bidderCode: '',
  /** Ngành nghề đăng ký liên quan (trang chỉ hiện tối đa 6). Không gọi là "Năng lực". */
  businessLines: [] as BusinessLine[],
  /** Dự án, gói thầu đã thực hiện, có nguồn đối chiếu. */
  contracts: [] as CompanyContract[],
  certificates: [] as CompanyCertificate[],
  /** Các mốc đã xác nhận, cũ trước mới sau. Rỗng → không hiện khối "Các mốc". */
  milestones: [] as { year: string; text: string }[],
};

/** Neo của mục "Hồ sơ pháp lý và năng lực" trên trang Giới thiệu. */
export const COMPANY_PROFILE_HREF = '/vi/gioi-thieu/#ho-so-nang-luc';

/** "2015–2026" theo năm lúc build; chỉ một năm nếu trùng. */
export function copyrightYears(now = new Date()): string {
  const year = now.getFullYear();
  const from = company.foundedYear;
  return from && from < year ? `${from}–${year}` : String(year);
}
