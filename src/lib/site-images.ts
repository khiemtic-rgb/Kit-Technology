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
  ratio: '16:9' | '4:3';
  /** Scene description used to create the AI image (English, see HUONG-DAN-THAY-ANH.md). */
  prompt?: string;
};

export const IMAGE_DIR = '/images/site/';

export const PROMPT_STYLE =
  'Photorealistic editorial photo, natural daylight, contemporary Vietnam, clean modern setting, subtle blue accents, realistic equipment and cables, shallow depth of field, no visible faces, no text, no logos, no watermark, no holograms, no glowing interfaces, no robots.';

export const siteImages = {
  hero: {
    file: 'hero.webp',
    alt: 'Hai người xem bản vẽ và máy tính xách tay trên bàn làm việc',
    kind: 'ai',
    ratio: '16:9',
    prompt: 'Two people reviewing a laptop and a floor plan on an office desk, seen from behind, bright meeting room, empty space on the left',
  },
  'cum-phan-mem': {
    file: 'cum-phan-mem.webp',
    alt: 'Máy tính xách tay hiển thị biểu đồ trên bàn làm việc',
    kind: 'ai',
    ratio: '16:9',
    prompt: 'Hands on a laptop with a blurred data table on screen',
  },
  'cum-website': {
    file: 'cum-website.webp',
    alt: 'Màn hình đang thiết kế giao diện, bên cạnh máy ảnh và bảng màu',
    kind: 'ai',
    ratio: '16:9',
    prompt: 'Desk with a monitor showing a blurred page layout, camera and colour swatches',
  },
  'cum-ha-tang': {
    file: 'cum-ha-tang.webp',
    alt: 'Hai tay cắm dây mạng vào thiết bị chuyển mạch',
    kind: 'ai',
    ratio: '16:9',
    prompt: "Technician's hands patching network cables in a tidy rack",
  },
  'cum-dao-tao': {
    file: 'cum-dao-tao.webp',
    alt: 'Lớp học máy tính',
    kind: 'ai',
    ratio: '16:9',
    prompt: 'Small computer training class seen from the back of the room',
  },
  'dv-01': { file: 'dv-01.webp', alt: 'Sổ tay, bản phác thảo quy trình và máy tính xách tay trên bàn họp', kind: 'ai', ratio: '16:9', prompt: 'Notebook, process sketches and a laptop on a meeting table' },
  'dv-02': { file: 'dv-02.webp', alt: 'Bàn lập trình với hai màn hình, mã nguồn đã làm mờ', kind: 'ai', ratio: '16:9', prompt: 'Developer desk with two monitors, code blurred' },
  'dv-03': { file: 'dv-03.webp', alt: 'Máy tính để bàn mới và bộ chia mạng đang được lắp đặt', kind: 'ai', ratio: '16:9', prompt: 'New desktop computers and a network switch being set up' },
  'dv-04': { file: 'dv-04.webp', alt: 'Lối đi giữa các tủ máy chủ trong phòng máy gọn gàng', kind: 'ai', ratio: '16:9', prompt: 'Clean server room aisle, neutral lighting' },
  'dv-06': { file: 'dv-06.webp', alt: 'Hóa đơn giấy đặt cạnh máy tính xách tay, chữ đã làm mờ', kind: 'ai', ratio: '16:9', prompt: 'Paper invoices beside a laptop, documents blurred' },
  'dv-07': { file: 'dv-07.webp', alt: 'Máy quét tài liệu bên cạnh chồng hồ sơ lưu trữ', kind: 'ai', ratio: '16:9', prompt: 'Document scanner with stacks of archive folders' },
  'dv-08': { file: 'dv-08.webp', alt: 'Máy tính xách tay và điện thoại hiển thị bố cục cửa hàng trực tuyến đã làm mờ', kind: 'ai', ratio: '16:9', prompt: 'Laptop and phone with a blurred online shop layout' },
  'dv-09': { file: 'dv-09.webp', alt: 'Góc quay video nhỏ với máy quay, đèn và chân máy', kind: 'ai', ratio: '16:9', prompt: 'Small video shooting corner with camera, light and tripod' },
  'dv-10': { file: 'dv-10.webp', alt: 'Tay lắp camera bán cầu lên trần nhà', kind: 'ai', ratio: '16:9', prompt: 'Hands mounting a dome security camera on a ceiling' },
  'dv-11': { file: 'dv-11.webp', alt: 'Tay sửa một máy tính để bàn đang mở nắp, bên cạnh là dụng cụ', kind: 'ai', ratio: '16:9', prompt: 'Hands repairing an open desktop computer with tools' },
  'dv-12': { file: 'dv-12.webp', alt: 'Tay người hướng dẫn chỉ vào máy tính xách tay bên cạnh học viên', kind: 'ai', ratio: '16:9', prompt: "Trainer's hands pointing at a laptop beside a trainee" },
  'novixa-man-hinh': {
    file: 'novixa-man-hinh.webp',
    alt: 'Màn hình phần mềm Novixa với dữ liệu mẫu',
    kind: 'that',
    ratio: '16:9',
  },
} satisfies Record<string, SiteImage>;

export type SiteImageKey = keyof typeof siteImages;
