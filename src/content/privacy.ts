import type { Locale } from '../i18n';

/**
 * Personal data protection policy for kittech.vn forms.
 * Data flow described here must match the code:
 *  - forms post to /api/lien-he/ (workers/leads.mjs): saved in Cloudflare D1, then a
 *    notification email goes through Cloudflare Email Routing to the Worker secret LEAD_TO;
 *  - D1 rows are deleted 24 months after submission (daily cron);
 *  - the site runs on Cloudflare (Workers, Web Analytics, a daily page-view counter);
 *  - an exact page-view counter (src/components/DemLuotXem.astro → workers/dem-luot-xem.mjs, D1 kittech-dem):
 *    sends only the page path and a "first visit today" flag; localStorage keys kt-dem-ngay / kt-dem-tat; no cookie, no IP;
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
    'Bản nháp — nội dung có thể thay đổi trước khi áp dụng chính thức.',
  versionLabel: 'Phiên bản nội dung đồng ý',
  dateLabel: 'Ngày áp dụng',
  sections: [
    {
      heading: '1. Căn cứ và phạm vi',
      paragraphs: [
        'Chính sách này áp dụng cho dữ liệu cá nhân bạn gửi qua các form trên website kittech.vn và demo.kittech.vn (form liên hệ, form đăng ký demo, form nhận báo giá). Chính sách được xây dựng theo Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15 và Nghị định 356/2025/NĐ-CP.',
      ],
    },
    {
      heading: '2. Bên kiểm soát và xử lý dữ liệu',
      items: [
        'Tên doanh nghiệp: Công ty TNHH Truyền thông và Công nghệ KIT (KIT Technology).',
        'Mã số thuế: 4601239671.',
        'Địa chỉ: KĐT Hồ Xương Rồng, phường Phan Đình Phùng, tỉnh Thái Nguyên.',
        'Liên hệ về dữ liệu cá nhân: email contact@kittech.vn, điện thoại 0984.660.399.',
        'Người phụ trách bảo vệ dữ liệu cá nhân: ông Nguyễn Hùng Khiêm, Giám đốc.',
      ],
    },
    {
      heading: '3. Dữ liệu chúng tôi thu thập',
      items: [
        'Dữ liệu bạn nhập vào form: họ tên, số điện thoại, email (không bắt buộc), nội dung yêu cầu; với form gửi yêu cầu còn có tên đơn vị, nhóm nhu cầu, ngân sách dự kiến, tỉnh/thành và đường dẫn tài liệu bạn chọn chia sẻ (các ô này không bắt buộc, trừ tên đơn vị ở một số loại yêu cầu).',
        'Bằng chứng đồng ý: thời điểm bạn bấm gửi và phiên bản nội dung đồng ý bạn đã đọc.',
        'Khi bạn gửi form, hệ thống lưu thêm trang bạn gửi, loại trình duyệt và một mã băm một chiều của địa chỉ IP (không lưu địa chỉ IP gốc) để chống gửi lặp và thư rác.',
        'Dữ liệu kỹ thuật do hạ tầng xử lý khi bạn truy cập: địa chỉ IP, loại trình duyệt, trang đã xem. Website dùng Cloudflare Web Analytics và bộ đếm lượt xem của riêng KIT. Bộ đếm của KIT chỉ nhận đường dẫn trang bạn xem và cho biết đây có phải lần đầu trình duyệt vào website trong ngày; nó chỉ lưu số lượt cộng dồn theo ngày và theo trang, không lưu địa chỉ IP, loại trình duyệt hay cookie. Để không đếm trùng trong ngày, trình duyệt của bạn giữ ngày truy cập gần nhất trong bộ nhớ của trình duyệt (localStorage, khóa kt-dem-ngay); bạn có thể xóa bằng cách xóa dữ liệu trang web trong trình duyệt.',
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
        'Cloudflare: hạ tầng của website. Form được nhận bởi Cloudflare Workers, lưu trong cơ sở dữ liệu Cloudflare D1 và gửi email thông báo qua Cloudflare Email Routing. Cloudflare cũng cung cấp thống kê truy cập. Máy chủ của Cloudflare đặt ở nhiều quốc gia, nên dữ liệu có thể được xử lý ngoài Việt Nam.',
        'Google: phông chữ (Google Fonts) trên mọi trang và bản đồ (Google Maps) trên trang Liên hệ. Khi trang tải các thành phần này, trình duyệt của bạn gửi địa chỉ IP tới Google.',
        'Google Gmail: email thông báo và thư gửi tới contact@kittech.vn được chuyển tới hộp thư Gmail do Giám đốc quản lý. Máy chủ của Google đặt ở nước ngoài.',
      ],
    },
    {
      heading: '6. Thời hạn lưu trữ',
      paragraphs: [
        'Bản ghi trong cơ sở dữ liệu của website tự động bị xóa sau 24 tháng kể từ ngày gửi. Email thông báo trong hộp thư được lưu không quá 24 tháng kể từ lần trao đổi cuối rồi xóa. Trường hợp pháp luật yêu cầu lưu lâu hơn, hoặc bạn đã trở thành khách hàng theo hợp đồng, dữ liệu được lưu theo yêu cầu đó.',
      ],
    },
    {
      heading: '7. Ai được xem dữ liệu',
      paragraphs: [
        'Chỉ Ban Giám đốc KIT Technology được xem dữ liệu gửi qua form.',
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
        'Để thực hiện các quyền này, gửi email tới contact@kittech.vn hoặc gọi 0984.660.399, ghi rõ họ tên, số điện thoại đã dùng khi gửi form và yêu cầu của bạn. Chúng tôi xử lý yêu cầu chậm nhất trong 20 ngày kể từ khi nhận đủ thông tin; trường hợp cần bên xử lý dữ liệu thực hiện thì chậm nhất 30 ngày, theo Nghị định 356/2025/NĐ-CP.',
      ],
    },
    {
      heading: '9. Biện pháp bảo vệ',
      paragraphs: [
        'Website dùng kết nối mã hóa HTTPS. Hộp thư nhận yêu cầu và tài khoản quản trị chỉ cấp cho Ban Giám đốc và được bật xác thực hai lớp.',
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
    'Draft — the content may change before it takes effect. The Vietnamese version prevails.',
  versionLabel: 'Consent wording version',
  dateLabel: 'Effective date',
  sections: [
    {
      heading: '1. Legal basis and scope',
      paragraphs: [
        'This policy covers personal data you send through forms on kittech.vn and demo.kittech.vn (contact form, demo request form, quote request form). It follows Vietnam’s Law on Personal Data Protection No. 91/2025/QH15 and Decree 356/2025/ND-CP.',
      ],
    },
    {
      heading: '2. Data controller',
      items: [
        'Company name: Công ty TNHH Truyền thông và Công nghệ KIT (KIT Technology).',
        'Tax code: 4601239671.',
        'Address: Ho Xuong Rong Urban Area, Phan Dinh Phung Ward, Thai Nguyen Province, Vietnam.',
        'Data protection contact: contact@kittech.vn, +84 984 660 399.',
        'Person responsible for data protection: Mr Nguyen Hung Khiem, Director.',
      ],
    },
    {
      heading: '3. Data we collect',
      items: [
        'What you type into the form: name, phone number, email (optional), message; the request form also asks for organisation name, type of need, expected budget, province and a link to documents you choose to share (optional, except organisation name for some request types).',
        'Proof of consent: the time you submitted and the version of the consent wording you agreed to.',
        'When you submit a form we also store the page you used, your browser type and a one-way hash of your IP address (not the IP address itself) to prevent duplicate submissions and spam.',
        'Technical data handled by our infrastructure when you visit: IP address, browser type, pages viewed. The site uses Cloudflare Web Analytics and KIT’s own page-view counter. KIT’s counter receives only the path of the page you view and whether this is the browser’s first visit to the site that day; it stores only running totals per day and per page, with no IP address, browser type or cookie. To avoid counting you twice in a day, your browser keeps the date of your last visit in its local storage (localStorage, key kt-dem-ngay); you can remove it by clearing site data in your browser.',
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
        'Cloudflare: the website infrastructure. Forms are received by Cloudflare Workers, stored in a Cloudflare D1 database and a notification is emailed through Cloudflare Email Routing. Cloudflare also provides traffic statistics. Its servers are in many countries, so data may be processed outside Vietnam.',
        'Google: fonts (Google Fonts) on every page and a map (Google Maps) on the Contact page. Loading these sends your IP address to Google.',
        'Google Gmail: notification emails and mail sent to contact@kittech.vn are forwarded to a Gmail mailbox managed by the Director. Google’s servers are outside Vietnam.',
      ],
    },
    {
      heading: '6. Retention',
      paragraphs: [
        'Records in the website database are deleted automatically 24 months after submission. Notification emails are kept for no more than 24 months after the last exchange, then deleted. Where the law requires longer retention, or you become a customer under contract, data is kept as required.',
      ],
    },
    {
      heading: '7. Who can see the data',
      paragraphs: [
        'Only the Board of Directors of KIT Technology can see data sent through the forms.',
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
        'Email contact@kittech.vn or call +84 984 660 399 with your name, the phone number you used in the form and your request. We handle your request within 20 days of receiving complete information, or within 30 days where a processor must act, as set out in Decree 356/2025/ND-CP.',
      ],
    },
    {
      heading: '9. Security',
      paragraphs: [
        'The site uses encrypted HTTPS connections. The mailbox that receives requests and the admin accounts are given only to the Board of Directors and use two-factor authentication.',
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
