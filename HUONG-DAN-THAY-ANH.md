# Hướng dẫn thay ảnh trên kittech.vn

Bạn không cần biết lập trình. Mỗi ảnh có một tên tệp cố định, và trang web tự đọc ảnh theo tên đó.

## 1. Ảnh nằm ở đâu

- Thư mục ảnh: `public/images/site/`
- Danh sách ảnh: `src/lib/site-images.ts`. Mỗi ảnh có tên tệp, câu mô tả và loại ảnh.

Khi chưa có ảnh, trang hiện một ô sọc xám. Ô đó ghi tên tệp cần đặt, ví dụ `dv-04.webp`.

## 2. Thay hoặc thêm một ảnh

1. Chuẩn bị ảnh ngang. Tỉ lệ khung của từng ảnh ghi ở dòng `ratio:` trong `src/lib/site-images.ts`:
   4 ảnh cụm (`cum-...`) là 3:2, các ảnh khác là 16:9.
   - ảnh `hero`: nên rộng 1920 điểm ảnh;
   - các ảnh còn lại: nên rộng 1200 điểm ảnh.
   Ảnh gốc (PNG từ Gemini) cứ giữ lại ở chỗ cũ. Chỉ chép bản WebP vào dự án.
   Không xóa dấu sao Gemini ở góc ảnh.
2. Đổi sang định dạng WebP. Cách nhanh nhất là chạy lệnh trong thư mục dự án:
   `node scripts/site-image-webp.mjs "<đường dẫn ảnh gốc>" <tên ảnh>`, ví dụ
   `node scripts/site-image-webp.mjs "C:\Users\...\Downloads\anh.png" dv-04`.
   Lệnh tự cắt đúng tỉ lệ, giữ góc dưới bên phải (chỗ có dấu sao Gemini), tự nén cho đủ nhẹ
   và ghi thẳng vào `public/images/site/`. Ảnh gốc không bị sửa.
   Sau đó mở trang xem lại cách cắt; nếu phần quan trọng bị cắt thì báo người làm web chỉnh khung.
   Cũng có thể làm tay bằng trang squoosh.app: kéo ảnh vào rồi chọn WebP.
   - Ảnh `hero` dưới 250 KB.
   - Các ảnh khác dưới 150 KB.
3. Đặt tên tệp giống hệt tên trong ô xám, ví dụ `cum-ha-tang.webp`. Viết chữ thường, không dấu.
4. Chép tệp vào `public/images/site/`. Nếu đã có tệp cùng tên thì ghi đè.
5. Mở `src/lib/site-images.ts` và tìm đúng tên ảnh. Sửa dòng `alt:` để tả đúng những gì có trong ảnh mới.

## 3. Ảnh thật hay ảnh minh họa

Trong `src/lib/site-images.ts`, mỗi ảnh có dòng `kind:`.

- `kind: 'ai'`: ảnh do máy tạo. Trang tự ghi chữ nhỏ «Ảnh minh họa» ở góc dưới bên trái, để không che dấu sao Gemini ở góc phải.
- `kind: 'that'`: ảnh chụp thật hoặc ảnh chụp màn hình thật. Chữ «Ảnh minh họa» tự mất.

Khi thay ảnh máy tạo bằng ảnh chụp thật, bạn đổi `'ai'` thành `'that'`.

## 4. Không được làm

- Không dùng ảnh máy tạo để làm ảnh đội ngũ, văn phòng, dự án hay khách hàng của KIT.
- Không ghi chú thích kiểu «Đội ngũ KIT» dưới ảnh minh họa.
- Ảnh màn hình Novixa (`novixa-man-hinh.webp`) phải là ảnh chụp thật với dữ liệu mẫu. Ảnh không được lộ tên khách, bệnh nhân hay nhà thuốc thật.
- Ảnh chụp người thật phải có sự đồng ý của người trong ảnh.

## 5. Nếu tự tạo ảnh bằng công cụ AI

Mỗi ảnh trong `site-images.ts` có dòng `prompt:` tả cảnh bằng tiếng Anh. Bạn chép câu đó, thêm dấu cách, rồi dán thêm câu `PROMPT_STYLE` ở đầu tệp. Sau đó xem lại ảnh trước khi dùng:

- ảnh không có chữ, logo hay mặt người rõ;
- thiết bị trong ảnh trông như đồ thật;
- ảnh khớp với dòng `alt:`.

## 6. Xem thử trước khi đăng

Nhờ người kỹ thuật chạy `npm run build` rồi mở trang xem thử. Sau đó xem lại ảnh ở cả máy tính và điện thoại.
