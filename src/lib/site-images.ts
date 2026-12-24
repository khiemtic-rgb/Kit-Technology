/**
 * Every photo on the new pages is declared here. See HUONG-DAN-THAY-ANH.md.
 *
 * - file: the image file in public/images/site/ (WebP).
 * - alt: what the picture shows, read aloud by screen readers.
 * - kind: 'ai'   = AI-generated illustration → a small "Ảnh minh họa" label is shown.
 *         'that' = a real photo or a real screenshot → no label.
 * - ratio: width / height used for the frame, so the page does not jump while loading.
 * If the file is missing, the page shows a grey placeholder with the file name.
 *
 * Do not use AI images for KIT's team, office, projects or customers.
 */
export type SiteImageKind = 'ai' | 'that';

export type SiteImage = {
  file: string;
  alt: string;
  kind: SiteImageKind;
  ratio: '16:9' | '3:2' | '4:3';
  /** Scene description used to create the AI image (English, see HUONG-DAN-THAY-ANH.md). */
  prompt?: string;
};

export const IMAGE_DIR = '/images/site/';

export const PROMPT_STYLE =
  'Photorealistic editorial photo, natural daylight, contemporary Vietnam, clean modern setting, subtle blue accents, realistic equipment and cables, shallow depth of field, no visible faces, no text, no logos, no watermark, no holograms, no glowing interfaces, no robots.';

/*
 * Ảnh cần tạo (17/12/2026, sau khi tạm ẩn phần cứng). Đang dùng ảnh tạm như ghi bên cạnh:
 * - Cụm 'Vận hành hệ thống' (/vi/dich-vu/#ha-tang, trang chủ): đang dùng 'dv-04'. Cần ảnh màn hình theo dõi máy chủ, email, sao lưu.
 *   Ảnh cũ 'cum-ha-tang' (cắm dây mạng) không còn dùng.
 * - 'bao-tri-ho-tro-ky-thuat': đang dùng 'cum-phan-mem'. Cần ảnh danh sách yêu cầu hỗ trợ phần mềm trên màn hình.
 *   Ảnh cũ 'dv-11' (thùng máy tính mở nắp) không còn dùng.
 * - 'tu-van-lap-du-an-cntt': đang tạm dùng 'dv-01' (bàn họp, sơ đồ quy trình).
 * - 'tu-van-giam-sat-du-an-cntt', 'tu-van-kiem-thu-phan-mem': chưa có ảnh, trang để không ảnh.
 *   Ảnh minh họa đồ vật (hồ sơ, bảng kịch bản kiểm thử). Không dùng ảnh AI giả đội ngũ hay dự án của KIT.
 */
export const siteImages = {
  hero: {
    file: 'hero.webp',
    alt: 'Hai người xem bản vẽ và máy tính xách tay trên bàn họp',
    kind: 'ai',
    ratio: '16:9',
    prompt: 'Two people reviewing drawings and a laptop at a meeting table, bright room, empty space on the left',
  },
  'cum-phan-mem': {
    file: 'cum-phan-mem.webp',
    alt: 'Máy tính xách tay hiển thị biểu đồ trên bàn làm việc',
    kind: 'ai',
    ratio: '3:2',
    prompt: 'Laptop with a blurred chart dashboard on a desk, mug and notebook',
  },
  'cum-website': {
    file: 'cum-website.webp',
    alt: 'Màn hình đang thiết kế giao diện, bên cạnh máy ảnh và bảng màu',
    kind: 'ai',
    ratio: '3:2',
    prompt: 'Desk with a monitor showing a blurred page layout, camera and colour swatches',
  },
  'cum-ha-tang': {
    file: 'cum-ha-tang.webp',
    alt: 'Tay cắm dây mạng vào thiết bị chuyển mạch trong tủ rack',
    kind: 'ai',
    ratio: '3:2',
    prompt: "Technician's hands patching network cables in a tidy rack",
  },
  'cum-dao-tao': {
    file: 'cum-dao-tao.webp',
    alt: 'Lớp học máy tính đông học viên, có màn chiếu',
    kind: 'ai',
    ratio: '3:2',
    prompt: 'Small computer training class seen from the back of the room',
  },
  'dv-01': { file: 'dv-01.webp', alt: 'Bàn họp có sơ đồ và giấy ghi chú', kind: 'ai', ratio: '16:9', prompt: 'Notebook, process sketches and a laptop on a meeting table' },
  'dv-02': { file: 'dv-02.webp', alt: 'Hai màn hình: một màn hiển thị mã nguồn, một màn hiển thị thiết kế ứng dụng', kind: 'ai', ratio: '16:9', prompt: 'Developer desk with two monitors: code and an app layout, blurred' },
  'dv-03': { file: 'dv-03.webp', alt: 'Máy tính, bộ chuyển mạch và thùng carton của thiết bị mới', kind: 'ai', ratio: '16:9', prompt: 'New desktop computers, a network switch and carton boxes being set up' },
  'dv-04': { file: 'dv-04.webp', alt: 'Dãy tủ máy chủ trong trung tâm dữ liệu', kind: 'ai', ratio: '16:9', prompt: 'Clean server room aisle, neutral lighting' },
  'dv-06': { file: 'dv-06.webp', alt: 'Chồng hóa đơn đặt cạnh máy tính xách tay', kind: 'ai', ratio: '16:9', prompt: 'Paper invoices beside a laptop, documents blurred' },
  'dv-07': { file: 'dv-07.webp', alt: 'Máy quét tài liệu cạnh kệ hồ sơ', kind: 'ai', ratio: '16:9', prompt: 'Document scanner with stacks of archive folders' },
  'dv-08': { file: 'dv-08.webp', alt: 'Máy tính xách tay và điện thoại hiển thị cửa hàng trực tuyến', kind: 'ai', ratio: '16:9', prompt: 'Laptop and phone with a blurred online shop layout' },
  'dv-09': { file: 'dv-09.webp', alt: 'Góc quay video với máy quay, đèn và micro', kind: 'ai', ratio: '16:9', prompt: 'Small video shooting corner with camera, light and tripod' },
  'dv-10': { file: 'dv-10.webp', alt: 'Tay lắp camera lên trần nhà', kind: 'ai', ratio: '16:9', prompt: 'Hands mounting a dome security camera on a ceiling' },
  'dv-11': { file: 'dv-11.webp', alt: 'Thùng máy tính đã mở nắp để bảo trì', kind: 'ai', ratio: '16:9', prompt: 'Open desktop computer case on a workbench with tools' },
  'dv-12': { file: 'dv-12.webp', alt: 'Người hướng dẫn đứng cạnh học viên lớn tuổi, chỉ lên màn hình máy tính', kind: 'ai', ratio: '16:9', prompt: 'Trainer standing beside an older trainee, pointing at a laptop screen' },
  'novixa-man-hinh': {
    file: 'novixa-man-hinh.webp',
    alt: 'Màn hình phần mềm Novixa với dữ liệu mẫu',
    kind: 'that',
    ratio: '16:9',
  },
  'den-viet': {
    file: 'den-viet.webp',
    alt: 'Khu đền, chùa, đình 3D trong Đền Việt',
    kind: 'that',
    ratio: '16:9',
  },
  // Ảnh chụp trang đầu các website mẫu trên demo.kittech.vn (1280x860).
  'demo-xay-dung': { file: 'demo-xay-dung.webp', alt: 'Trang đầu website mẫu xây dựng, nội thất trên demo.kittech.vn', kind: 'that', ratio: '3:2' },
  'demo-dac-san': { file: 'demo-dac-san.webp', alt: 'Trang đầu website mẫu cửa hàng đặc sản trên demo.kittech.vn', kind: 'that', ratio: '3:2' },
  'demo-nha-hang': { file: 'demo-nha-hang.webp', alt: 'Trang đầu website mẫu nhà hàng, quán ăn trên demo.kittech.vn', kind: 'that', ratio: '3:2' },
  'demo-spa': { file: 'demo-spa.webp', alt: 'Trang đầu website mẫu spa, làm đẹp trên demo.kittech.vn', kind: 'that', ratio: '3:2' },
  'demo-khach-san': { file: 'demo-khach-san.webp', alt: 'Trang đầu website mẫu khách sạn, du lịch trên demo.kittech.vn', kind: 'that', ratio: '3:2' },
  'demo-cong-nghiep': { file: 'demo-cong-nghiep.webp', alt: 'Trang đầu website mẫu nhà máy, xưởng trên demo.kittech.vn', kind: 'that', ratio: '3:2' },
} satisfies Record<string, SiteImage>;

export type SiteImageKey = keyof typeof siteImages;
