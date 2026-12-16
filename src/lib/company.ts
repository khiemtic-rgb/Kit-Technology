/**
 * Thông tin công ty cho trang Giới thiệu.
 * Chỉ ghi điều Ban Giám đốc đã xác nhận. Ô nào còn trống thì trang tự ẩn phần đó.
 */
export const company = {
  /** Năm thành lập, ví dụ 2015. null = chưa xác nhận → không hiện. */
  foundedYear: null as number | null,
  /** Các mốc đã xác nhận, cũ trước mới sau. Rỗng → không hiện khối "Các mốc". */
  milestones: [] as { year: string; text: string }[],
};
