/**
 * Nhóm dịch vụ của KIT Technology (nguồn: Master Requirement V1, mục IV).
 * `n` chỉ dùng nội bộ, không hiện cho khách.
 *
 * Quy ước nội dung (KIT_WEBSITE_REDESIGN_PROPOSAL.md, mục 5):
 * - Không ghi số liệu, khách hàng, dự án hay chứng nhận chưa được xác nhận.
 * - Cách nói về năng lực: "KIT tư vấn và tổ chức triển khai, trực tiếp hoặc cùng đối tác chuyên môn".
 * - status 'hidden': không hiện ở menu, trang chủ, trang dịch vụ, footer, form (nhóm 05 chờ kết luận giấy phép).
 * - Ban giám đốc duyệt từng trang trước khi lên production.
 */
import type { IconName } from './icons';

export type ServiceItem = { id: string; title: string; body: string };
export type ServiceFaq = { q: string; a: string };

export type ServiceGroup = {
  n: string;
  slug: string;
  /** Tên ngắn cho menu, trang chủ, footer, form. Tiêu đề và H1 trang dùng `name`. */
  label: string;
  name: string;
  /** Một dòng cho thẻ và menu. */
  short: string;
  icon: IconName;
  /** hidden: not shown anywhere (nhóm 05 chờ kết luận giấy phép, mục 5.1). */
  status: 'live' | 'hidden';
  /** Key in site-images.ts. */
  image?: string;
  /** 3–4 bước riêng của dịch vụ. */
  steps?: { title: string; body: string }[];
  /** Mục "Bạn nhận được gì". */
  deliverables?: string[];
  /** Sản phẩm KIT dùng khi làm dịch vụ này (key trong products.ts). */
  tools?: string[];
  seoTitle: string;
  seoDescription: string;
  /** Từ khóa chính của trang (SEO). Mỗi từ khóa chỉ một trang, không để hai trang tranh nhau. */
  keyword?: string;
  /** H1 của trang, chứa từ khóa chính. Menu, breadcrumb vẫn dùng `name`. */
  h1?: string;
  /** Câu mở đầu ở hero: vấn đề khách gặp. */
  lead: string;
  situations: string[];
  items: ServiceItem[];
  /** Ghi chú riêng của nhóm (ví dụ quy chuẩn bắt buộc). */
  note?: string;
  related: string[];
  faq: ServiceFaq[];
};

export const SERVICES_PATH = '/vi/dich-vu/';
export const REQUEST_PATH = '/vi/yeu-cau/';
export const PROCESS_PATH = '/vi/quy-trinh-hop-tac/';

export const serviceGroups: ServiceGroup[] = [
  {
    n: '01',
    image: 'dv-01',
    slug: 'tu-van-chuyen-doi-so',
    label: 'Chuyển đổi số',
    name: 'Tư vấn và chuyển đổi số',
    short: 'Khảo sát hiện trạng, lập lộ trình và chọn giải pháp phù hợp',
    icon: 'target',
    status: 'live',
    seoTitle: 'Tư vấn chuyển đổi số Thái Nguyên cho doanh nghiệp, cơ quan',
    seoDescription:
      'Tư vấn chuyển đổi số tại Thái Nguyên: KIT khảo sát tận nơi, phân tích nghiệp vụ, lập lộ trình và hồ sơ dự án CNTT cho doanh nghiệp, cơ quan trên toàn tỉnh.',
    keyword: 'tư vấn chuyển đổi số Thái Nguyên',
    h1: 'Tư vấn chuyển đổi số tại Thái Nguyên',
    lead: 'Nhiều đơn vị đã mua phần mềm, thiết bị, nhưng dữ liệu vẫn rời rạc và công việc vẫn chạy bằng giấy, Excel, Zalo. Trước khi đầu tư thêm, cần biết rõ mình đang ở đâu và nên làm gì trước.',
    situations: [
      'Lãnh đạo muốn chuyển đổi số nhưng chưa biết bắt đầu từ việc gì.',
      'Mỗi phòng ban dùng một phần mềm riêng, số liệu không khớp nhau.',
      'Cần lập dự án CNTT để trình duyệt, nhưng chưa có người viết hồ sơ kỹ thuật.',
      'Nhận được nhiều báo giá giải pháp khác nhau, không biết so sánh thế nào.',
      'Đã đầu tư hệ thống nhưng người dùng không dùng, hoặc dùng không hết.',
    ],
    items: [
      {
        id: 'chien-luoc-cntt',
        title: 'Tư vấn chiến lược CNTT',
        body: 'Xác định CNTT cần phục vụ mục tiêu kinh doanh hay quản lý nào, việc gì làm trước, việc gì để sau, ngân sách dành cho từng giai đoạn.',
      },
      {
        id: 'chuyen-doi-so',
        title: 'Tư vấn chuyển đổi số',
        body: 'Lập lộ trình chuyển đổi số theo từng bước nhỏ, đo được kết quả. Ưu tiên những quy trình tốn nhiều thời gian hoặc hay sai sót nhất.',
      },
      {
        id: 'khao-sat-hien-trang',
        title: 'Khảo sát hiện trạng CNTT',
        body: 'Kiểm kê thiết bị, mạng, phần mềm, dữ liệu và cách mọi người đang làm việc. Kết quả là biên bản khảo sát kèm danh sách vấn đề cần xử lý.',
      },
      {
        id: 'phan-tich-nghiep-vu',
        title: 'Phân tích nghiệp vụ',
        body: 'Ngồi cùng người làm thật để vẽ lại quy trình, chỉ ra bước nào thừa, bước nào có thể tự động hóa, trước khi chọn hay viết phần mềm.',
      },
      {
        id: 'kien-truc-he-thong',
        title: 'Tư vấn kiến trúc hệ thống',
        body: 'Thiết kế cách các phần mềm, máy chủ và dữ liệu kết nối với nhau, để hệ thống mở rộng được và không phụ thuộc vào một nhà cung cấp.',
      },
      {
        id: 'bao-cao-kinh-te-ky-thuat',
        title: 'Lập báo cáo kinh tế kỹ thuật dự án CNTT',
        body: 'Phối hợp lập hồ sơ dự án CNTT theo yêu cầu của đơn vị: hiện trạng, sự cần thiết, giải pháp kỹ thuật, khái toán. Phần cần chứng chỉ hành nghề do đơn vị tư vấn có đủ điều kiện thực hiện.',
      },
      {
        id: 'lua-chon-giai-phap',
        title: 'Tư vấn lựa chọn giải pháp và công nghệ',
        body: 'Đặt các phương án cạnh nhau theo cùng tiêu chí: chi phí ban đầu, chi phí hằng năm, khả năng mở rộng, ai vận hành. Đơn vị tự quyết định trên cơ sở đó.',
      },
    ],
    steps: [
      { title: "Trao đổi mục tiêu", body: "Lãnh đạo nói rõ muốn giải quyết việc gì, ngân sách và thời gian dự kiến." },
      { title: "Khảo sát hiện trạng", body: "Xem thiết bị, phần mềm, dữ liệu và cách các phòng ban đang làm việc thật." },
      { title: "Đề xuất lộ trình", body: "Xếp việc theo thứ tự ưu tiên, chia giai đoạn, kèm khái toán và các phương án để so sánh." },
      { title: "Bàn giao và đồng hành", body: "Trình bày kết quả, hỗ trợ đơn vị chọn nhà cung cấp hoặc lập hồ sơ trình duyệt nếu cần." },
    ],
    deliverables: [
      "Biên bản khảo sát hiện trạng.",
      "Danh sách vấn đề xếp theo mức ưu tiên.",
      "Lộ trình theo giai đoạn kèm khái toán.",
      "Bảng so sánh các phương án theo cùng tiêu chí.",
    ],
    related: ['phan-mem-ung-dung', 'so-hoa-du-lieu', 'dao-tao-chuyen-giao'],
    faq: [
      {
        q: 'Đơn vị nhỏ có cần tư vấn chuyển đổi số không?',
        a: 'Có, nhưng ở mức vừa phải. Với đơn vị nhỏ, một buổi khảo sát và một danh sách việc ưu tiên thường đủ để tránh mua thừa phần mềm hoặc thiết bị.',
      },
      {
        q: 'Tư vấn xong có bắt buộc phải thuê KIT triển khai không?',
        a: 'Không. Kết quả tư vấn là tài liệu của đơn vị. Đơn vị có thể tự triển khai, chọn nhà cung cấp khác, hoặc giao cho KIT.',
      },
      {
        q: 'Khảo sát hiện trạng mất bao lâu?',
        a: 'Tùy quy mô và số địa điểm. KIT báo thời gian cụ thể sau buổi trao đổi đầu tiên.',
      },
    ],
  },
  {
    n: '02',
    image: 'dv-02',
    slug: 'phan-mem-ung-dung',
    label: 'Phần mềm',
    name: 'Phần mềm và phát triển ứng dụng',
    short: 'Phần mềm quản lý, web app, mobile app và phần mềm theo yêu cầu',
    icon: 'code',
    status: 'live',
    seoTitle: 'Công ty phần mềm Thái Nguyên — phần mềm quản lý theo yêu cầu',
    seoDescription:
      'KIT Technology, công ty phần mềm tại Thái Nguyên: viết phần mềm quản lý, web app, mobile app theo yêu cầu; nâng cấp, tích hợp và bảo trì phần mềm đang dùng.',
    keyword: 'công ty phần mềm Thái Nguyên',
    h1: 'Công ty phần mềm Thái Nguyên: phần mềm quản lý theo yêu cầu',
    lead: 'Phần mềm đóng gói không khớp cách đơn vị làm việc, còn tự viết thì sợ tốn kém và bỏ dở giữa chừng. KIT giúp chọn đúng: dùng phần mềm có sẵn, tùy chỉnh, hay viết mới.',
    situations: [
      'Đơn vị đang quản lý bằng Excel, nhiều người cùng sửa một tệp và hay sai số liệu.',
      'Phần mềm cũ chạy chậm, nhà cung cấp không còn hỗ trợ.',
      'Cần một ứng dụng cho khách hàng hoặc nhân viên dùng trên điện thoại.',
      'Các phần mềm đang dùng không nói chuyện được với nhau, phải nhập liệu hai lần.',
      'Có quy trình đặc thù của ngành mà phần mềm phổ thông không đáp ứng.',
    ],
    items: [
      {
        id: 'quan-ly-doanh-nghiep',
        title: 'Phần mềm quản lý doanh nghiệp',
        body: 'Bán hàng, kho, mua hàng, công nợ, báo cáo. Bắt đầu từ phần đơn vị đang vướng nhất, mở rộng dần khi đã dùng quen.',
      },
      {
        id: 'erp-crm-hrm',
        title: 'ERP, CRM, HRM',
        body: 'Tư vấn chọn và triển khai hệ thống có sẵn, hoặc phát triển phần bổ sung khi hệ thống có sẵn thiếu chức năng đơn vị cần.',
      },
      {
        id: 'chuyen-nganh',
        title: 'Phần mềm quản lý chuyên ngành',
        body: 'Phần mềm cho nghiệp vụ riêng của từng ngành. Novixa, phần mềm quản lý nhà thuốc do KIT tự phát triển, là một ví dụ về cách KIT làm phần mềm chuyên ngành.',
      },
      {
        id: 'web-application',
        title: 'Web Application',
        body: 'Ứng dụng chạy trên trình duyệt, không cần cài đặt, dùng được trên máy tính và điện thoại, phân quyền theo vai trò.',
      },
      {
        id: 'mobile-application',
        title: 'Mobile Application',
        body: 'Ứng dụng điện thoại cho khách hàng hoặc nhân viên hiện trường. Tư vấn khi nào nên làm app riêng, khi nào chỉ cần web chạy tốt trên điện thoại.',
      },
      {
        id: 'theo-yeu-cau',
        title: 'Phần mềm theo yêu cầu',
        body: 'Làm theo từng giai đoạn: phân tích, bản mẫu để duyệt, phát triển, kiểm thử, nghiệm thu. Đơn vị xem và góp ý sản phẩm thật sau mỗi giai đoạn.',
      },
      {
        id: 'nang-cap-tich-hop',
        title: 'Nâng cấp, tích hợp và bảo trì phần mềm',
        body: 'Nâng cấp phần mềm cũ, viết kết nối (API) giữa các hệ thống, sửa lỗi và bảo trì định kỳ phần mềm đang chạy.',
      },
    ],
    steps: [
      { title: "Phân tích nghiệp vụ", body: "Ngồi cùng người làm thật, vẽ lại quy trình và chốt phạm vi giai đoạn đầu." },
      { title: "Bản mẫu để duyệt", body: "Đơn vị xem màn hình mẫu, góp ý trước khi viết phần mềm." },
      { title: "Phát triển theo giai đoạn", body: "Mỗi giai đoạn có bản chạy thử để đơn vị dùng và góp ý." },
      { title: "Nghiệm thu và bàn giao", body: "Kiểm thử cùng đơn vị, chuyển dữ liệu, hướng dẫn người dùng." },
    ],
    deliverables: [
      "Tài liệu yêu cầu đã chốt với đơn vị.",
      "Phần mềm chạy trên máy chủ hoặc tài khoản của đơn vị.",
      "Tài khoản quản trị và hướng dẫn sử dụng.",
      "Mã nguồn và tài liệu kỹ thuật, nếu hợp đồng có thỏa thuận.",
    ],
    related: ['tu-van-chuyen-doi-so', 'ai-tu-dong-hoa', 'cloud-may-chu'],
    faq: [
      {
        q: 'Mã nguồn phần mềm thuộc về ai?',
        a: 'Thỏa thuận trong hợp đồng từng dự án. Với phần mềm viết riêng theo yêu cầu, KIT có thể bàn giao mã nguồn và tài liệu cho đơn vị.',
      },
      {
        q: 'Chi phí làm phần mềm được tính thế nào?',
        a: 'Theo phạm vi chức năng sau khi phân tích nghiệp vụ. KIT báo giá theo từng giai đoạn để đơn vị dừng hoặc điều chỉnh được giữa chừng.',
      },
      {
        q: 'Sau khi bàn giao ai sửa lỗi?',
        a: 'Có thời gian bảo hành ghi trong hợp đồng. Sau đó đơn vị có thể ký hợp đồng bảo trì với KIT hoặc tự vận hành nếu đã nhận chuyển giao.',
      },
    ],
  },
  {
    n: '03',
    image: 'dv-03',
    slug: 'ha-tang-thiet-bi',
    label: 'Thiết bị và mạng',
    name: 'Hạ tầng và thiết bị CNTT',
    short: 'Máy chủ, máy trạm, mạng LAN/Wi-Fi, lưu trữ và phòng máy',
    icon: 'server',
    status: 'live',
    seoTitle: 'Lắp đặt mạng văn phòng Thái Nguyên: LAN, Wi-Fi, máy chủ, thiết bị',
    seoDescription:
      'Lắp đặt mạng văn phòng tại Thái Nguyên: khảo sát, đo sóng Wi-Fi, thi công mạng LAN, Wi-Fi, lắp máy chủ, NAS, máy tính cho doanh nghiệp, cơ quan, trường học.',
    keyword: 'lắp đặt mạng văn phòng Thái Nguyên',
    h1: 'Lắp đặt mạng văn phòng và thiết bị CNTT tại Thái Nguyên',
    lead: 'Mạng chập chờn, Wi-Fi yếu ở phòng xa, máy chủ đặt dưới gầm bàn không ai trông. Hạ tầng không được thiết kế từ đầu thì càng dùng càng khó sửa.',
    situations: [
      'Văn phòng mới, cần dựng mạng và máy tính từ đầu.',
      'Wi-Fi chập chờn, nhiều phòng không có sóng hoặc rớt mạng giờ cao điểm.',
      'Dữ liệu chung nằm rải rác trên máy cá nhân, không có chỗ lưu tập trung.',
      'Trường học, cơ sở đào tạo cần lắp phòng máy tính.',
      'Thiết bị cũ hỏng liên tục, cần kế hoạch thay thế theo ngân sách.',
    ],
    items: [
      {
        id: 'may-chu-may-tram',
        title: 'Máy chủ, máy trạm',
        body: 'Tư vấn cấu hình theo đúng nhu cầu sử dụng, không thừa không thiếu. Cung cấp, cài đặt và đưa vào vận hành.',
      },
      {
        id: 'thiet-bi-van-phong',
        title: 'Máy tính và thiết bị văn phòng',
        body: 'Máy tính, máy in, máy chiếu và phụ kiện cho văn phòng, có cài đặt sẵn và hướng dẫn sử dụng khi bàn giao.',
      },
      {
        id: 'thiet-bi-mang',
        title: 'Thiết bị mạng',
        body: 'Router, switch, tường lửa, bộ phát Wi-Fi. Chọn thiết bị theo số người dùng, diện tích và yêu cầu quản lý tập trung.',
      },
      {
        id: 'lan-wan-wifi',
        title: 'Mạng LAN, WAN, Wi-Fi',
        body: 'Khảo sát mặt bằng, thiết kế sơ đồ, đi dây, lắp đặt và cấu hình. Kết nối các chi nhánh với nhau khi đơn vị có nhiều địa điểm.',
      },
      {
        id: 'nas-san-luu-tru',
        title: 'NAS, SAN, lưu trữ',
        body: 'Thiết bị lưu trữ tập trung có phân quyền thư mục và sao lưu, thay cho việc để dữ liệu trên từng máy cá nhân.',
      },
      {
        id: 'phong-may',
        title: 'Thi công phòng máy',
        body: 'Phòng máy chủ và phòng máy tính: tủ rack, đi dây, điện, làm mát, nhãn dán và sơ đồ để người sau dễ quản lý.',
      },
      {
        id: 'cung-cap-trien-khai',
        title: 'Cung cấp và triển khai thiết bị CNTT',
        body: 'Một đầu mối từ báo giá, giao hàng, lắp đặt đến bảo hành. Thiết bị có nguồn gốc, hóa đơn và chế độ bảo hành của hãng.',
      },
    ],
    steps: [
      { title: "Khảo sát mặt bằng", body: "Đo đạc, xem vị trí đặt thiết bị, đường dây và nguồn điện." },
      { title: "Thiết kế và báo giá", body: "Sơ đồ mạng, danh sách thiết bị theo số người dùng và diện tích." },
      { title: "Lắp đặt và cấu hình", body: "Đi dây, lắp thiết bị, cấu hình mạng và Wi-Fi, kiểm tra từng điểm." },
      { title: "Nghiệm thu và bàn giao", body: "Chạy thử cùng đơn vị, dán nhãn, bàn giao tài liệu." },
    ],
    deliverables: [
      "Sơ đồ mạng và vị trí thiết bị.",
      "Danh sách thiết bị kèm hóa đơn và phiếu bảo hành.",
      "Mật khẩu quản trị thiết bị, đã đổi khỏi mật khẩu mặc định.",
      "Biên bản nghiệm thu.",
    ],
    related: ['cloud-may-chu', 'bao-tri-ho-tro-ky-thuat', 'dien-nhe-he-thong-thong-minh'],
    faq: [
      {
        q: 'KIT có khảo sát tận nơi trước khi báo giá không?',
        a: 'Có. Với mạng và phòng máy, báo giá chỉ chính xác khi đã xem mặt bằng thực tế. Khảo sát miễn phí nếu đơn vị ký hợp đồng triển khai với KIT. Trường hợp khác, KIT báo chi phí trước khi đi, đơn vị đồng ý mới khảo sát.',
      },
      {
        q: 'Thiết bị được bảo hành thế nào?',
        a: 'Theo chế độ bảo hành của hãng sản xuất. KIT là đầu mối tiếp nhận và làm việc với hãng khi thiết bị cần bảo hành.',
      },
      {
        q: 'Có làm cho cơ quan nhà nước và trường học không?',
        a: 'Có. KIT chuẩn bị hồ sơ báo giá, hợp đồng và nghiệm thu theo yêu cầu của đơn vị.',
      },
    ],
  },
  {
    n: '04',
    image: 'dv-04',
    slug: 'cloud-may-chu',
    label: 'Cloud, máy chủ',
    name: 'Cloud và dịch vụ hệ thống',
    short: 'VPS, hosting, email doanh nghiệp, quản trị máy chủ và sao lưu',
    icon: 'cloud',
    status: 'live',
    seoTitle: 'Quản trị máy chủ Thái Nguyên: VPS, email, sao lưu dữ liệu',
    seoDescription:
      'Quản trị máy chủ tại Thái Nguyên: máy chủ đặt ở văn phòng và máy chủ thuê ngoài, VPS, tên miền, email doanh nghiệp, sao lưu và khôi phục dữ liệu, giám sát định kỳ.',
    keyword: 'quản trị máy chủ Thái Nguyên',
    h1: 'Quản trị máy chủ, cloud và email doanh nghiệp tại Thái Nguyên',
    lead: 'Website, phần mềm và email chạy được là nhờ máy chủ. Khi máy chủ không ai theo dõi, sự cố thường chỉ được phát hiện lúc khách hàng đã báo lỗi.',
    situations: [
      'Website hoặc phần mềm chạy chậm, thỉnh thoảng không truy cập được.',
      'Chưa có bản sao lưu dữ liệu, hoặc có nhưng chưa bao giờ thử khôi phục.',
      'Tên miền, hosting, SSL mỗi thứ đăng ký một nơi, sắp hết hạn mà không ai nhớ.',
      'Nhân viên dùng email cá nhân để giao dịch với khách hàng.',
      'Website từng bị tấn công hoặc bị chèn mã lạ.',
    ],
    items: [
      {
        id: 'vps-cloud',
        title: 'VPS, Cloud Server',
        body: 'Chọn nhà cung cấp và cấu hình phù hợp tải thực tế, khởi tạo, cài đặt và bàn giao kèm tài liệu truy cập.',
      },
      {
        id: 'hosting-domain-ssl',
        title: 'Hosting, Domain, SSL',
        body: 'Đăng ký và quản lý tập trung tên miền, hosting, chứng chỉ SSL, có nhắc gia hạn để không bị gián đoạn.',
      },
      {
        id: 'email-doanh-nghiep',
        title: 'Email doanh nghiệp',
        body: 'Email theo tên miền riêng, cấu hình chống giả mạo (SPF, DKIM, DMARC) để thư không vào mục thư rác của khách hàng.',
      },
      {
        id: 'quan-tri-may-chu',
        title: 'Quản trị máy chủ',
        body: 'Cập nhật hệ điều hành, cấu hình bảo mật cơ bản, quản lý tài khoản truy cập, xử lý khi máy chủ gặp sự cố.',
      },
      {
        id: 'sao-luu-phuc-hoi',
        title: 'Sao lưu và phục hồi dữ liệu',
        body: 'Lập lịch sao lưu tự động, lưu bản sao ở nơi khác máy chủ chính, và thử khôi phục định kỳ để chắc chắn bản sao dùng được.',
      },
      {
        id: 'giam-sat',
        title: 'Giám sát hệ thống',
        body: 'Theo dõi máy chủ, website, dung lượng ổ đĩa, hạn chứng chỉ; cảnh báo sớm khi có dấu hiệu bất thường.',
      },
      {
        id: 'van-hanh',
        title: 'Vận hành hạ tầng',
        body: 'Nhận vận hành định kỳ theo hợp đồng: kiểm tra, cập nhật, sao lưu, báo cáo tình trạng hệ thống cho đơn vị.',
      },
    ],
    steps: [
      { title: 'Kiểm tra hiện trạng', body: 'Liệt kê máy chủ, tên miền, email, hosting đang dùng; xem tài khoản quản trị đứng tên ai, hạn dùng đến khi nào, sao lưu ra sao.' },
      { title: 'Đề xuất cấu hình và chi phí', body: 'Chọn nhà cung cấp, cấu hình và lịch sao lưu theo tải thực tế; báo chi phí hằng tháng, hằng năm.' },
      { title: 'Khởi tạo hoặc chuyển đổi', body: 'Dựng máy chủ mới hoặc chuyển website, email sang chỗ mới ngoài giờ làm việc, kiểm tra kỹ trước khi đổi tên miền.' },
      { title: 'Vận hành và báo cáo', body: 'Theo dõi, cập nhật, sao lưu theo lịch; báo cáo tình trạng định kỳ và xử lý khi có sự cố.' },
    ],
    deliverables: [
      'Danh sách tài khoản quản trị, tên miền, máy chủ và ngày hết hạn, đứng tên đơn vị.',
      'Lịch sao lưu, nơi lưu bản sao và biên bản thử khôi phục.',
      'Tài liệu cấu hình máy chủ và email để người khác tiếp nhận được.',
      'Báo cáo tình trạng hệ thống định kỳ nếu đơn vị ký hợp đồng vận hành.',
    ],
    related: ['website-thuong-mai-dien-tu', 'bao-tri-ho-tro-ky-thuat', 'phan-mem-ung-dung'],
    faq: [
      {
        q: 'Dữ liệu nằm ở đâu, ai giữ quyền quản trị?',
        a: 'Đơn vị chọn nhà cung cấp và vị trí máy chủ. Tài khoản quản trị gốc đứng tên đơn vị; KIT được cấp quyền để vận hành.',
      },
      {
        q: 'Đang dùng hosting chỗ khác, KIT có nhận quản trị không?',
        a: 'Có. KIT kiểm tra hiện trạng trước, rồi đề xuất giữ nguyên hay chuyển sang nơi phù hợp hơn.',
      },
      {
        q: 'Sao lưu bao lâu một lần là đủ?',
        a: 'Tùy dữ liệu thay đổi nhiều hay ít. Dữ liệu bán hàng nên sao lưu hằng ngày; website ít cập nhật có thể hằng tuần.',
      },
    ],
  },
  {
    n: '05',
    slug: 'an-toan-thong-tin',
    label: 'An toàn thông tin',
    name: 'An toàn thông tin',
    short: 'Tư vấn an toàn thông tin, bảo mật mạng và máy chủ',
    icon: 'security',
    status: 'hidden',
    seoTitle: 'An toàn thông tin',
    seoDescription: 'Nhóm dịch vụ an toàn thông tin của KIT Technology đang được cập nhật.',
    lead: '',
    situations: [],
    items: [],
    related: [],
    faq: [],
  },
  {
    n: '06',
    image: 'dv-06',
    slug: 'ai-tu-dong-hoa',
    label: 'AI và tự động hóa',
    name: 'AI và tự động hóa',
    short: 'Trợ lý AI, chatbot, xử lý tài liệu và tự động hóa quy trình',
    icon: 'ai',
    status: 'live',
    seoTitle: 'Giải pháp AI cho doanh nghiệp Thái Nguyên: trợ lý AI, tự động hóa',
    seoDescription:
      'Giải pháp AI cho doanh nghiệp tại Thái Nguyên: trợ lý AI, chatbot, đọc chứng từ, tự động hóa báo cáo; chạy thử trên dữ liệu của đơn vị trước khi triển khai.',
    keyword: 'giải pháp AI cho doanh nghiệp Thái Nguyên',
    h1: 'Giải pháp AI cho doanh nghiệp tại Thái Nguyên',
    lead: 'AI hữu ích khi gắn vào một việc cụ thể đang tốn thời gian: trả lời câu hỏi lặp lại, đọc chứng từ, tổng hợp báo cáo. KIT bắt đầu từ việc đó, không bắt đầu từ công nghệ.',
    situations: [
      'Nhân viên mất nhiều giờ mỗi tuần để nhập lại dữ liệu từ hóa đơn, chứng từ.',
      'Khách hỏi đi hỏi lại những câu giống nhau qua website, fanpage.',
      'Báo cáo tuần, tháng phải tổng hợp tay từ nhiều nguồn.',
      'Tài liệu nội bộ nhiều, người mới khó tìm đúng quy định cần tra.',
      'Muốn thử AI nhưng lo dữ liệu nội bộ bị đưa ra ngoài.',
    ],
    items: [
      {
        id: 'ai-agent',
        title: 'AI Agent',
        body: 'Trợ lý tự thực hiện chuỗi việc theo quy tắc đặt sẵn, ví dụ tra cứu, điền biểu mẫu, gửi nhắc việc, có người duyệt ở các bước quan trọng.',
      },
      {
        id: 'chatbot',
        title: 'Chatbot',
        body: 'Trả lời câu hỏi thường gặp trên website hoặc fanpage dựa trên tài liệu của đơn vị, chuyển cho người thật khi câu hỏi vượt phạm vi.',
      },
      {
        id: 'tro-ly-noi-bo',
        title: 'Trợ lý AI doanh nghiệp',
        body: 'Trợ lý nội bộ giúp nhân viên tìm quy trình, biểu mẫu, chính sách trong kho tài liệu của đơn vị, có phân quyền theo phòng ban.',
      },
      {
        id: 'xu-ly-tai-lieu',
        title: 'AI xử lý tài liệu',
        body: 'Đọc hóa đơn, phiếu, hợp đồng và trích các trường cần thiết vào phần mềm, có bước người kiểm tra lại trước khi lưu.',
      },
      {
        id: 'tu-dong-hoa-quy-trinh',
        title: 'Tự động hóa quy trình',
        body: 'Nối các công cụ đang dùng để bỏ bớt thao tác chép tay giữa chúng: email, bảng tính, phần mềm quản lý, tin nhắn.',
      },
      {
        id: 'tu-dong-hoa-bao-cao',
        title: 'Tự động hóa báo cáo',
        body: 'Gom số liệu từ nhiều nguồn về một chỗ, tạo báo cáo định kỳ tự động và gửi tới người cần xem.',
      },
      {
        id: 'tich-hop-ai',
        title: 'Tích hợp AI vào phần mềm',
        body: 'Thêm tính năng AI vào phần mềm đang dùng: gợi ý, tóm tắt, phân loại, tìm kiếm theo ý nghĩa.',
      },
    ],
    steps: [
      { title: "Chọn một việc cụ thể", body: "Chọn việc lặp lại, có đầu vào và đầu ra rõ, đang tốn nhiều giờ." },
      { title: "Làm thử nhỏ", body: "Chạy trên dữ liệu thật của đơn vị, có bước người kiểm tra lại." },
      { title: "Đo kết quả", body: "So thời gian và lỗi trước, sau khi dùng AI." },
      { title: "Mở rộng hoặc dừng", body: "Đơn vị quyết định dựa trên số liệu thử, không dựa trên lời hứa." },
    ],
    deliverables: [
      "Mô tả việc AI làm và chỗ người kiểm tra.",
      "Bản thử chạy trên dữ liệu của đơn vị.",
      "Ghi rõ dữ liệu được gửi đi đâu, lưu ở đâu.",
      "Số liệu kết quả sau giai đoạn thử.",
    ],
    related: ['phan-mem-ung-dung', 'so-hoa-du-lieu', 'dao-tao-chuyen-giao'],
    faq: [
      {
        q: 'Dữ liệu nội bộ có bị dùng để huấn luyện AI bên ngoài không?',
        a: 'KIT chọn dịch vụ AI và cấu hình theo yêu cầu bảo mật của đơn vị, ghi rõ dữ liệu đi đâu trước khi triển khai. Với dữ liệu nhạy cảm có thể dùng mô hình chạy trên hạ tầng riêng.',
      },
      {
        q: 'AI có trả lời sai không?',
        a: 'Có thể. Vì vậy các việc quan trọng luôn có bước người kiểm tra, và AI chỉ trả lời trong phạm vi tài liệu được cung cấp.',
      },
      {
        q: 'Nên bắt đầu với AI từ đâu?',
        a: 'Từ một việc lặp lại, có đầu vào và đầu ra rõ ràng. Làm thử ở quy mô nhỏ, đo thời gian tiết kiệm được, rồi mới mở rộng.',
      },
    ],
  },
  {
    n: '07',
    image: 'dv-07',
    slug: 'so-hoa-du-lieu',
    label: 'Số hóa dữ liệu',
    name: 'Số hóa và dữ liệu',
    short: 'Số hóa hồ sơ, xây dựng cơ sở dữ liệu, BI và dashboard',
    icon: 'database',
    status: 'live',
    seoTitle: 'Dịch vụ số hóa tài liệu Thái Nguyên: scan hồ sơ, cơ sở dữ liệu',
    seoDescription:
      'Dịch vụ số hóa tài liệu tại Thái Nguyên: scan hồ sơ giấy, nhập dữ liệu tra cứu, xây dựng cơ sở dữ liệu và báo cáo cho cơ quan, doanh nghiệp, trường học.',
    keyword: 'dịch vụ số hóa tài liệu Thái Nguyên',
    h1: 'Dịch vụ số hóa tài liệu, hồ sơ tại Thái Nguyên',
    lead: 'Hồ sơ giấy chiếm kho, dữ liệu số thì mỗi nơi một kiểu. Muốn có báo cáo đúng, trước hết dữ liệu phải được đưa về một chuẩn chung.',
    situations: [
      'Kho hồ sơ giấy lớn, tra cứu một hồ sơ mất nhiều thời gian.',
      'Cùng một khách hàng nhưng mỗi phần mềm ghi một tên, một số điện thoại khác nhau.',
      'Lãnh đạo muốn xem số liệu tổng hợp mà phải chờ nhân viên làm báo cáo.',
      'Chuyển sang phần mềm mới nhưng chưa biết đưa dữ liệu cũ sang thế nào.',
      'Cần kết nối dữ liệu với hệ thống của cơ quan cấp trên hoặc đối tác.',
    ],
    items: [
      {
        id: 'so-hoa-ho-so',
        title: 'Số hóa hồ sơ',
        body: 'Quét, đặt tên, gắn thông tin tra cứu cho hồ sơ giấy theo danh mục thống nhất, để tìm lại được trong vài giây.',
      },
      {
        id: 'chuan-hoa',
        title: 'Chuẩn hóa dữ liệu',
        body: 'Làm sạch dữ liệu trùng, sai định dạng, thiếu trường; thống nhất danh mục dùng chung giữa các phòng ban.',
      },
      {
        id: 'co-so-du-lieu',
        title: 'Xây dựng cơ sở dữ liệu',
        body: 'Thiết kế cơ sở dữ liệu cho nghiệp vụ của đơn vị, có phân quyền, nhật ký thay đổi và sao lưu.',
      },
      {
        id: 'data-warehouse',
        title: 'Data Warehouse',
        body: 'Kho dữ liệu tổng hợp từ nhiều phần mềm, phục vụ báo cáo và phân tích mà không làm chậm hệ thống đang chạy.',
      },
      {
        id: 'business-intelligence',
        title: 'Business Intelligence',
        body: 'Phân tích dữ liệu bán hàng, chi phí, vận hành để trả lời câu hỏi quản lý cụ thể của lãnh đạo.',
      },
      {
        id: 'dashboard',
        title: 'Dashboard quản trị',
        body: 'Màn hình số liệu chính cập nhật tự động, xem được trên điện thoại, chỉ hiện những chỉ số lãnh đạo thực sự dùng.',
      },
      {
        id: 'tich-hop-dong-bo',
        title: 'Tích hợp và đồng bộ dữ liệu',
        body: 'Kết nối và đồng bộ dữ liệu giữa các hệ thống qua API hoặc tệp chuẩn, kèm kiểm tra để phát hiện khi đồng bộ lỗi.',
      },
    ],
    steps: [
      { title: "Khảo sát dữ liệu", body: "Xem hồ sơ giấy, tệp và phần mềm đang dùng; đếm khối lượng." },
      { title: "Thống nhất danh mục", body: "Chốt cách đặt tên, trường thông tin và danh mục dùng chung." },
      { title: "Số hóa và chuẩn hóa", body: "Quét, nhập, làm sạch dữ liệu theo danh mục đã chốt." },
      { title: "Đối chiếu và bàn giao", body: "Kiểm tra số lượng, thử tra cứu, bàn giao công cụ." },
    ],
    deliverables: [
      "Danh mục dữ liệu và quy tắc đặt tên.",
      "Dữ liệu đã số hóa, đã chuẩn hóa.",
      "Công cụ tra cứu hoặc dashboard theo yêu cầu.",
      "Biên bản đối chiếu số lượng hồ sơ.",
    ],
    related: ['tu-van-chuyen-doi-so', 'ai-tu-dong-hoa', 'phan-mem-ung-dung'],
    faq: [
      {
        q: 'Dữ liệu cũ trong phần mềm cũ có chuyển sang được không?',
        a: 'Phần lớn là được nếu xuất được dữ liệu. KIT kiểm tra mẫu dữ liệu trước để báo rõ phần nào chuyển được, phần nào cần làm tay.',
      },
      {
        q: 'Dashboard có cần mua phần mềm bản quyền không?',
        a: 'Không bắt buộc. Có nhiều lựa chọn, kể cả miễn phí; KIT đề xuất theo số người xem và nguồn dữ liệu của đơn vị.',
      },
    ],
  },
  {
    n: '08',
    image: 'dv-08',
    slug: 'website-thuong-mai-dien-tu',
    label: 'Website, bán hàng online',
    name: 'Website và thương mại điện tử',
    short: 'Website doanh nghiệp, cổng thông tin, website bán hàng và SEO',
    icon: 'globe',
    status: 'live',
    seoTitle: 'Thiết kế website Thái Nguyên — website doanh nghiệp và bán hàng',
    seoDescription:
      'Thiết kế website tại Thái Nguyên: website doanh nghiệp, cổng thông tin, website bán hàng; chuẩn SEO, tải nhanh trên điện thoại, hướng dẫn đơn vị tự cập nhật.',
    keyword: 'thiết kế website Thái Nguyên',
    h1: 'Thiết kế website tại Thái Nguyên',
    lead: 'Website là nơi khách hàng tìm hiểu trước khi gọi điện. Một website chậm, thông tin cũ hay không có cách liên hệ rõ ràng sẽ làm mất khách mà đơn vị không hề biết.',
    situations: [
      'Website cũ không xem được tốt trên điện thoại.',
      'Website không ai cập nhật, tin tức dừng từ vài năm trước.',
      'Tìm tên dịch vụ của mình trên Google mà không thấy website.',
      'Muốn bán hàng trực tuyến, nhận thanh toán và giao hàng tự động.',
      'Cơ quan cần cổng thông tin điện tử đáp ứng quy định công khai thông tin.',
    ],
    items: [
      {
        id: 'website-doanh-nghiep',
        title: 'Website doanh nghiệp',
        body: 'Giới thiệu đơn vị, dịch vụ, liên hệ; tải nhanh, xem tốt trên điện thoại, có form nhận yêu cầu lưu lại được.',
      },
      {
        id: 'cong-thong-tin',
        title: 'Cổng thông tin điện tử',
        body: 'Cổng thông tin cho cơ quan, đơn vị sự nghiệp, có phân quyền đăng tin theo phòng ban và quy trình duyệt bài.',
      },
      {
        id: 'website-ban-hang',
        title: 'Website bán hàng',
        body: 'Danh mục sản phẩm, giỏ hàng, đặt hàng, quản lý đơn; kết nối với phần mềm bán hàng nếu đơn vị đang dùng.',
      },
      {
        id: 'san-tmdt',
        title: 'Sàn thương mại điện tử',
        body: 'Tư vấn mở gian hàng trên các sàn có sẵn, hoặc xây dựng sàn riêng nhiều người bán khi đơn vị có mô hình phù hợp.',
      },
      {
        id: 'seo',
        title: 'SEO',
        body: 'Tối ưu cấu trúc, tốc độ và nội dung để website được tìm thấy với đúng từ khóa khách hàng hay tìm. Không cam kết thứ hạng cố định.',
      },
      {
        id: 'quan-tri-website',
        title: 'Quản trị website',
        body: 'Cập nhật nội dung, cập nhật mã nguồn và plugin, sao lưu, theo dõi website hoạt động bình thường hằng ngày.',
      },
      {
        id: 'thanh-toan-van-chuyen',
        title: 'Tích hợp thanh toán và vận chuyển',
        body: 'Kết nối cổng thanh toán, mã QR ngân hàng và đơn vị vận chuyển để đơn hàng đi từ đặt hàng tới giao hàng không phải nhập tay.',
      },
    ],
    steps: [
      { title: "Chốt nội dung", body: "Thống nhất danh sách trang, chức năng và nội dung đơn vị cung cấp." },
      { title: "Thiết kế mẫu", body: "Đơn vị duyệt giao diện trên máy tính và điện thoại." },
      { title: "Dựng và nhập nội dung", body: "Dựng website, nhập bài, gắn form liên hệ, kiểm tra tốc độ." },
      { title: "Bàn giao và hướng dẫn", body: "Đưa lên tên miền của đơn vị, hướng dẫn sửa bài và thay ảnh." },
    ],
    deliverables: [
      "Website chạy trên tên miền của đơn vị.",
      "Tài khoản quản trị đứng tên đơn vị.",
      "Hướng dẫn sửa bài, thay ảnh, thêm trang.",
      "Form liên hệ gửi thẳng về email của đơn vị.",
    ],
    related: ['truyen-thong-noi-dung-so', 'cloud-may-chu', 'phan-mem-ung-dung'],
    faq: [
      {
        q: 'Làm website mất bao lâu?',
        a: 'Phụ thuộc số trang và chức năng. KIT báo tiến độ sau khi chốt danh sách trang và nội dung đơn vị cung cấp.',
      },
      {
        q: 'Đơn vị có tự sửa nội dung website được không?',
        a: 'Có. Website được bàn giao kèm tài khoản quản trị và hướng dẫn sửa bài, thay ảnh, thêm trang.',
      },
      {
        q: 'Có cam kết lên top Google không?',
        a: 'Không. Không ai kiểm soát được thứ hạng của Google. KIT làm đúng kỹ thuật và nội dung để website có cơ hội được tìm thấy tốt nhất.',
      },
    ],
  },
  {
    n: '09',
    image: 'dv-09',
    slug: 'truyen-thong-noi-dung-so',
    label: 'Nội dung số',
    name: 'Truyền thông và nội dung số',
    short: 'Nhận diện thương hiệu số, đồ họa, video, hoạt hình và digital marketing',
    icon: 'vision',
    status: 'live',
    seoTitle: 'Làm video quảng cáo Thái Nguyên: quay dựng, đồ họa, nội dung số',
    seoDescription:
      'Làm video quảng cáo tại Thái Nguyên: viết kịch bản, quay dựng tại đơn vị, motion graphics, bản cắt ngắn cho Facebook, TikTok, YouTube; thiết kế đồ họa, nội dung số.',
    keyword: 'làm video quảng cáo Thái Nguyên',
    h1: 'Làm video quảng cáo và nội dung số tại Thái Nguyên',
    lead: 'Fanpage, website, video đều cần nội dung đều đặn và nhất quán. Làm lẻ tẻ mỗi lúc một kiểu thì khách khó nhận ra thương hiệu của đơn vị.',
    situations: [
      'Logo, màu sắc, ảnh bìa mỗi kênh một kiểu, không thống nhất.',
      'Cần video giới thiệu đơn vị, sản phẩm hoặc hướng dẫn sử dụng.',
      'Fanpage lâu không có bài, không có người phụ trách nội dung.',
      'Muốn chạy quảng cáo trực tuyến nhưng chưa biết đo hiệu quả.',
      'Cần nội dung giải thích một quy trình phức tạp cho dễ hiểu.',
    ],
    items: [
      {
        id: 'nhan-dien-so',
        title: 'Thiết kế nhận diện thương hiệu số',
        body: 'Bộ quy chuẩn màu, chữ, ảnh đại diện, ảnh bìa và mẫu bài đăng dùng chung cho website, fanpage, kênh video.',
      },
      {
        id: 'do-hoa',
        title: 'Thiết kế đồ họa',
        body: 'Ấn phẩm số và in ấn: banner, poster, infographic, hồ sơ năng lực, slide thuyết trình.',
      },
      {
        id: 'video',
        title: 'Sản xuất video',
        body: 'Video giới thiệu, video hướng dẫn, video ngắn cho mạng xã hội; từ kịch bản, quay, dựng đến lồng tiếng.',
      },
      {
        id: 'motion-graphics',
        title: 'Motion Graphics',
        body: 'Đồ họa chuyển động để giải thích số liệu, quy trình hoặc sản phẩm một cách ngắn gọn.',
      },
      {
        id: 'hoat-hinh',
        title: 'Hoạt hình 2D, 2.5D',
        body: 'Phim hoạt hình ngắn cho truyền thông, giáo dục, hướng dẫn, với nhân vật và kịch bản được duyệt trước khi sản xuất.',
      },
      {
        id: 'quan-tri-noi-dung',
        title: 'Quản trị nội dung',
        body: 'Lập lịch nội dung, viết và đăng bài định kỳ cho website, fanpage; mọi bài đều qua bước đơn vị duyệt trước khi đăng.',
      },
      {
        id: 'digital-marketing',
        title: 'Digital Marketing',
        body: 'Lập kế hoạch và chạy quảng cáo trực tuyến, gắn đo lường để biết mỗi kênh mang về bao nhiêu khách hỏi thật.',
      },
    ],
    steps: [
      { title: "Hiểu thương hiệu", body: "Mục tiêu, người xem, giọng nói và những điều không được nói." },
      { title: "Kế hoạch hoặc kịch bản", body: "Đơn vị duyệt kế hoạch nội dung hoặc kịch bản video trước khi làm." },
      { title: "Sản xuất", body: "Viết, thiết kế, quay dựng theo bản đã duyệt." },
      { title: "Duyệt và đăng", body: "Không bài nào đăng khi đơn vị chưa duyệt; theo dõi kết quả sau khi đăng." },
    ],
    deliverables: [
      "Kế hoạch nội dung hoặc kịch bản đã duyệt.",
      "Tệp gốc ảnh, video bàn giao cho đơn vị.",
      "Danh sách nguồn tư liệu và giấy phép sử dụng.",
      "Báo cáo kết quả nếu có chạy quảng cáo.",
    ],
    tools: ['kit-content', 'kit-video'],
    related: ['website-thuong-mai-dien-tu', 'ai-tu-dong-hoa', 'dao-tao-chuyen-giao'],
    faq: [
      {
        q: 'Ai duyệt nội dung trước khi đăng?',
        a: 'Đơn vị. KIT chuẩn bị bản nháp và lịch đăng; không bài nào được đăng khi chưa có người của đơn vị duyệt.',
      },
      {
        q: 'Bản quyền hình ảnh, âm nhạc trong video xử lý thế nào?',
        a: 'KIT dùng tư liệu tự sản xuất, tư liệu có giấy phép hoặc do đơn vị cung cấp, và ghi rõ nguồn khi bàn giao.',
      },
      {
        q: 'Có nhận làm một video lẻ không?',
        a: 'Có. Đơn vị có thể đặt theo từng sản phẩm hoặc ký hợp đồng nội dung định kỳ theo tháng.',
      },
    ],
  },
  {
    n: '10',
    image: 'dv-10',
    slug: 'dien-nhe-he-thong-thong-minh',
    label: 'Camera, điện nhẹ',
    name: 'Điện nhẹ và hệ thống thông minh',
    short: 'Camera, kiểm soát ra vào, chấm công, hội nghị trực tuyến, LED, IoT',
    icon: 'monitoring',
    status: 'live',
    seoTitle: 'Lắp đặt camera Thái Nguyên cho văn phòng, cửa hàng, nhà xưởng',
    seoDescription:
      'Lắp đặt camera tại Thái Nguyên: khảo sát góc quan sát, lắp camera, đầu ghi, xem qua điện thoại; kiểm soát ra vào, chấm công, hội nghị trực tuyến.',
    keyword: 'lắp đặt camera Thái Nguyên',
    h1: 'Lắp đặt camera và hệ thống điện nhẹ tại Thái Nguyên',
    lead: 'Camera, máy chấm công, phòng họp trực tuyến thường được lắp riêng lẻ bởi nhiều bên. Khi hỏng thì không biết gọi ai, và thiết bị để mật khẩu mặc định rất dễ bị xâm nhập.',
    situations: [
      'Cần lắp camera cho văn phòng, nhà xưởng, cửa hàng hoặc trường học.',
      'Muốn chấm công tự động, kiểm soát ai được ra vào khu vực nào.',
      'Phòng họp cần họp trực tuyến với chi nhánh hoặc cấp trên, âm thanh và hình ảnh rõ.',
      'Cần màn hình LED cho hội trường, sảnh hoặc biển quảng cáo.',
      'Muốn điều khiển đèn, điều hòa, cửa từ xa hoặc theo lịch.',
    ],
    items: [
      {
        id: 'camera',
        title: 'Camera giám sát',
        body: 'Khảo sát vị trí, chọn camera và đầu ghi, lắp đặt, cấu hình xem trên điện thoại. Mỗi thiết bị được đặt mật khẩu riêng và cập nhật phần mềm khi bàn giao.',
      },
      {
        id: 'kiem-soat-ra-vao',
        title: 'Kiểm soát ra vào',
        body: 'Khóa cửa bằng thẻ, vân tay hoặc khuôn mặt; phân quyền theo khu vực và lưu lịch sử ra vào.',
      },
      {
        id: 'cham-cong',
        title: 'Chấm công',
        body: 'Máy chấm công và phần mềm tổng hợp công, xuất dữ liệu sang bảng lương hoặc phần mềm nhân sự đang dùng.',
      },
      {
        id: 'hoi-nghi-truc-tuyen',
        title: 'Âm thanh và hội nghị trực tuyến',
        body: 'Thiết bị âm thanh, camera hội nghị, màn hình cho phòng họp, cấu hình sẵn với nền tảng họp trực tuyến đơn vị đang dùng.',
      },
      {
        id: 'man-hinh-led',
        title: 'Màn hình LED',
        body: 'Tư vấn kích thước, độ phân giải theo khoảng cách xem; lắp đặt và hướng dẫn cập nhật nội dung hiển thị.',
      },
      {
        id: 'iot',
        title: 'IoT',
        body: 'Cảm biến nhiệt độ, độ ẩm, điện năng gửi dữ liệu về một màn hình theo dõi, có cảnh báo khi vượt ngưỡng.',
      },
      {
        id: 'nha-thong-minh',
        title: 'Hệ thống nhà thông minh',
        body: 'Điều khiển đèn, rèm, điều hòa, cửa qua điện thoại hoặc theo lịch, cho nhà ở, văn phòng và cơ sở lưu trú.',
      },
    ],
    note: 'Camera giám sát được cung cấp theo quy chuẩn kỹ thuật hiện hành về an ninh mạng cho camera. Khi lắp đặt, KIT đổi mật khẩu mặc định và cập nhật phần mềm thiết bị trước khi bàn giao.',
    steps: [
      { title: "Khảo sát vị trí", body: "Xem góc quay, cửa ra vào, phòng họp, đường dây và nguồn điện." },
      { title: "Đề xuất và báo giá", body: "Chọn thiết bị theo nhu cầu và ngân sách, ghi rõ hãng và bảo hành." },
      { title: "Lắp đặt và cấu hình", body: "Lắp thiết bị, đổi mật khẩu mặc định, cập nhật phần mềm thiết bị." },
      { title: "Bàn giao", body: "Hướng dẫn xem trên điện thoại, chấm công, điều khiển; nghiệm thu." },
    ],
    deliverables: [
      "Sơ đồ vị trí camera và thiết bị.",
      "Mật khẩu riêng cho từng thiết bị.",
      "Hướng dẫn sử dụng trên điện thoại.",
      "Thông tin bảo hành và đầu mối liên hệ khi hỏng.",
    ],
    related: ['ha-tang-thiet-bi', 'bao-tri-ho-tro-ky-thuat', 'cloud-may-chu'],
    faq: [
      {
        q: 'Camera xem từ xa có an toàn không?',
        a: 'An toàn hơn nhiều khi thiết bị có mật khẩu riêng, được cập nhật phần mềm và không mở cổng ra Internet không cần thiết. KIT cấu hình như vậy khi bàn giao.',
      },
      {
        q: 'Thiết bị hỏng thì bảo hành ở đâu?',
        a: 'KIT là đầu mối tiếp nhận, kiểm tra và làm việc với hãng theo chế độ bảo hành của thiết bị.',
      },
      {
        q: 'Có kết nối máy chấm công với phần mềm lương đang dùng không?',
        a: 'Phần lớn máy chấm công xuất được dữ liệu. KIT kiểm tra phần mềm lương của đơn vị để chọn cách kết nối phù hợp.',
      },
    ],
  },
  {
    n: '11',
    image: 'dv-11',
    slug: 'bao-tri-ho-tro-ky-thuat',
    label: 'Bảo trì CNTT',
    name: 'Dịch vụ kỹ thuật và bảo trì',
    short: 'IT helpdesk, bảo trì máy tính, máy chủ, phần mềm và hỗ trợ người dùng',
    icon: 'workflow',
    status: 'live',
    seoTitle: 'Bảo trì máy tính doanh nghiệp Thái Nguyên theo hợp đồng',
    seoDescription:
      'Bảo trì máy tính doanh nghiệp tại Thái Nguyên theo hợp đồng: kiểm tra định kỳ, xử lý sự cố, sửa chữa nâng cấp, IT helpdesk và một đầu mối hỗ trợ.',
    keyword: 'bảo trì máy tính doanh nghiệp Thái Nguyên',
    h1: 'Bảo trì máy tính doanh nghiệp tại Thái Nguyên',
    lead: 'Đơn vị không có người CNTT riêng thì mỗi lần máy hỏng, mạng rớt lại phải đi tìm người sửa. Bảo trì định kỳ giúp phát hiện sự cố trước khi công việc bị dừng.',
    situations: [
      'Không có nhân viên CNTT, mỗi lần có sự cố phải gọi người quen.',
      'Máy tính chạy chậm, nhiễm mã độc, phần mềm hay báo lỗi.',
      'Máy chủ, đầu ghi camera, thiết bị mạng không ai kiểm tra định kỳ.',
      'Nhân viên mới cần được cài máy và hướng dẫn dùng phần mềm.',
      'Nhân sự CNTT nghỉ việc, cần người thay thế tạm thời.',
    ],
    items: [
      {
        id: 'helpdesk',
        title: 'IT Helpdesk',
        body: 'Một đầu mối tiếp nhận sự cố qua điện thoại, tin nhắn; xử lý từ xa khi được, đến tận nơi khi cần.',
      },
      {
        id: 'bao-tri-may-tinh',
        title: 'Bảo trì máy tính',
        body: 'Kiểm tra định kỳ phần cứng, hệ điều hành, phần mềm diệt virus, dọn dẹp và cập nhật để máy chạy ổn định.',
      },
      {
        id: 'bao-tri-may-chu',
        title: 'Bảo trì máy chủ',
        body: 'Kiểm tra ổ cứng, nguồn, nhiệt độ, nhật ký lỗi, bản sao lưu; cập nhật bảo mật theo lịch.',
      },
      {
        id: 'sua-chua-nang-cap',
        title: 'Sửa chữa và nâng cấp thiết bị',
        body: 'Thay linh kiện, nâng cấp ổ cứng, bộ nhớ để kéo dài tuổi thọ thiết bị trước khi phải mua mới.',
      },
      {
        id: 'bao-tri-phan-mem',
        title: 'Bảo trì phần mềm',
        body: 'Sửa lỗi, cập nhật phiên bản, điều chỉnh nhỏ cho phần mềm đang dùng, kể cả phần mềm do đơn vị khác làm nếu có mã nguồn.',
      },
      {
        id: 'ho-tro-nguoi-dung',
        title: 'Hỗ trợ người dùng',
        body: 'Cài đặt máy cho nhân viên mới, hướng dẫn dùng phần mềm, xử lý các vướng mắc hằng ngày.',
      },
      {
        id: 'thue-ngoai-nhan-su',
        title: 'Thuê ngoài nhân sự CNTT',
        body: 'Cung cấp nhân sự CNTT làm việc theo lịch tại đơn vị hoặc từ xa, theo hợp đồng có phạm vi công việc rõ ràng.',
      },
    ],
    steps: [
      { title: "Kiểm kê hiện trạng", body: "Lập danh sách máy tính, máy chủ, thiết bị mạng, phần mềm cần bảo trì." },
      { title: "Thống nhất phạm vi", body: "Chốt lịch kiểm tra, cách báo sự cố và thời gian phản hồi." },
      { title: "Bảo trì và xử lý sự cố", body: "Kiểm tra định kỳ, xử lý từ xa hoặc đến tận nơi khi cần." },
      { title: "Báo cáo định kỳ", body: "Báo tình trạng thiết bị và việc cần làm tiếp sau mỗi kỳ." },
    ],
    deliverables: [
      "Danh sách thiết bị và phần mềm được bảo trì.",
      "Lịch kiểm tra định kỳ.",
      "Một đầu mối báo sự cố.",
      "Báo cáo sau mỗi kỳ bảo trì.",
    ],
    related: ['ha-tang-thiet-bi', 'cloud-may-chu', 'dien-nhe-he-thong-thong-minh'],
    faq: [
      {
        q: 'Hợp đồng bảo trì gồm những gì?',
        a: 'Danh sách thiết bị và phần mềm được bảo trì, lịch kiểm tra định kỳ, cách báo sự cố và thời gian phản hồi. Các mục này thống nhất khi ký hợp đồng.',
      },
      {
        q: 'Ngoài giờ hành chính có hỗ trợ không?',
        a: 'Thỏa thuận theo hợp đồng, tùy mức độ quan trọng của hệ thống đối với đơn vị.',
      },
      {
        q: 'Thiết bị không do KIT cung cấp có nhận bảo trì không?',
        a: 'Có. KIT kiểm tra hiện trạng trước khi nhận để thống nhất phạm vi bảo trì.',
      },
    ],
  },
  {
    n: '12',
    image: 'dv-12',
    slug: 'dao-tao-chuyen-giao',
    label: 'Đào tạo',
    name: 'Đào tạo và chuyển giao công nghệ',
    short: 'Đào tạo CNTT, AI, chuyển đổi số, sử dụng phần mềm và vận hành hệ thống',
    icon: 'education',
    status: 'live',
    seoTitle: 'Đào tạo AI, chuyển đổi số Thái Nguyên cho cán bộ, nhân viên',
    seoDescription:
      'Đào tạo AI và chuyển đổi số tại Thái Nguyên: lớp học tại đơn vị cho cán bộ, nhân viên; bài tập theo tình huống công việc thật, trên dữ liệu mẫu.',
    keyword: 'đào tạo AI, chuyển đổi số Thái Nguyên',
    h1: 'Đào tạo AI và chuyển đổi số tại Thái Nguyên',
    lead: 'Hệ thống tốt đến mấy cũng không hiệu quả nếu người dùng không biết dùng. Đào tạo đúng cách giúp đơn vị tự vận hành, không phụ thuộc mãi vào nhà cung cấp.',
    situations: [
      'Vừa đưa phần mềm mới vào dùng, nhân viên còn lúng túng.',
      'Muốn cán bộ, nhân viên biết dùng AI an toàn trong công việc.',
      'Cần bồi dưỡng kiến thức chuyển đổi số cho lãnh đạo, quản lý.',
      'Muốn nhân viên CNTT nội bộ tự quản trị được hệ thống sau khi bàn giao.',
      'Cần tài liệu hướng dẫn để đào tạo lại cho người mới vào.',
    ],
    items: [
      {
        id: 'dao-tao-cntt',
        title: 'Đào tạo CNTT',
        body: 'Kỹ năng tin học văn phòng, an toàn khi dùng email và Internet, xử lý sự cố máy tính thường gặp.',
      },
      {
        id: 'dao-tao-ai',
        title: 'Đào tạo AI',
        body: 'Dùng công cụ AI cho soạn thảo, tóm tắt, phân tích; biết giới hạn của AI và những dữ liệu không được đưa vào AI.',
      },
      {
        id: 'dao-tao-chuyen-doi-so',
        title: 'Đào tạo chuyển đổi số',
        body: 'Khái niệm, cách lập kế hoạch và đánh giá chuyển đổi số, minh họa bằng tình huống gần với công việc của học viên.',
      },
      {
        id: 'dao-tao-phan-mem',
        title: 'Đào tạo sử dụng phần mềm',
        body: 'Hướng dẫn theo vai trò của từng nhóm người dùng, bài tập theo tình huống công việc thật, trên dữ liệu mẫu, kèm tài liệu và video để xem lại.',
      },
      {
        id: 'chuyen-giao-cong-nghe',
        title: 'Chuyển giao công nghệ',
        body: 'Bàn giao tài liệu kỹ thuật, mã nguồn khi có thỏa thuận, và kèm cặp đội ngũ của đơn vị đến khi tự vận hành được.',
      },
      {
        id: 'quan-tri-van-hanh',
        title: 'Đào tạo quản trị và vận hành hệ thống',
        body: 'Cho nhân sự CNTT nội bộ: sao lưu, khôi phục, phân quyền, theo dõi và xử lý sự cố thường gặp của hệ thống đã triển khai.',
      },
    ],
    steps: [
      { title: "Xác định học viên", body: "Ai học, đang biết gì, cần làm được việc gì sau khóa học." },
      { title: "Soạn chương trình", body: "Theo phần mềm, quy trình thật của đơn vị; đơn vị duyệt trước." },
      { title: "Đào tạo và thực hành", body: "Bài tập theo tình huống công việc thật, trên dữ liệu mẫu, chia theo từng vai trò." },
      { title: "Tài liệu và hỗ trợ", body: "Bàn giao tài liệu, video; giải đáp sau khóa học theo thỏa thuận." },
    ],
    deliverables: [
      "Chương trình đào tạo đã duyệt.",
      "Tài liệu và video để xem lại.",
      "Bài tập theo tình huống công việc thật, trên dữ liệu mẫu.",
      "Giấy xác nhận hoàn thành khóa học nội bộ.",
    ],
    related: ['tu-van-chuyen-doi-so', 'ai-tu-dong-hoa', 'phan-mem-ung-dung'],
    faq: [
      {
        q: 'Đào tạo tại chỗ hay trực tuyến?',
        a: 'Cả hai. Thực hành phần mềm và thiết bị nên học tại chỗ; phần kiến thức chung có thể học trực tuyến.',
      },
      {
        q: 'Có cấp chứng nhận sau khóa học không?',
        a: 'KIT cấp giấy xác nhận hoàn thành khóa học nội bộ. Các chứng chỉ có giá trị pháp lý theo quy định chuyên ngành không thuộc phạm vi này.',
      },
      {
        q: 'Nội dung có điều chỉnh theo đơn vị không?',
        a: 'Có. Chương trình được soạn theo phần mềm, quy trình và trình độ thực tế của học viên.',
      },
    ],
  },
];

export const liveServices = serviceGroups.filter((s) => s.status === 'live');

export function getService(slug: string): ServiceGroup | undefined {
  return serviceGroups.find((s) => s.slug === slug);
}

export function serviceHref(service: ServiceGroup): string {
  return `${SERVICES_PATH}${service.slug}/`;
}

export type ServiceCluster = {
  /** Neo trên /vi/dich-vu/ (ví dụ /vi/dich-vu/#phan-mem). */
  key: string;
  title: string;
  image: string;
  lead: string;
  services: ServiceGroup[];
};

const clusterDefs = [
  { key: 'phan-mem', title: 'Phần mềm và AI', image: 'cum-phan-mem', lead: 'Phần mềm quản lý, ứng dụng theo yêu cầu, trợ lý AI và dữ liệu cho lãnh đạo.', slugs: ['phan-mem-ung-dung', 'ai-tu-dong-hoa', 'so-hoa-du-lieu'] },
  { key: 'website', title: 'Website và truyền thông', image: 'cum-website', lead: 'Website, bán hàng trực tuyến, nội dung, video và quảng bá trên kênh số.', slugs: ['website-thuong-mai-dien-tu', 'truyen-thong-noi-dung-so'] },
  { key: 'ha-tang', title: 'Hạ tầng và vận hành', image: 'cum-ha-tang', lead: 'Máy tính, mạng, máy chủ, camera và bảo trì để hệ thống chạy ổn định mỗi ngày.', slugs: ['ha-tang-thiet-bi', 'cloud-may-chu', 'dien-nhe-he-thong-thong-minh', 'bao-tri-ho-tro-ky-thuat'] },
  { key: 'tu-van', title: 'Tư vấn và đào tạo', image: 'cum-dao-tao', lead: 'Khảo sát hiện trạng, lập lộ trình chuyển đổi số và đào tạo người dùng.', slugs: ['tu-van-chuyen-doi-so', 'dao-tao-chuyen-giao'] },
];

/** Bốn cụm dịch vụ: nguồn chung cho menu, trang chủ, /vi/dich-vu/, footer và form. Nhóm ẩn tự bị loại. */
export const serviceClusters: ServiceCluster[] = clusterDefs.map(({ slugs, ...c }) => ({
  ...c,
  services: slugs.map((slug) => liveServices.find((s) => s.slug === slug)).filter((s): s is ServiceGroup => Boolean(s)),
}));

export function clusterHref(key: string): string {
  return `${SERVICES_PATH}#${key}`;
}

export function clusterOf(slug: string): ServiceCluster | undefined {
  return serviceClusters.find((c) => c.services.some((s) => s.slug === slug));
}

export function requestHref(loai: string, nhom?: string): string {
  const q = new URLSearchParams({ loai });
  if (nhom) q.set('nhom', nhom);
  return `${REQUEST_PATH}?${q.toString()}#contact-form`;
}

/** Quy trình hợp tác 6 bước (Master Requirement, mục VII). */
export const processSteps = [
  {
    key: 'receive',
    en: 'Receive',
    title: 'Tiếp nhận yêu cầu',
    kit: 'Ghi nhận nhu cầu qua điện thoại, form hoặc gặp trực tiếp; hẹn lịch trao đổi.',
    client: 'Một đầu mối liên hệ cố định cho toàn bộ yêu cầu.',
  },
  {
    key: 'discover',
    en: 'Discover',
    title: 'Khảo sát và phân tích',
    kit: 'Khảo sát hiện trạng, làm rõ vấn đề, mục tiêu, ràng buộc về ngân sách và thời gian.',
    client: 'Biên bản khảo sát và danh sách vấn đề cần giải quyết.',
  },
  {
    key: 'propose',
    en: 'Propose',
    title: 'Đề xuất giải pháp',
    kit: 'Đưa ra phương án, so sánh các lựa chọn, kèm báo giá và tiến độ dự kiến.',
    client: 'Đề xuất giải pháp và báo giá để đơn vị xem xét, quyết định.',
  },
  {
    key: 'organize',
    en: 'Organize',
    title: 'Tổ chức nguồn lực và đối tác',
    kit: 'Phân công nhân sự KIT, huy động chuyên gia và đối tác chuyên môn cho từng hạng mục.',
    client: 'Kế hoạch triển khai: ai làm gì, khi nào xong.',
  },
  {
    key: 'deliver',
    en: 'Deliver',
    title: 'Triển khai và nghiệm thu',
    kit: 'Thực hiện, quản lý tiến độ và chất lượng, kiểm thử cùng đơn vị trước khi bàn giao.',
    client: 'Sản phẩm, tài liệu hướng dẫn và biên bản nghiệm thu.',
  },
  {
    key: 'support',
    en: 'Support',
    title: 'Bảo hành, bảo trì và hỗ trợ',
    kit: 'Tiếp nhận sự cố, bảo hành theo cam kết, bảo trì định kỳ nếu đơn vị có nhu cầu.',
    client: 'Cam kết hỗ trợ sau bàn giao, ghi trong hợp đồng.',
  },
];

/** Các loại yêu cầu trên /vi/yeu-cau/ (Master Requirement, mục IX). */
export const requestTypes = [
  { key: 'tu-van', label: 'Yêu cầu tư vấn', title: 'Yêu cầu tư vấn', intro: 'Mô tả ngắn nhu cầu, KIT sẽ liên hệ lại để trao đổi.', orgRequired: false },
  { key: 'bao-gia', label: 'Nhận báo giá', title: 'Yêu cầu báo giá dịch vụ', intro: 'Cho KIT biết hạng mục, số lượng hoặc phạm vi cần báo giá.', orgRequired: true },
  { key: 'khao-sat', label: 'Đăng ký khảo sát', title: 'Đăng ký khảo sát CNTT', intro: 'KIT hẹn lịch khảo sát hiện trạng tại đơn vị.', orgRequired: true },
  { key: 'du-an', label: 'Gửi yêu cầu dự án', title: 'Gửi yêu cầu dự án', intro: 'Mô tả mục tiêu, phạm vi và thời gian mong muốn của dự án.', orgRequired: true },
  { key: 'hop-tac', label: 'Đăng ký hợp tác', title: 'Đăng ký hợp tác đối tác', intro: 'Dành cho đơn vị triển khai, chuyên gia và đối tác thương mại muốn hợp tác với KIT.', orgRequired: true },
] as const;

export const budgetOptions = [
  'Chưa xác định',
  'Dưới 20 triệu đồng',
  '20 – 50 triệu đồng',
  '50 – 200 triệu đồng',
  '200 triệu – 1 tỷ đồng',
  'Trên 1 tỷ đồng',
];
