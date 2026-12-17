/**
 * Nội dung địa phương cho các trang dịch vụ (SEO "dịch vụ + Thái Nguyên").
 * 'ha-tang-thiet-bi', 'dien-nhe-he-thong-thong-minh': tạm ẩn 17/12/2026, giữ nguyên để mở lại.
 *
 * Quy ước:
 * - Chỉ ghi điều đã được xác nhận (Ban Giám đốc, 16/12/2026):
 *   phục vụ và khảo sát tận nơi trên toàn tỉnh Thái Nguyên, gồm cả vùng Bắc Kạn cũ;
 *   khảo sát tận nơi miễn phí nếu đơn vị ký hợp đồng triển khai với KIT; trường hợp khác KIT báo chi phí
 *   trước khi đi, đơn vị đồng ý mới khảo sát (câu chốt ngày 16/12/2026, dùng đúng nguyên văn);
 *   KHÔNG ghi con số thời gian có mặt (ghi theo hợp đồng của từng đơn vị);
 *   chưa nêu tên dự án, khách hàng (chờ danh sách đã được đồng ý).
 * - Mỗi trang một đoạn viết riêng cho dịch vụ đó. Không chép một đoạn chung cho mọi trang.
 * - Từ khóa chính của từng trang nằm ở `keyword` trong services.ts; mỗi từ khóa chỉ một trang.
 */
import type { ServiceFaq } from './services';

/** Dữ kiện chung, hiện thành một dải ngắn trên mỗi trang (không phải đoạn văn). */
export const SERVICE_AREA = {
  area: 'Toàn tỉnh Thái Nguyên, gồm cả các xã, phường thuộc Bắc Kạn cũ',
  survey: 'Miễn phí nếu đơn vị ký hợp đồng triển khai với KIT. Trường hợp khác, KIT báo chi phí trước khi đi, đơn vị đồng ý mới khảo sát.',
  office: 'KĐT Hồ Xương Rồng, phường Phan Đình Phùng, tỉnh Thái Nguyên',
};

/** Dòng "Khảo sát tận nơi" cho ba trang tư vấn dự án (lập dự án, giám sát, kiểm thử): không có hợp đồng triển khai đi kèm. */
const SURVEY_NOTE_TU_VAN_DU_AN = 'KIT báo chi phí khảo sát (nếu có) trước khi đi, đơn vị đồng ý mới thực hiện.';

export type ServiceLocal = {
  /** H2 của khối địa phương. */
  title: string;
  /** 2–3 câu, riêng cho dịch vụ này. */
  body: string;
  /** Khi khảo sát tận nơi, KIT xem gì (riêng cho dịch vụ). */
  survey: string[];
  /** Ghi đè dòng "Khảo sát tận nơi" của dải dữ kiện. Bỏ trống thì dùng SERVICE_AREA.survey. */
  surveyNote?: string;
  /** Hỏi đáp riêng cho đơn vị trong tỉnh; đứng đầu mục Câu hỏi thường gặp. */
  faq: ServiceFaq[];
};

export const serviceLocal: Record<string, ServiceLocal> = {
  'tu-van-chuyen-doi-so': {
    title: 'Chuyển đổi số sau khi sắp xếp đơn vị hành chính',
    body: 'Sau khi sắp xếp đơn vị hành chính từ ngày 1/7/2025, nhiều cơ quan và doanh nghiệp trong tỉnh phải cập nhật địa chỉ, hóa đơn, dữ liệu khách hàng và cách phối hợp giữa các bộ phận. Đây là lúc nên nhìn lại toàn bộ cách đơn vị đang làm việc, thay vì mua thêm từng phần mềm lẻ. KIT đến tận trụ sở để khảo sát, rồi mới đề xuất lộ trình.',
    survey: [
      'Gặp lãnh đạo và từng bộ phận, ghi lại việc nào đang chạy bằng giấy, Excel hay nhóm Zalo.',
      'Kiểm tra phần mềm, máy tính, mạng đang dùng; ghi rõ phần giữ được và phần cần thay.',
      'Với cơ quan nhà nước: đối chiếu với kế hoạch chuyển đổi số của tỉnh và của ngành để lộ trình không đi lệch.',
      'Gửi báo cáo khảo sát và lộ trình theo từng giai đoạn, có ước tính chi phí để trình duyệt.',
    ],
    faq: [
      {
        q: 'Cơ quan ở các xã vùng Bắc Kạn cũ có được khảo sát tận nơi không?',
        a: 'Có. KIT nhận khảo sát tận nơi trên toàn tỉnh Thái Nguyên, gồm cả các xã, phường thuộc Bắc Kạn cũ. Lịch đi được hẹn trước để gặp đủ người cần trao đổi.',
      },
      {
        q: 'Khảo sát tận nơi có mất phí không?',
        a: 'Khảo sát tận nơi: miễn phí nếu đơn vị ký hợp đồng triển khai với KIT. Trường hợp khác, KIT báo chi phí trước khi đi, đơn vị đồng ý mới khảo sát. Khi hẹn lịch, KIT trao đổi rõ phạm vi khảo sát với đơn vị.',
      },
    ],
  },

  'phan-mem-ung-dung': {
    title: 'Làm phần mềm với người ở ngay trong tỉnh',
    body: 'Làm với một công ty phần mềm ở ngay Thái Nguyên thì việc ngồi cùng người dùng để chốt từng màn hình, chạy thử tại chỗ và hướng dẫn sau bàn giao đều không phải chờ người từ xa về. KIT tự viết và vận hành Novixa, phần mềm đang được nhà thuốc dùng hằng ngày, nên quen cả phần viết lẫn phần vận hành sau bàn giao: phân quyền, báo cáo, sao lưu, cập nhật.',
    survey: [
      'Ngồi với người làm việc trực tiếp để ghi lại quy trình thật, biểu mẫu và báo cáo đang dùng.',
      'Xem phần mềm và file Excel hiện có, quyết định giữ, nối thêm hay thay thế.',
      'Chốt phạm vi bản đầu tiên đủ dùng, các phần làm sau ghi thành giai đoạn riêng.',
      'Báo giá theo từng phần việc, kèm lịch chạy thử tại đơn vị.',
    ],
    faq: [
      {
        q: 'Phần mềm viết xong, ai hỗ trợ khi nhân viên trong tỉnh dùng không được?',
        a: 'KIT hướng dẫn trực tiếp tại đơn vị khi bàn giao, và hỗ trợ qua điện thoại, điều khiển từ xa hoặc đến tận nơi theo hợp đồng bảo trì phần mềm.',
      },
      {
        q: 'Đơn vị nhỏ ở Thái Nguyên có nên viết phần mềm riêng không?',
        a: 'Không phải lúc nào cũng nên. Nếu đã có phần mềm đóng gói dùng tốt, KIT sẽ nói thẳng và giúp cấu hình phần mềm đó. Viết riêng chỉ đáng khi quy trình của đơn vị khác hẳn phần mềm có sẵn.',
      },
    ],
  },

  'ha-tang-thiet-bi': {
    title: 'Khảo sát mạng tại chỗ trước khi báo giá',
    body: 'Mạng văn phòng ổn định hay không phụ thuộc nhiều vào thực tế từng tòa nhà: tường dày, nhiều tầng, kho xưởng tách khỏi văn phòng, đường truyền của nhà mạng đi vào ở đâu. Vì vậy KIT khảo sát tại chỗ, đo sóng Wi-Fi từng phòng rồi mới vẽ sơ đồ và báo giá thiết bị.',
    survey: [
      'Đi từng phòng, đo sóng Wi-Fi và ghi lại chỗ mạng yếu, chỗ cần cắm dây.',
      'Xem tủ mạng, modem của nhà mạng, đường dây hiện có và chỗ đặt máy chủ hoặc NAS.',
      'Đếm số máy tính, máy in, camera, điện thoại dùng mạng để chọn thiết bị đủ tải.',
      'Vẽ sơ đồ mạng và báo giá thiết bị, thi công; chia giai đoạn nếu đơn vị cần làm dần.',
    ],
    faq: [
      {
        q: 'Văn phòng và nhà xưởng ở hai nơi khác nhau trong tỉnh có nối mạng chung được không?',
        a: 'Được. KIT khảo sát cả hai điểm, rồi đề xuất cách nối an toàn qua Internet (VPN) để dùng chung phần mềm và dữ liệu.',
      },
      {
        q: 'Thi công mạng có phải dừng làm việc không?',
        a: 'KIT lên lịch thi công ngoài giờ hoặc chia theo từng khu vực, để văn phòng vẫn làm việc được trong lúc lắp đặt.',
      },
    ],
  },

  // Bản cũ (có máy chủ, NAS đặt tại văn phòng): services-archive.ts, CLOUD_LOCAL_V1.
  'cloud-may-chu': {
    title: 'Máy chủ thuê ngoài, tài khoản đứng tên đơn vị',
    body: 'Nhiều đơn vị trong tỉnh có website, email, phần mềm chạy trên máy chủ thuê ở nhiều nơi, mỗi thứ do một người đăng ký. Khi người đó nghỉ, không ai biết mật khẩu hay ngày hết hạn. KIT gom lại thành một danh sách, chuyển tài khoản gốc về đứng tên đơn vị, rồi theo dõi, sao lưu và cập nhật theo lịch.',
    survey: [
      'Liệt kê tên miền, hosting, VPS, email đang dùng, nhà cung cấp và ngày hết hạn.',
      'Xem tài khoản quản trị đang đứng tên ai, ai đang giữ mật khẩu.',
      'Xem dữ liệu đang được sao lưu ở đâu, bao lâu một lần và đã từng thử khôi phục chưa.',
      'Đề xuất cách vận hành và chi phí hằng tháng, hằng năm cho từng hệ thống.',
    ],
    faq: [
      {
        q: 'Máy chủ thuê ngoài gặp sự cố hoặc mất dữ liệu thì sao?',
        a: 'Nếu đã có bản sao lưu đặt ở nơi khác máy chủ chính, KIT khôi phục lên máy chủ mới. Vì vậy việc đầu tiên khi nhận quản trị là lập sao lưu và thử khôi phục, trước khi có sự cố.',
      },
      {
        q: 'Có cần thuê máy chủ ở nước ngoài không?',
        a: 'Không bắt buộc. Đơn vị có thể thuê máy chủ đặt tại Việt Nam. KIT đề xuất nơi đặt theo loại dữ liệu, yêu cầu của ngành và chi phí, và để tài khoản gốc đứng tên đơn vị.',
      },
    ],
  },

  'ai-tu-dong-hoa': {
    title: 'Bắt đầu AI từ một việc cụ thể của đơn vị',
    body: 'Với doanh nghiệp vừa và nhỏ trong tỉnh, AI có ích nhất ở những việc lặp lại hằng ngày: nhập chứng từ, trả lời tin nhắn khách, tổng hợp báo cáo. KIT đến làm việc tại đơn vị để chọn đúng một việc như vậy, chạy thử trên dữ liệu của chính đơn vị, rồi mới tính mở rộng.',
    survey: [
      'Ngồi với bộ phận đang làm việc lặp lại nhiều nhất, đo xem mỗi tuần mất bao nhiêu giờ.',
      'Xem dữ liệu nào được phép đưa vào AI, dữ liệu nào phải giữ trong nội bộ.',
      'Chọn một việc để chạy thử, có người kiểm tra kết quả trước khi dùng thật.',
      'Báo cáo kết quả chạy thử và chi phí dùng AI hằng tháng trước khi triển khai rộng.',
    ],
    faq: [
      {
        q: 'Dữ liệu của doanh nghiệp có bị gửi ra ngoài khi dùng AI không?',
        a: 'Tùy cách triển khai. KIT nói rõ dữ liệu nào đi qua dịch vụ AI bên ngoài, và đề xuất cách che bớt hoặc giữ nội bộ với dữ liệu nhạy cảm, trước khi đơn vị quyết định.',
      },
      {
        q: 'Nhân viên không rành công nghệ có dùng được không?',
        a: 'Được, nếu trợ lý AI gắn vào đúng công cụ nhân viên đang dùng. KIT hướng dẫn tại đơn vị và để một người trong đơn vị làm đầu mối hỏi đáp.',
      },
    ],
  },

  'so-hoa-du-lieu': {
    title: 'Số hóa hồ sơ cho cơ quan, doanh nghiệp trong tỉnh',
    body: 'Tỉnh Thái Nguyên đang đẩy mạnh số hóa và làm sạch dữ liệu ở các sở, ngành và xã, phường. Doanh nghiệp, trường học, bệnh viện cũng có kho hồ sơ giấy cần tra cứu nhanh hơn. KIT khảo sát kho hồ sơ tại chỗ, thống nhất cách đặt tên và trường dữ liệu cần nhập, rồi mới scan, để tài liệu số tìm lại được chứ không chỉ là ảnh chụp.',
    survey: [
      'Xem kho hồ sơ: loại giấy tờ, khổ giấy, tình trạng giấy, số lượng ước tính theo mét giá hoặc theo hộp.',
      'Thống nhất cách đặt tên file, cây thư mục và các trường cần nhập để tra cứu (số hiệu, ngày, người ký...).',
      'Thống nhất nơi scan: tại đơn vị với hồ sơ không được mang ra ngoài, và cách giao nhận, bàn giao lại hồ sơ gốc.',
      'Báo giá theo số trang và theo phần nhập dữ liệu, kèm mẫu thử trên một hộp hồ sơ.',
    ],
    faq: [
      {
        q: 'Hồ sơ không được mang ra khỏi cơ quan thì số hóa thế nào?',
        a: 'KIT bố trí scan ngay tại đơn vị, trong phòng do đơn vị chỉ định. Hồ sơ không rời khỏi cơ quan, file số bàn giao trực tiếp cho đơn vị. KIT không nhận tài liệu thuộc danh mục bí mật nhà nước; loại này đơn vị thực hiện theo quy định riêng.',
      },
      {
        q: 'Số hóa xong thì tìm tài liệu bằng cách nào?',
        a: 'Mỗi tài liệu có tên file và các trường đã nhập (số hiệu, ngày, loại hồ sơ...). Đơn vị tìm theo các trường đó, hoặc KIT dựng cơ sở dữ liệu tra cứu nếu đơn vị cần.',
      },
    ],
  },

  'website-thuong-mai-dien-tu': {
    title: 'Website để khách trong tỉnh tìm thấy đơn vị',
    body: 'Khách ở Thái Nguyên thường tìm trên Google theo kiểu "dịch vụ + Thái Nguyên" trước khi gọi điện. Website cần ghi rõ địa chỉ, khu vực phục vụ, số điện thoại bấm gọi được và có trang riêng cho từng dịch vụ chính. KIT gặp trực tiếp để lấy nội dung, chụp ảnh thật tại đơn vị nếu cần, và hướng dẫn người của đơn vị tự cập nhật.',
    survey: [
      'Trao đổi trực tiếp về khách hàng chính, sản phẩm, dịch vụ và khu vực đơn vị phục vụ.',
      'Kiểm tra website, tên miền, fanpage và hồ sơ Google Maps đang có, ai đang giữ tài khoản.',
      'Lên danh sách trang và từ khóa cho từng trang, để mỗi dịch vụ có một trang riêng.',
      'Báo giá theo số trang và tính năng, kèm lịch làm nội dung và chụp ảnh.',
    ],
    faq: [
      {
        q: 'Website mới có giúp khách ở Thái Nguyên tìm thấy đơn vị trên Google không?',
        a: 'KIT làm đúng các phần kỹ thuật và nội dung để Google hiểu đơn vị làm gì, ở đâu: trang riêng cho từng dịch vụ, địa chỉ, khu vực phục vụ, tốc độ tải. Thứ hạng còn phụ thuộc đối thủ và nội dung đăng sau đó, nên KIT không hứa vị trí cụ thể.',
      },
      {
        q: 'Đã có website do nơi khác làm, KIT có nhận sửa không?',
        a: 'Có. KIT kiểm tra quyền quản trị, mã nguồn và tên miền trước, rồi đề xuất sửa trên nền cũ hay làm lại.',
      },
    ],
  },

  'truyen-thong-noi-dung-so': {
    title: 'Quay tại chính nơi đơn vị làm việc',
    body: 'Video quảng cáo cho đơn vị trong tỉnh thường cần quay tại chính cửa hàng, nhà xưởng, trường học hay vùng chè của đơn vị, để người xem nhận ra nơi quen thuộc. KIT đến khảo sát bối cảnh, viết kịch bản trước, chốt với đơn vị rồi mới quay, dựng và làm bản cắt ngắn cho Facebook, TikTok, YouTube.',
    survey: [
      'Xem bối cảnh quay: ánh sáng, tiếng ồn, giờ nào vắng người, cần xin phép ai.',
      'Thống nhất mục đích video, người xem chính và nơi đăng để chọn độ dài, khung hình.',
      'Viết kịch bản và danh sách cảnh quay để đơn vị duyệt trước ngày quay.',
      'Báo giá theo số ngày quay, số video và số bản cắt ngắn.',
    ],
    faq: [
      {
        q: 'Quay ở các huyện cũ xa trung tâm, vùng Bắc Kạn cũ có được không?',
        a: 'Được. KIT nhận quay trên toàn tỉnh Thái Nguyên. Lịch quay được hẹn trước, có tính thời gian di chuyển trong báo giá.',
      },
      {
        q: 'Người trong video có cần là diễn viên không?',
        a: 'Không bắt buộc. Nhiều video dùng chính nhân viên, chủ cơ sở. KIT viết lời ngắn, dễ nói và hướng dẫn tại chỗ khi quay.',
      },
    ],
  },

  'dien-nhe-he-thong-thong-minh': {
    title: 'Đặt camera đúng chỗ cần nhìn',
    body: 'Camera đặt đúng chỗ quan trọng hơn số lượng camera. KIT đến tận nơi xem từng góc cần quan sát: cổng, quầy thu ngân, kho, lối đi, rồi mới chọn loại camera, đầu ghi và số ngày lưu hình. Mỗi thiết bị được đặt mật khẩu riêng và cập nhật phần mềm trước khi bàn giao.',
    survey: [
      'Đi từng khu vực, đánh dấu góc cần quan sát và điểm mù hiện có.',
      'Xem ánh sáng ban đêm, độ cao lắp, đường đi dây điện, dây mạng.',
      'Thống nhất số ngày cần lưu hình để chọn dung lượng ổ cứng đầu ghi.',
      'Báo giá thiết bị và thi công, kèm sơ đồ vị trí camera để đơn vị duyệt.',
    ],
    faq: [
      {
        q: 'Lắp camera ở nhà xưởng, trang trại xa trung tâm Thái Nguyên được không?',
        a: 'Được. KIT nhận lắp đặt trên toàn tỉnh, gồm cả vùng Bắc Kạn cũ. Nơi không có mạng dây sẽ được khảo sát để chọn cách truyền hình về điện thoại phù hợp.',
      },
      {
        q: 'Camera cũ của đơn vị có dùng lại được không?',
        a: 'KIT kiểm tra từng camera và đầu ghi khi khảo sát. Thiết bị còn tốt và còn cập nhật được thì giữ lại, tránh mua mới không cần thiết.',
      },
    ],
  },

  // Bản cũ (bảo trì máy tính, máy in, ổ cứng): services-archive.ts, BAO_TRI_LOCAL_V1.
  'bao-tri-ho-tro-ky-thuat': {
    title: 'IT Support và bảo trì phần mềm có người ở ngay trong tỉnh',
    body: 'Nhiều đơn vị trong tỉnh đang dùng phần mềm do nơi khác làm, nhà cung cấp ở xa hoặc đã ngừng hỗ trợ. Có hợp đồng bảo trì thì đơn vị có một đầu mối ở Thái Nguyên: sửa lỗi, cập nhật phiên bản, hướng dẫn nhân viên tại chỗ khi cần. Thời gian phản hồi ghi trong hợp đồng của từng đơn vị.',
    survey: [
      'Liệt kê phần mềm đang dùng, phiên bản, ai đang giữ mã nguồn và tài khoản quản trị.',
      'Ghi lại các lỗi, vướng mắc người dùng đang gặp và các yêu cầu chỉnh sửa còn tồn.',
      'Xem phần mềm đang được sao lưu, cập nhật thế nào và ai đang hỗ trợ người dùng.',
      'Đề xuất phạm vi, lịch bảo trì và chi phí, ghi rõ việc nào làm tại chỗ, việc nào làm từ xa.',
    ],
    faq: [
      {
        q: 'Bảo trì phần mềm cho đơn vị ở Thái Nguyên tính chi phí thế nào?',
        a: 'Thường tính theo số phần mềm, phạm vi bảo trì và số lần hỗ trợ tại chỗ mỗi tháng hoặc mỗi quý. Chỉnh sửa lớn ngoài phạm vi được báo giá riêng. KIT báo giá sau khi kiểm tra hiện trạng.',
      },
      {
        q: 'Phần mềm báo lỗi ngoài lịch bảo trì thì sao?',
        a: 'Đơn vị gọi đầu mối của KIT. Việc xử lý được từ xa thì làm ngay; việc cần có mặt thì KIT đến theo thời gian đã ghi trong hợp đồng.',
      },
    ],
  },

  'tu-van-lap-du-an-cntt': {
    surveyNote: SURVEY_NOTE_TU_VAN_DU_AN,
    title: 'Lập dự án cho cơ quan, đơn vị trong tỉnh',
    body: 'Hồ sơ dự án tốt bắt đầu từ việc hiểu đúng đơn vị đang làm việc thế nào. KIT đến trụ sở để khảo sát, ngồi với bộ phận sẽ dùng hệ thống và bộ phận kế hoạch, tài chính, rồi mới viết hồ sơ. Với cơ quan nhà nước, KIT đối chiếu thêm với kế hoạch chuyển đổi số của tỉnh và của ngành để dự án không trùng, không lệch.',
    survey: [
      'Gặp lãnh đạo và bộ phận chủ trì để chốt mục tiêu, phạm vi, nguồn vốn dự kiến.',
      'Xem phần mềm, dữ liệu và quy trình đang dùng; ghi lại phần dùng lại được và phần cần làm mới.',
      'Thu thập văn bản giao nhiệm vụ, kế hoạch của tỉnh, của ngành và các hồ sơ liên quan đã có.',
      'Thống nhất bước hồ sơ cần lập, lịch làm hồ sơ và lịch trình duyệt dự kiến.',
    ],
    faq: [
      {
        q: 'Cơ quan ở xã, phường xa trung tâm có được khảo sát tận nơi không?',
        a: 'Có. KIT khảo sát tận nơi trên toàn tỉnh Thái Nguyên, gồm cả các xã, phường thuộc Bắc Kạn cũ. Lịch đi được hẹn trước để gặp đủ người cần trao đổi.',
      },
      {
        q: 'Lập hồ sơ dự án mất bao lâu?',
        a: 'Tùy quy mô dự án và bước hồ sơ cần lập. KIT báo lịch cụ thể sau buổi khảo sát. Thời gian thẩm định do cơ quan thẩm định quyết định.',
      },
    ],
  },

  'tu-van-giam-sat-du-an-cntt': {
    surveyNote: SURVEY_NOTE_TU_VAN_DU_AN,
    title: 'Có mặt tại nơi triển khai',
    body: 'Dự án CNTT của cơ quan, đơn vị trong tỉnh thường triển khai ở nhiều nơi: trụ sở, các phòng ban, có khi cả các xã, phường trực thuộc. KIT ở ngay Thái Nguyên nên có mặt được ở các buổi họp, buổi chạy thử và buổi nghiệm thu tại chỗ, không chỉ đọc báo cáo nhà thầu gửi về.',
    survey: [
      'Nghiên cứu hợp đồng, thiết kế đã duyệt và kế hoạch triển khai của nhà thầu.',
      'Gặp chủ đầu tư và nhà thầu để thống nhất cách báo cáo, mốc kiểm tra, đầu mối liên hệ.',
      'Xem các điểm triển khai và nhóm người dùng sẽ tham gia chạy thử.',
      'Gửi kế hoạch giám sát và chi phí để chủ đầu tư duyệt.',
    ],
    faq: [
      {
        q: 'Dự án triển khai ở nhiều xã, phường trong tỉnh có giám sát được không?',
        a: 'Được. KIT nhận giám sát trên toàn tỉnh Thái Nguyên, gồm cả các xã, phường thuộc Bắc Kạn cũ. Lịch có mặt tại từng điểm ghi trong kế hoạch giám sát.',
      },
      {
        q: 'Chi phí giám sát tính thế nào?',
        a: 'Theo quy mô, thời gian và phạm vi giám sát của dự án. Với dự án dùng vốn nhà nước, chi phí xác định theo quy định hiện hành và dự toán đã duyệt. KIT báo chi phí sau khi xem hồ sơ dự án.',
      },
    ],
  },

  'tu-van-kiem-thu-phan-mem': {
    surveyNote: SURVEY_NOTE_TU_VAN_DU_AN,
    title: 'Kiểm thử cùng người dùng tại đơn vị',
    body: 'Kiểm thử chấp nhận chỉ có ý nghĩa khi chính người sẽ dùng phần mềm ngồi chạy thử những việc họ làm hằng ngày. KIT ở Thái Nguyên nên tổ chức được các buổi chạy thử ngay tại cơ quan, doanh nghiệp trong tỉnh, hướng dẫn người dùng theo kịch bản và ghi lỗi tại chỗ.',
    survey: [
      'Đọc tài liệu yêu cầu, thiết kế và hợp đồng để biết phần mềm phải làm được gì.',
      'Xem môi trường chạy thử, tài khoản thử và dữ liệu mẫu đơn vị có thể cung cấp.',
      'Chọn người dùng tham gia kiểm thử chấp nhận theo từng vai trò.',
      'Gửi kế hoạch, phạm vi kiểm thử và chi phí để đơn vị duyệt.',
    ],
    faq: [
      {
        q: 'Buổi kiểm thử chấp nhận có tổ chức tại xã, phường được không?',
        a: 'Được. KIT tổ chức tại trụ sở đơn vị trên toàn tỉnh Thái Nguyên, gồm cả các xã, phường thuộc Bắc Kạn cũ, miễn là có máy tính và mạng để chạy phần mềm.',
      },
      {
        q: 'Kiểm thử phần mềm do đơn vị khác làm được không?',
        a: 'Được, đó là trường hợp chính của dịch vụ này. Đơn vị cung cấp tài liệu yêu cầu hoặc thiết kế và bản phần mềm để chạy thử.',
      },
    ],
  },

  'dao-tao-chuyen-giao': {
    title: 'Lớp học tại đơn vị, bài tập theo việc thật',
    body: 'Các lớp đào tạo của KIT được tổ chức ngay tại đơn vị, trên máy tính và phần mềm cán bộ, nhân viên đang dùng hằng ngày. Bài tập theo tình huống công việc thật, trên dữ liệu mẫu: soạn văn bản, tổng hợp số liệu, trả lời công dân hoặc khách hàng, để học xong dùng được ngay mà không đụng tới dữ liệu thật của đơn vị.',
    survey: [
      'Trao đổi với lãnh đạo về mục tiêu lớp học và nhóm người học: lãnh đạo, chuyên viên, nhân viên mới.',
      'Kiểm tra phòng học: số máy, mạng Internet, máy chiếu, tài khoản phần mềm cần dùng.',
      'Soạn bài tập theo tình huống công việc thật, trên dữ liệu mẫu; bỏ qua phần không dùng tới.',
      'Gửi đề cương, số buổi và chi phí để đơn vị duyệt trước khi mở lớp.',
    ],
    faq: [
      {
        q: 'Lớp học có tổ chức được tại xã, phường không?',
        a: 'Được. KIT tổ chức lớp tại trụ sở đơn vị trên toàn tỉnh Thái Nguyên, gồm cả các xã, phường thuộc Bắc Kạn cũ, miễn là có phòng học và mạng Internet.',
      },
      {
        q: 'Người lớn tuổi, ít dùng máy tính có theo kịp không?',
        a: 'KIT chia nhóm theo trình độ, đi chậm với nhóm mới bắt đầu và có người hỗ trợ ngồi cạnh khi thực hành.',
      },
    ],
  },
};
