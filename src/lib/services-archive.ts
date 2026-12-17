/**
 * Bản cũ của các nội dung đã sửa ngày 17/12/2026 (tạm ẩn phần cứng theo yêu cầu Ban Giám đốc).
 * Không được import vào trang nào. Chỉ để khôi phục: chép từng trường về services.ts / service-local.ts.
 *
 * - 'bao-tri-ho-tro-ky-thuat': trước đây nhắm "bảo trì máy tính doanh nghiệp Thái Nguyên".
 * - 'cloud-may-chu': trước đây gồm cả máy chủ, NAS đặt tại văn phòng.
 * - 'tu-van-chuyen-doi-so': mục 'bao-cao-kinh-te-ky-thuat' và seoDescription trước khi có trang lập dự án.
 * - Cụm 'ha-tang' và câu chữ trang chủ, /vi/dich-vu/, sectors, HubDiagram, RequestForm: xem git, commit trước 17/12/2026.
 * Hai nhóm 'ha-tang-thiet-bi' và 'dien-nhe-he-thong-thong-minh' vẫn nằm nguyên trong services.ts (status 'hidden').
 */
import type { ServiceGroup, ServiceItem } from './services';
import type { ServiceLocal } from './service-local';

export const BAO_TRI_V1: Pick<
  ServiceGroup,
  'label' | 'name' | 'short' | 'seoTitle' | 'seoDescription' | 'keyword' | 'h1' | 'lead' | 'situations' | 'items' | 'steps' | 'deliverables' | 'related' | 'faq' | 'image'
> = {
  image: 'dv-11',
  label: 'Bảo trì CNTT',
  name: 'Dịch vụ kỹ thuật và bảo trì',
  short: 'IT helpdesk, bảo trì máy tính, máy chủ, phần mềm và hỗ trợ người dùng',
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
    { id: 'helpdesk', title: 'IT Helpdesk', body: 'Một đầu mối tiếp nhận sự cố qua điện thoại, tin nhắn; xử lý từ xa khi được, đến tận nơi khi cần.' },
    { id: 'bao-tri-may-tinh', title: 'Bảo trì máy tính', body: 'Kiểm tra định kỳ phần cứng, hệ điều hành, phần mềm diệt virus, dọn dẹp và cập nhật để máy chạy ổn định.' },
    { id: 'bao-tri-may-chu', title: 'Bảo trì máy chủ', body: 'Kiểm tra ổ cứng, nguồn, nhiệt độ, nhật ký lỗi, bản sao lưu; cập nhật bảo mật theo lịch.' },
    { id: 'sua-chua-nang-cap', title: 'Sửa chữa và nâng cấp thiết bị', body: 'Thay linh kiện, nâng cấp ổ cứng, bộ nhớ để kéo dài tuổi thọ thiết bị trước khi phải mua mới.' },
    { id: 'bao-tri-phan-mem', title: 'Bảo trì phần mềm', body: 'Sửa lỗi, cập nhật phiên bản, điều chỉnh nhỏ cho phần mềm đang dùng, kể cả phần mềm do đơn vị khác làm nếu có mã nguồn.' },
    { id: 'ho-tro-nguoi-dung', title: 'Hỗ trợ người dùng', body: 'Cài đặt máy cho nhân viên mới, hướng dẫn dùng phần mềm, xử lý các vướng mắc hằng ngày.' },
    { id: 'thue-ngoai-nhan-su', title: 'Thuê ngoài nhân sự CNTT', body: 'Cung cấp nhân sự CNTT làm việc theo lịch tại đơn vị hoặc từ xa, theo hợp đồng có phạm vi công việc rõ ràng.' },
  ],
  steps: [
    { title: 'Kiểm kê hiện trạng', body: 'Lập danh sách máy tính, máy chủ, thiết bị mạng, phần mềm cần bảo trì.' },
    { title: 'Thống nhất phạm vi', body: 'Chốt lịch kiểm tra, cách báo sự cố và thời gian phản hồi.' },
    { title: 'Bảo trì và xử lý sự cố', body: 'Kiểm tra định kỳ, xử lý từ xa hoặc đến tận nơi khi cần.' },
    { title: 'Báo cáo định kỳ', body: 'Báo tình trạng thiết bị và việc cần làm tiếp sau mỗi kỳ.' },
  ],
  deliverables: [
    'Danh sách thiết bị và phần mềm được bảo trì.',
    'Lịch kiểm tra định kỳ.',
    'Một đầu mối báo sự cố.',
    'Báo cáo sau mỗi kỳ bảo trì.',
  ],
  related: ['ha-tang-thiet-bi', 'cloud-may-chu', 'dien-nhe-he-thong-thong-minh'],
  faq: [
    {
      q: 'Hợp đồng bảo trì gồm những gì?',
      a: 'Danh sách thiết bị và phần mềm được bảo trì, lịch kiểm tra định kỳ, cách báo sự cố và thời gian phản hồi. Các mục này thống nhất khi ký hợp đồng.',
    },
    { q: 'Ngoài giờ hành chính có hỗ trợ không?', a: 'Thỏa thuận theo hợp đồng, tùy mức độ quan trọng của hệ thống đối với đơn vị.' },
    { q: 'Thiết bị không do KIT cung cấp có nhận bảo trì không?', a: 'Có. KIT kiểm tra hiện trạng trước khi nhận để thống nhất phạm vi bảo trì.' },
  ],
};

export const BAO_TRI_LOCAL_V1: ServiceLocal = {
  title: 'Bảo trì định kỳ thay vì chờ máy hỏng',
  body: 'Doanh nghiệp không có người CNTT riêng thường chỉ gọi thợ khi máy đã hỏng. Bảo trì theo hợp đồng thì khác: KIT đến định kỳ, kiểm tra từng máy, ghi sổ thiết bị, xử lý sớm ổ cứng sắp hỏng, máy nhiễm mã độc, phần mềm hết bản quyền. Khi có sự cố, đơn vị gọi một đầu mối duy nhất; thời gian có mặt ghi trong hợp đồng của từng đơn vị.',
  survey: [
    'Kiểm kê từng máy tính, máy in, thiết bị mạng: cấu hình, tuổi máy, tình trạng ổ cứng.',
    'Kiểm tra phần mềm diệt virus, bản cập nhật Windows và bản quyền phần mềm đang dùng.',
    'Xem cách đơn vị đang sao lưu dữ liệu trên máy nhân viên.',
    'Đề xuất lịch bảo trì định kỳ và chi phí theo số máy, ghi rõ việc nào làm tại chỗ, việc nào làm từ xa.',
  ],
  faq: [
    {
      q: 'Bảo trì máy tính cho doanh nghiệp ở Thái Nguyên tính chi phí thế nào?',
      a: 'Thường tính theo số máy và số lần đến định kỳ mỗi tháng hoặc mỗi quý, cộng linh kiện thay thế nếu có. KIT báo giá sau khi kiểm kê thiết bị tại đơn vị.',
    },
    {
      q: 'Máy hỏng ngoài lịch bảo trì thì sao?',
      a: 'Đơn vị gọi đầu mối của KIT. Việc xử lý được từ xa thì làm ngay qua điều khiển từ xa; việc cần có mặt thì KIT đến theo thời gian đã ghi trong hợp đồng.',
    },
  ],
};

export const CLOUD_V1: Pick<ServiceGroup, 'seoDescription' | 'items'> = {
  seoDescription:
    'Quản trị máy chủ tại Thái Nguyên: máy chủ đặt ở văn phòng và máy chủ thuê ngoài, VPS, tên miền, email doanh nghiệp, sao lưu và khôi phục dữ liệu, giám sát định kỳ.',
  items: [
    { id: 'van-hanh', title: 'Vận hành hạ tầng', body: 'Nhận vận hành định kỳ theo hợp đồng: kiểm tra, cập nhật, sao lưu, báo cáo tình trạng hệ thống cho đơn vị.' },
  ],
};

export const CLOUD_LOCAL_V1: ServiceLocal = {
  title: 'Máy chủ ở văn phòng và máy chủ thuê ngoài',
  body: 'Nhiều đơn vị trong tỉnh có cả hai loại máy chủ: một máy đặt ở văn phòng chạy phần mềm kế toán hoặc lưu file chung, và máy chủ thuê ngoài cho website, email. Cả hai cần cùng một người theo dõi, sao lưu và cập nhật. KIT nhận quản trị cả máy chủ đặt tại văn phòng lẫn máy chủ thuê ngoài, đến tận nơi khi việc cần làm tại chỗ.',
  survey: [
    'Kiểm tra máy chủ, NAS đặt tại văn phòng: nơi đặt, nguồn điện, bộ lưu điện, ổ cứng còn tốt không.',
    'Liệt kê tên miền, hosting, VPS, email đang dùng và tài khoản quản trị đang đứng tên ai.',
    'Xem dữ liệu đang được sao lưu ở đâu, bao lâu một lần và đã từng thử khôi phục chưa.',
    'Đề xuất cách vận hành và chi phí hằng tháng, hằng năm cho từng hệ thống.',
  ],
  faq: [
    {
      q: 'Máy chủ đặt tại văn phòng ở Thái Nguyên hỏng ổ cứng thì sao?',
      a: 'Nếu đã có sao lưu ra nơi khác, KIT khôi phục dữ liệu lên ổ hoặc máy mới. Vì vậy việc đầu tiên khi nhận quản trị là lập sao lưu và thử khôi phục, trước khi có sự cố.',
    },
    {
      q: 'Có cần thuê máy chủ ở nước ngoài không?',
      a: 'Không bắt buộc. Đơn vị có thể thuê máy chủ đặt tại Việt Nam. KIT đề xuất nơi đặt theo loại dữ liệu, yêu cầu của ngành và chi phí, và để tài khoản gốc đứng tên đơn vị.',
    },
  ],
};

export const TU_VAN_CDS_V1: { seoDescription: string; item: ServiceItem } = {
  seoDescription:
    'Tư vấn chuyển đổi số tại Thái Nguyên: KIT khảo sát tận nơi, phân tích nghiệp vụ, lập lộ trình và hồ sơ dự án CNTT cho doanh nghiệp, cơ quan trên toàn tỉnh.',
  item: {
    id: 'bao-cao-kinh-te-ky-thuat',
    title: 'Lập báo cáo kinh tế kỹ thuật dự án CNTT',
    body: 'Phối hợp lập hồ sơ dự án CNTT theo yêu cầu của đơn vị: hiện trạng, sự cần thiết, giải pháp kỹ thuật, khái toán. Phần cần chứng chỉ hành nghề do đơn vị tư vấn có đủ điều kiện thực hiện.',
  },
};
