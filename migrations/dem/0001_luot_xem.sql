-- Bộ đếm lượt xem chính xác của kittech.vn (D1 kittech-dem, binding DEM_DB). Ghi bởi workers/dem-luot-xem.mjs.
-- Chỉ có số cộng dồn theo ngày giờ Việt Nam và đường dẫn trang. Không có IP, trình duyệt hay mã người dùng.
-- luot = số lượt xem; may = số trình duyệt mở trang đó là trang đầu tiên trong ngày (cộng các trang = số máy trong ngày).
-- Dòng duong_dan = '_tong' giữ tổng lượt của ngày để chặn ở trần, không phải một trang.
CREATE TABLE IF NOT EXISTS luot_xem (
  ngay TEXT NOT NULL,
  duong_dan TEXT NOT NULL,
  luot INTEGER NOT NULL DEFAULT 0,
  may INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (ngay, duong_dan)
);
