import type { Locale } from '../i18n';

/**
 * Personal data protection policy for kittech.vn forms.
 * DRAFT — every "[KIT xác nhận]" / "[KIT to confirm]" must be filled by KIT before
 * PRIVACY_POLICY_DRAFT (src/lib/consent.ts) is set to false.
 * Only facts that can be checked in this repo are stated as facts:
 *  - forms post to formsubmit.co, which emails contact@kittech.vn;
 *  - the site runs on Cloudflare (Workers, Web Analytics, a daily page-view counter);
 *  - pages load Google Fonts; the contact page embeds a Google Maps iframe.
 */

export type PolicySection = {
  heading: string;
  paragraphs?: string[];
  items?: string[];
};

export type PolicyContent = {
  title: string;
  description: string;
  draftNotice: string;
  versionLabel: string;
  dateLabel: string;
  sections: PolicySection[];
};

const vi: PolicyContent = {
  title: 'Chính sách bảo vệ dữ liệu cá nhân',
  description:
    'Cách KIT Technology thu thập, sử dụng, lưu trữ và bảo vệ dữ liệu cá nhân bạn gửi qua các form trên kittech.vn.',
  draftNotice:
    'Bản nháp — đang chờ KIT Technology xác nhận các mục đánh dấu [KIT xác nhận]. Nội dung có thể thay đổi trước khi áp dụng chính thức.',
  versionLabel: 'Phiên bản nội dung đồng ý',
  dateLabel: 'Ngày áp dụng',
  sections: [
    {
      heading: '1. Căn cứ và phạm vi',
      paragraphs: [
        'Chính sách này áp dụng cho dữ liệu cá nhân bạn gửi qua các form trên website kittech.vn (form liên hệ, form đăng ký demo). Chính sách được xây dựng theo Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15 và Nghị định 356/2025/NĐ-CP.',
      ],
    },
    {
      heading: '2. Bên kiểm soát và xử lý dữ liệu',
      items: [
        'Tên doanh nghiệp: [KIT xác nhận tên đúng theo Giấy chứng nhận đăng ký doanh nghiệp].',
        'Mã số thuế: 4601239671.',
        'Địa chỉ: KĐT Hồ Xương Rồng, phường Phan Đình Phùng, tỉnh Thái Nguyên.',
        'Liên hệ về dữ liệu cá nhân: email contact@kittech.vn, điện thoại 0984.660.399.',
        'Người hoặc bộ phận phụ trách bảo vệ dữ liệu cá nhân: [KIT xác nhận].',
      ],
    },
    {
      heading: '3. Dữ liệu chúng tôi thu thập',
      items: [
        'Dữ liệu bạn nhập vào form: họ tên, số điện thoại, email (không bắt buộc), nội dung yêu cầu.',
        'Bằng chứng đồng ý: thời điểm bạn bấm gửi và phiên bản nội dung đồng ý bạn đã đọc.',
        'Dữ liệu kỹ thuật do hạ tầng xử lý khi bạn truy cập: địa chỉ IP, loại trình duyệt, trang đã xem. Website dùng Cloudflare Web Analytics và một bộ đếm tổng số lượt xem theo ngày; bộ đếm này không lưu dữ liệu nhận diện từng người.',
      ],
      paragraphs: [
        'Website không yêu cầu bạn cung cấp dữ liệu cá nhân nhạy cảm. Vui lòng không gửi dữ liệu sức khỏe, tài chính hoặc giấy tờ tùy thân qua form.',
      ],
    },
    {
      heading: '4. Mục đích xử lý',
      items: [
        'Liên hệ lại và trả lời yêu cầu tư vấn, báo giá, đăng ký demo hoặc hợp tác mà bạn gửi.',
        'Lưu lại lịch sử trao đổi để phục vụ chính yêu cầu đó.',
      ],
      paragraphs: [
        'Chúng tôi không dùng dữ liệu này để gửi quảng cáo, không bán và không chia sẻ cho bên khác ngoài các bên xử lý nêu ở mục 5, trừ khi có sự đồng ý riêng của bạn hoặc theo yêu cầu của cơ quan nhà nước có thẩm quyền.',
      ],
    },
    {
      heading: '5. Bên thứ ba tham gia xử lý và chuyển dữ liệu ra nước ngoài',
      items: [
        'formsubmit.co: dịch vụ chuyển nội dung form thành email gửi tới contact@kittech.vn. Dữ liệu form đi qua máy chủ của dịch vụ này ở nước ngoài. [KIT xác nhận: quốc gia đặt máy chủ, điều khoản xử lý dữ liệu của formsubmit.co].',
        'Cloudflare: hạ tầng lưu trữ và phân phối website, thống kê truy cập. Máy chủ ở nhiều quốc gia.',
        'Google: phông chữ (Google Fonts) trên mọi trang và bản đồ (Google Maps) trên trang Liên hệ. Khi trang tải các thành phần này, trình duyệt của bạn gửi địa chỉ IP tới Google.',
        'Nhà cung cấp hộp thư contact@kittech.vn: [KIT xác nhận].',
        'Hồ sơ đánh giá tác động xử lý dữ liệu và chuyển dữ liệu ra nước ngoài theo quy định: [KIT xác nhận].',
      ],
    },
    {
      heading: '6. Thời hạn lưu trữ',
      paragraphs: [
        'Dữ liệu gửi qua form được lưu trong [KIT xác nhận — đề xuất 24 tháng] kể từ lần trao đổi cuối, sau đó được xóa hoặc ẩn danh, trừ trường hợp pháp luật yêu cầu lưu lâu hơn hoặc bạn đã trở thành khách hàng theo hợp đồng.',
      ],
    },
    {
      heading: '7. Ai được xem dữ liệu',
      paragraphs: [
        'Chỉ những người được KIT Technology giao nhiệm vụ trả lời yêu cầu mới được xem dữ liệu: [KIT xác nhận danh sách vai trò, ví dụ: ban giám đốc, nhân viên kinh doanh phụ trách].',
      ],
    },
    {
      heading: '8. Quyền của bạn và cách yêu cầu',
      items: [
        'Được biết về việc xử lý dữ liệu của mình.',
        'Đồng ý hoặc không đồng ý; rút lại sự đồng ý bất cứ lúc nào. Việc rút lại không ảnh hưởng tới việc xử lý đã thực hiện trước đó.',
        'Xem, chỉnh sửa, yêu cầu xóa, hạn chế xử lý hoặc phản đối xử lý dữ liệu.',
        'Khiếu nại, tố cáo theo quy định của pháp luật.',
      ],
      paragraphs: [
        'Để thực hiện các quyền này, gửi email tới contact@kittech.vn hoặc gọi 0984.660.399, ghi rõ họ tên, số điện thoại đã dùng khi gửi form và yêu cầu của bạn. Chúng tôi phản hồi trong [KIT xác nhận — theo thời hạn luật định].',
      ],
    },
    {
      heading: '9. Biện pháp bảo vệ',
      paragraphs: [
        'Website dùng kết nối mã hóa HTTPS. Hộp thư và tài khoản quản trị chỉ cấp cho người có nhiệm vụ. [KIT xác nhận các biện pháp nội bộ khác, ví dụ: xác thực hai lớp cho hộp thư].',
      ],
    },
    {
      heading: '10. Thay đổi chính sách',
      paragraphs: [
        'Khi nội dung đồng ý hoặc chính sách thay đổi, chúng tôi cập nhật số phiên bản trên trang này. Mỗi yêu cầu gửi qua form đều ghi kèm phiên bản bạn đã đồng ý.',
      ],
    },
  ],
};

const en: PolicyContent = {
  title: 'Personal Data Protection Policy',
  description:
    'How KIT Technology collects, uses, stores and protects the personal data you send through forms on kittech.vn.',
  draftNotice:
    'Draft — awaiting confirmation by KIT Technology of the items marked [KIT to confirm]. The content may change before it takes effect. The Vietnamese version prevails.',
  versionLabel: 'Consent wording version',
  dateLabel: 'Effective date',
  sections: [
    {
      heading: '1. Legal basis and scope',
      paragraphs: [
        'This policy covers personal data you send through forms on kittech.vn (contact form, demo request form). It follows Vietnam’s Law on Personal Data Protection No. 91/2025/QH15 and Decree 356/2025/ND-CP.',
      ],
    },
    {
      heading: '2. Data controller',
      items: [
        'Company name: [KIT to confirm the exact registered name].',
        'Tax code: 4601239671.',
        'Address: Ho Xuong Rong Urban Area, Phan Dinh Phung Ward, Thai Nguyen Province, Vietnam.',
        'Data protection contact: contact@kittech.vn, +84 984 660 399.',
        'Person or team responsible for data protection: [KIT to confirm].',
      ],
    },
    {
      heading: '3. Data we collect',
      items: [
        'What you type into the form: name, phone number, email (optional), message.',
        'Proof of consent: the time you submitted and the version of the consent wording you agreed to.',
        'Technical data handled by our infrastructure when you visit: IP address, browser type, pages viewed. The site uses Cloudflare Web Analytics and a daily total page-view counter that does not identify individuals.',
      ],
      paragraphs: [
        'Please do not send sensitive data (health, financial or identity documents) through the forms.',
      ],
    },
    {
      heading: '4. Purpose',
      items: [
        'To contact you and answer the consultation, quotation, demo or partnership request you sent.',
        'To keep the history of that conversation for the same request.',
      ],
      paragraphs: [
        'We do not use this data for advertising, do not sell it, and do not share it beyond the processors listed in section 5, unless you give separate consent or a competent authority requires it.',
      ],
    },
    {
      heading: '5. Third-party processors and transfers abroad',
      items: [
        'formsubmit.co: turns form content into an email sent to contact@kittech.vn. Form data passes through this service’s servers outside Vietnam. [KIT to confirm: server location and formsubmit.co data processing terms].',
        'Cloudflare: website hosting, delivery and traffic statistics, with servers in many countries.',
        'Google: fonts (Google Fonts) on every page and a map (Google Maps) on the Contact page. Loading these sends your IP address to Google.',
        'Provider of the contact@kittech.vn mailbox: [KIT to confirm].',
        'Impact assessment for processing and cross-border transfer as required by law: [KIT to confirm].',
      ],
    },
    {
      heading: '6. Retention',
      paragraphs: [
        'Form data is kept for [KIT to confirm — proposed 24 months] after the last exchange, then deleted or anonymised, unless the law requires longer retention or you become a customer under contract.',
      ],
    },
    {
      heading: '7. Who can see the data',
      paragraphs: [
        'Only people at KIT Technology assigned to answer your request: [KIT to confirm the roles].',
      ],
    },
    {
      heading: '8. Your rights and how to use them',
      items: [
        'To be informed about the processing of your data.',
        'To give or refuse consent, and to withdraw it at any time. Withdrawal does not affect processing already carried out.',
        'To access, correct, request deletion of, restrict or object to the processing of your data.',
        'To lodge complaints as provided by law.',
      ],
      paragraphs: [
        'Email contact@kittech.vn or call +84 984 660 399 with your name, the phone number you used in the form and your request. We reply within [KIT to confirm — the statutory time limit].',
      ],
    },
    {
      heading: '9. Security',
      paragraphs: [
        'The site uses encrypted HTTPS connections. Mailbox and admin accounts are given only to people who need them. [KIT to confirm other internal measures, e.g. two-factor authentication on the mailbox].',
      ],
    },
    {
      heading: '10. Changes',
      paragraphs: [
        'When the consent wording or this policy changes, we update the version number on this page. Every form submission records the version you agreed to.',
      ],
    },
  ],
};

export function getPrivacyPolicy(locale: Locale): PolicyContent {
  return locale === 'vi' ? vi : en;
}
