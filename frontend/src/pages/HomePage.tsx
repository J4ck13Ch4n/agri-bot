import { Link } from '../components/Link'
import { CROPS_DATA } from '../data/cropsData'

interface Props {
  onOpenLogin: () => void
}

const STATS = [
  { value: '8+', label: 'Cây trồng chủ lực' },
  { value: '24/7', label: 'Trợ lý AI sẵn sàng' },
  { value: '100%', label: 'Tiếng Việt dễ hiểu' },
]

const NINE_FUNCTIONS = [
  {
    icon: 'ri-robot-2-line',
    title: 'Trợ lý AI nông nghiệp',
    desc: 'Hỏi đáp về cây trồng, vật nuôi, hướng dẫn kỹ thuật canh tác và phân tích vấn đề bạn mô tả.',
    to: '/tro-ly-ai',
    tone: 'primary' as const,
  },
  {
    icon: 'ri-camera-lens-line',
    title: 'Nhận diện hình ảnh',
    desc: 'Chụp hoặc tải ảnh lá, cây, quả để AI phân tích dấu hiệu bất thường và gợi ý hướng xử lý.',
    to: '/nhan-dien-anh',
    tone: 'accent' as const,
  },
  {
    icon: 'ri-plant-line',
    title: 'Thư viện cây trồng',
    desc: 'Lúa, hồ tiêu, cà phê, cao su, sắn, ngô, rau màu, cây ăn quả và cây trồng phổ biến tại Quảng Trị.',
    to: '/cay-trong',
    tone: 'primary' as const,
  },
  {
    icon: 'ri-sun-cloudy-line',
    title: 'Thông tin thời tiết',
    desc: 'Thời tiết Quảng Trị, cảnh báo điều kiện bất lợi và gợi ý công việc nông nghiệp theo ngày.',
    to: '/thoi-tiet',
    tone: 'secondary' as const,
  },
  {
    icon: 'ri-bug-2-line',
    title: 'Tra cứu sâu bệnh',
    desc: 'Tìm theo cây hoặc theo triệu chứng, xem hình minh họa và biện pháp phòng ngừa hiệu quả.',
    to: '/sau-benh',
    tone: 'accent' as const,
  },
  {
    icon: 'ri-book-open-line',
    title: 'Kho kiến thức',
    desc: 'Kỹ thuật trồng, chăm sóc, thu hoạch, bảo quản, phòng trừ sâu bệnh và canh tác bền vững.',
    to: '/kien-thuc',
    tone: 'primary' as const,
  },
  {
    icon: 'ri-user-star-line',
    title: 'Tài khoản người dùng',
    desc: 'Đăng nhập Google, lưu lịch sử hỏi đáp, cây trồng quan tâm và kết quả phân tích hình ảnh.',
    to: '/dang-nhap',
    tone: 'secondary' as const,
  },
  {
    icon: 'ri-admin-line',
    title: 'Trang quản trị',
    desc: 'Quản lý người dùng, bài viết, dữ liệu cây trồng, câu hỏi thường gặp và thống kê lượt dùng AI.',
    to: '/quan-tri',
    tone: 'accent' as const,
  },
]

const TONE_CLASSES = {
  primary: 'bg-primary-100 text-primary-700',
  accent: 'bg-accent-100 text-accent-700',
  secondary: 'bg-secondary-100 text-secondary-700',
}

const FIVE_DAY_FORECAST = [
  { day: 'Hôm nay', icon: 'ri-sun-line', temp: '32° / 24°', note: 'Nắng ráo' },
  { day: 'Thứ 4', icon: 'ri-sun-cloudy-line', temp: '31° / 24°', note: 'Nắng gián đoạn' },
  { day: 'Thứ 5', icon: 'ri-cloudy-line', temp: '29° / 23°', note: 'Nhiều mây' },
  { day: 'Thứ 6', icon: 'ri-rainy-line', temp: '27° / 23°', note: 'Mưa rào' },
  { day: 'Thứ 7', icon: 'ri-heavy-showers-line', temp: '26° / 22°', note: 'Mưa to' },
]

const FARMING_TIPS = [
  {
    icon: 'ri-water-flash-line',
    text: 'Tranh thủ phơi nông sản vào buổi sáng trong 2 ngày đầu tuần.',
  },
  {
    icon: 'ri-plant-line',
    text: 'Bón thúc cho lúa vụ Hè Thu trước khi mưa lớn từ thứ 6.',
  },
  {
    icon: 'ri-shield-cross-line',
    text: 'Kiểm tra hệ thống thoát nước ruộng trước đợt mưa to cuối tuần.',
  },
]

const SYMPTOM_TAGS = [
  'Lá vàng',
  'Đốm nâu trên lá',
  'Cây héo rũ',
  'Thối rễ',
  'Sâu ăn lá',
  'Quả bị sần',
]

const CROP_TAGS = ['Lúa', 'Hồ tiêu', 'Cà phê', 'Sắn', 'Ngô', 'Rau màu']

const KNOWLEDGE_TOPICS = [
  {
    icon: 'ri-seedling-line',
    title: 'Kỹ thuật trồng',
    desc: 'Chuẩn bị giống, mật độ, mùa vụ và cách xuống giống đúng kỹ thuật.',
  },
  {
    icon: 'ri-hand-heart-line',
    title: 'Kỹ thuật chăm sóc',
    desc: 'Tưới nước, bón phân, tỉa cành và quản lý dinh dưỡng theo giai đoạn.',
  },
  {
    icon: 'ri-award-line',
    title: 'Thu hoạch',
    desc: 'Nhận biết độ chín, thời điểm thu hoạch và cách thu đúng chuẩn.',
  },
  {
    icon: 'ri-archive-2-line',
    title: 'Bảo quản',
    desc: 'Sơ chế, làm khô, đóng gói và bảo quản nông sản sau thu hoạch.',
  },
  {
    icon: 'ri-bug-2-line',
    title: 'Phòng trừ sâu bệnh',
    desc: 'Nhận biết sâu bệnh, phòng ngừa sinh học và biện pháp xử lý an toàn.',
  },
  {
    icon: 'ri-earth-line',
    title: 'Canh tác bền vững',
    desc: 'Luân canh, hữu cơ, tiết kiệm nước và bảo vệ đất cho lâu dài.',
  },
]

export function HomePage({ onOpenLogin }: Props) {
  const img = (id: string) => CROPS_DATA.find((c) => c.id === id)?.imageUrl ?? ''
  const crops = [
    { id: 'lua-huu-co', name: 'Lúa', label: 'Lương thực', summary: 'Cây lương thực chủ lực của Quảng Trị, phù hợp đồng bằng phù sa và ruộng bậc thang vùng gò đồi.', imageUrl: img('lua-huu-co') },
    { id: 'ho-tieu-vinh-linh', name: 'Hồ tiêu', label: 'Cây công nghiệp', summary: 'Vùng trồng tiêu trọng điểm Vĩnh Linh, Gio Linh với sản phẩm có giá trị xuất khẩu cao.', imageUrl: img('ho-tieu-vinh-linh') },
    { id: 'ca-phe-khe-sanh', name: 'Cà phê', label: 'Cây công nghiệp', summary: 'Phát triển mạnh ở vùng gò đồi Hướng Hóa, Đakrông với hướng VietGAP bền vững.', imageUrl: img('ca-phe-khe-sanh') },
    { id: 'cao-su-cam-lo', name: 'Cao su', label: 'Cây công nghiệp', summary: 'Cây dài ngày gắn với vùng nguyên liệu Vĩnh Linh, Cam Lộ và Hải Lăng.', imageUrl: img('cao-su-cam-lo') },
    { id: 'san-nguyen-lieu', name: 'Sắn', label: 'Lương thực', summary: 'Cây trồng cải thiện thu nhập trên đất gò đồi, xen canh và luân canh hiệu quả.', imageUrl: img('san-nguyen-lieu') },
    { id: 'ngo-lai-sinh-khoi', name: 'Ngô', label: 'Lương thực', summary: 'Cây lương thực ngắn ngày quan trọng, phù hợp xen canh và vụ Đông trên đất 2 lúa.', imageUrl: img('ngo-lai-sinh-khoi') },
    { id: '', name: 'Rau màu', label: 'Rau màu', summary: 'Nhóm rau ăn lá, rau ăn quả, gia vị ngắn ngày cho thu nhập nhanh tại Hải Lăng, Triệu Phong.', imageUrl: 'https://readdy.ai/api/search-image?query=Colorful%20vegetable%20garden%20with%20neat%20rows%20of%20leafy%20greens%20and%20herbs%20in%20central%20Vietnam%2C%20rich%20dark%20soil%2C%20drip%20irrigation%20lines%2C%20soft%20natural%20sunlight%2C%20editorial%20agricultural%20photography%2C%20vibrant%20natural%20colors%2C%20clean%20composition&width=600&height=450&seq=crop-raumau-01&orientation=landscape' },
    { id: 'cay-an-qua-quang-tri', name: 'Cây ăn quả', label: 'Cây ăn quả', summary: 'Bưởi, cam, xoài, chuối và cây ăn quả bản địa phát triển tốt ở vùng gò đồi Quảng Trị.', imageUrl: img('cay-an-qua-quang-tri') },
  ]

  return (
    <div className="w-full">
      {/* ============================================================== */}
      {/* 1. HERO SECTION (ns)                                           */}
      {/* ============================================================== */}
      <section className="relative w-full min-h-[560px] md:min-h-0 md:h-[680px] overflow-hidden">
        <img
          src="https://static.readdy.ai/image/cacfdc2647204d1eb6a25d03344b94e3/288574c3b5f069299d7bc87701e141cd.jpeg"
          alt="Nông dân Quảng Trị ứng dụng trợ lý AI nông nghiệp trên điện thoại giữa cánh đồng"
          title="Nông Nghiệp AI Quảng Trị"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/30 to-black/50" />
        <div className="relative z-10 w-full min-h-[560px] md:min-h-0 md:h-full flex items-center pt-24 pb-12 md:py-0">
          <div className="w-full px-4 md:px-8">
            <div className="max-w-3xl animate-fade-up">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-background-50/15 backdrop-blur border border-background-50/30 text-background-50 text-xs md:text-sm font-medium mb-5">
                <i className="ri-plant-line" />
                Trợ lý AI nông nghiệp cho Quảng Trị
              </span>

              <h1 className="font-heading font-extrabold text-background-50 text-3xl md:text-5xl lg:text-6xl leading-tight mb-5">
                NÔNG NGHIỆP AI
                <br className="hidden sm:block" /> QUẢNG TRỊ
              </h1>

              <p className="text-background-100 text-base md:text-lg leading-relaxed max-w-2xl mb-8">
                Hỏi đáp kỹ thuật canh tác, nhận diện sâu bệnh qua ảnh, tra cứu cây trồng và thời tiết
                — tất cả bằng tiếng Việt dễ hiểu, ngay trên điện thoại của bạn.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 mb-10">
                <Link
                  to="/tro-ly-ai"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-primary-500 text-background-50 font-semibold hover:bg-primary-600 transition-colors cursor-pointer whitespace-nowrap shadow-sm"
                >
                  <i className="ri-robot-2-line text-lg" />
                  Hỏi trợ lý AI
                </Link>
                <Link
                  to="/nhan-dien-anh"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-background-50/10 backdrop-blur border border-background-50/40 text-background-50 font-semibold hover:bg-background-50/20 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <i className="ri-camera-lens-line text-lg" />
                  Chụp ảnh lá, cây
                </Link>
              </div>

              <div className="flex flex-wrap gap-6 md:gap-10">
                {STATS.map((s) => (
                  <div key={s.label} className="flex flex-col">
                    <span className="font-heading font-bold text-2xl md:text-3xl text-background-50">
                      {s.value}
                    </span>
                    <span className="text-xs md:text-sm text-background-200">{s.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 2. CHÍN CHỨC NĂNG CHÍNH (is)                                   */}
      {/* ============================================================== */}
      <section className="w-full px-4 md:px-8 py-14 md:py-20 bg-background-50">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-10 md:mb-14">
            <span className="inline-flex items-center gap-2 text-primary-700 text-sm font-semibold mb-3">
              <i className="ri-apps-2-line" />
              Chín chức năng chính
            </span>
            <h2 className="font-heading font-bold text-2xl md:text-4xl text-foreground-950 mb-4">
              Một trợ lý, đủ việc ngoài đồng
            </h2>
            <p className="text-foreground-600 text-base md:text-lg leading-relaxed">
              Từ hỏi đáp kỹ thuật đến nhận diện sâu bệnh và tra cứu thời tiết, mọi thứ được thiết kế
              cho người làm nông tại Quảng Trị.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
            {NINE_FUNCTIONS.map((item) => (
              <Link
                key={item.title}
                to={item.to}
                onClick={item.to === '/dang-nhap' ? (e) => { e.preventDefault(); onOpenLogin(); } : undefined}
                className="group p-5 md:p-6 rounded-lg bg-background-100 border border-background-200/70 hover:border-primary-300 transition-colors cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <span
                    className={`w-12 h-12 flex items-center justify-center rounded-lg mb-4 ${
                      TONE_CLASSES[item.tone]
                    }`}
                  >
                    <i className={`${item.icon} text-2xl`} />
                  </span>
                  <h3 className="font-heading font-semibold text-base md:text-lg text-foreground-950 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-foreground-600 leading-relaxed mb-4 flex-1">
                    {item.desc}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary-700 mt-auto">
                  Khám phá
                  <i className="ri-arrow-right-line transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 3. THƯ VIỆN CÂY TRỒNG (Nu)                                      */}
      {/* ============================================================== */}
      <section className="w-full px-4 md:px-8 py-14 md:py-20 bg-background-100">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10 md:mb-14">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 text-primary-700 text-sm font-semibold mb-3">
                <i className="ri-plant-line" />
                Thư viện cây trồng
              </span>
              <h2 className="font-heading font-bold text-2xl md:text-4xl text-foreground-950 mb-4">
                Cây trồng phổ biến tại Quảng Trị
              </h2>
              <p className="text-foreground-600 text-base md:text-lg leading-relaxed">
                Mỗi loại cây được tổng hợp mùa vụ, đất trồng, kỹ thuật chăm sóc và cách thu hoạch ngắn
                gọn, dễ áp dụng.
              </p>
            </div>
            <Link
              to="/cay-trong"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-primary-500 text-background-50 font-semibold hover:bg-primary-600 transition-colors cursor-pointer whitespace-nowrap self-start"
            >
              Xem toàn bộ thư viện
              <i className="ri-arrow-right-line" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
            {crops.map((crop) => (
              <Link
                key={crop.name}
                to={crop.id ? `/cay-trong/${crop.id}` : '/cay-trong'}
                className="group rounded-lg overflow-hidden bg-background-50 border border-background-200/70 hover:border-primary-300 transition-colors cursor-pointer flex flex-col"
              >
                <div className="relative w-full h-44 overflow-hidden bg-primary-100">
                  <img
                    src={crop.imageUrl}
                    alt={`${crop.name} tại Quảng Trị`}
                    title={`${crop.name} - cây trồng Quảng Trị`}
                  onError={(e) => { e.currentTarget.style.visibility = 'hidden' }}
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-background-50/90 backdrop-blur text-xs md:text-[11px] md:leading-normal font-semibold text-secondary-800">
                    {crop.label}
                  </span>
                </div>
                <div className="p-4 md:p-5 flex flex-col flex-1">
                  <h3 className="font-heading font-semibold text-lg text-foreground-950 mb-2">
                    {crop.name}
                  </h3>
                  <p className="text-sm text-foreground-600 leading-relaxed line-clamp-3 flex-1">
                    {crop.summary}
                  </p>
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary-700 mt-3">
                    Xem chi tiết
                    <i className="ri-arrow-right-line transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 4. TRÍ TUỆ NHÂN TẠO (Pu)                                       */}
      {/* ============================================================== */}
      <section className="w-full px-4 md:px-8 py-14 md:py-20 bg-background-50">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-10 md:mb-14">
            <span className="inline-flex items-center gap-2 text-accent-700 text-sm font-semibold mb-3">
              <i className="ri-sparkling-2-line" />
              Trí tuệ nhân tạo
            </span>
            <h2 className="font-heading font-bold text-2xl md:text-4xl text-foreground-950 mb-4">
              Hỏi bằng lời, gửi bằng ảnh — AI trả lời ngay
            </h2>
            <p className="text-foreground-600 text-base md:text-lg leading-relaxed">
              Hai cách để bạn nhận được hỗ trợ: kể vấn đề bằng tiếng Việt, hoặc chụp một tấm ảnh cây
              trồng để AI phân tích.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 md:gap-6">
            {/* Box 1: Trợ lý AI */}
            <div className="rounded-lg overflow-hidden bg-primary-950 text-background-50 flex flex-col">
              <div className="p-6 md:p-8 flex-1">
                <span className="w-12 h-12 flex items-center justify-center rounded-lg bg-primary-500 mb-5">
                  <i className="ri-robot-2-line text-2xl text-background-50" />
                </span>
                <h3 className="font-heading font-bold text-xl md:text-2xl mb-3">
                  Trợ lý AI nông nghiệp
                </h3>
                <p className="text-background-200 leading-relaxed mb-6">
                  Hỏi về cây trồng, vật nuôi, cách bón phân, phòng bệnh hay xử lý một tình huống cụ
                  thể ngoài đồng. AI phân tích và trả lời dễ hiểu bằng tiếng Việt.
                </p>
                <ul className="space-y-3 mb-8">
                  {[
                    'Hỏi đáp cây trồng, vật nuôi',
                    'Hướng dẫn kỹ thuật canh tác',
                    'Phân tích vấn đề bạn mô tả',
                    'Trả lời tiếng Việt dễ hiểu',
                  ].map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm text-background-100">
                      <i className="ri-checkbox-circle-fill text-secondary-300 text-lg mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/tro-ly-ai"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-background-50 text-primary-700 font-semibold hover:bg-background-100 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <i className="ri-chat-3-line" />
                  Bắt đầu hỏi đáp
                </Link>
              </div>
            </div>

            {/* Box 2: Nhận diện ảnh */}
            <div className="rounded-lg overflow-hidden bg-accent-950 text-background-50 flex flex-col">
              <div className="p-6 md:p-8 flex-1">
                <span className="w-12 h-12 flex items-center justify-center rounded-lg bg-accent-500 mb-5">
                  <i className="ri-camera-lens-line text-2xl text-background-50" />
                </span>
                <h3 className="font-heading font-bold text-xl md:text-2xl mb-3">
                  Nhận diện hình ảnh
                </h3>
                <p className="text-background-200 leading-relaxed mb-6">
                  Chụp hoặc tải ảnh lá, cây, quả. AI phân tích dấu hiệu bất thường, đưa ra khả năng
                  nguyên nhân và hướng xử lý phù hợp.
                </p>
                <ul className="space-y-3 mb-8">
                  {[
                    'Tải ảnh lá, cây, quả',
                    'Phân tích dấu hiệu bất thường',
                    'Gợi ý nguyên nhân và hướng xử lý',
                    'Kết quả lưu vào tài khoản của bạn',
                  ].map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm text-background-100">
                      <i className="ri-checkbox-circle-fill text-accent-300 text-lg mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/nhan-dien-anh"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-background-50 text-accent-700 font-semibold hover:bg-background-100 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <i className="ri-upload-2-line" />
                  Tải ảnh phân tích
                </Link>
              </div>
              <div className="px-6 md:px-8 py-4 bg-accent-900 flex items-start gap-2">
                <i className="ri-alert-line text-accent-300 mt-0.5" />
                <p className="text-xs text-background-200 leading-relaxed">
                  AI chỉ hỗ trợ tham khảo, không thay thế chuyên gia nông nghiệp. Với bệnh nguy hiểm,
                  hãy liên hệ cán bộ khuyến nông.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 5. THÔNG TIN THỜI TIẾT (Lu)                                     */}
      {/* ============================================================== */}
      <section className="w-full px-4 md:px-8 py-14 md:py-20 bg-background-100">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-10 md:mb-14">
            <span className="inline-flex items-center gap-2 text-secondary-700 text-sm font-semibold mb-3">
              <i className="ri-sun-cloudy-line" />
              Thông tin thời tiết
            </span>
            <h2 className="font-heading font-bold text-2xl md:text-4xl text-foreground-950 mb-4">
              Thời tiết Quảng Trị hôm nay
            </h2>
            <p className="text-foreground-600 text-base md:text-lg leading-relaxed">
              Cảnh báo điều kiện bất lợi cho sản xuất và gợi ý công việc nông nghiệp theo từng ngày.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 md:gap-6">
            {/* Left Col: Dong Ha Current */}
            <div className="rounded-lg bg-primary-950 text-background-50 p-6 md:p-8 flex flex-col justify-between">
              <div>
                <p className="text-background-200 text-sm mb-1">TP. Đông Hà, Quảng Trị</p>
                <p className="text-xs text-background-300 mb-6">Cập nhật lúc 07:00</p>
                <div className="flex items-center gap-4 mb-6">
                  <span className="w-16 h-16 flex items-center justify-center rounded-full bg-primary-500">
                    <i className="ri-sun-line text-4xl text-background-50" />
                  </span>
                  <div>
                    <p className="font-heading font-bold text-4xl">32°</p>
                    <p className="text-background-200 text-sm">Nắng ráo, ít mây</p>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-background-100">
                <span className="inline-flex items-center gap-2">
                  <i className="ri-drop-line text-secondary-300" /> Độ ẩm 68%
                </span>
                <span className="inline-flex items-center gap-2">
                  <i className="ri-windy-line text-secondary-300" /> Gió 12 km/h
                </span>
                <span className="inline-flex items-center gap-2">
                  <i className="ri-sun-line text-secondary-300" /> UV 8
                </span>
              </div>
            </div>

            {/* Right Col: 5 days forecast & suggestions */}
            <div className="lg:col-span-2 rounded-lg bg-background-50 border border-background-200/70 p-5 md:p-7">
              <h3 className="font-heading font-semibold text-lg text-foreground-950 mb-5">
                Dự báo 5 ngày tới
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-7">
                {FIVE_DAY_FORECAST.map((item) => (
                  <div
                    key={item.day}
                    className="flex flex-col items-center p-3 rounded-lg bg-background-100 border border-background-200/60 text-center"
                  >
                    <span className="text-xs font-semibold text-foreground-700 mb-2">{item.day}</span>
                    <span className="w-10 h-10 flex items-center justify-center mb-2">
                      <i className={`${item.icon} text-2xl text-accent-600`} />
                    </span>
                    <span className="text-sm font-semibold text-foreground-950">{item.temp}</span>
                    <span className="text-xs md:text-[11px] md:leading-normal text-foreground-500 mt-1">{item.note}</span>
                  </div>
                ))}
              </div>

              <div className="rounded-lg bg-secondary-50 border border-secondary-200/70 p-4 md:p-5">
                <p className="flex items-center gap-2 font-semibold text-secondary-800 text-sm mb-3">
                  <i className="ri-task-line" />
                  Gợi ý công việc nông nghiệp
                </p>
                <ul className="space-y-2.5">
                  {FARMING_TIPS.map((tip) => (
                    <li key={tip.text} className="flex items-start gap-3 text-sm text-foreground-700">
                      <i className={`${tip.icon} text-secondary-600 text-lg mt-0.5 shrink-0`} />
                      <span>{tip.text}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                to="/thoi-tiet"
                className="inline-flex items-center gap-2 mt-5 min-h-11 md:min-h-0 text-sm font-semibold text-primary-700 cursor-pointer hover:underline"
              >
                Xem chi tiết thời tiết Quảng Trị
                <i className="ri-arrow-right-line" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 6. TRA CỨU SÂU BỆNH (Bu)                                       */}
      {/* ============================================================== */}
      <section className="w-full px-4 md:px-8 py-14 md:py-20 bg-background-100">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div>
            <span className="inline-flex items-center gap-2 text-accent-700 text-sm font-semibold mb-3">
              <i className="ri-bug-2-line" />
              Tra cứu sâu bệnh
            </span>
            <h2 className="font-heading font-bold text-2xl md:text-4xl text-foreground-950 mb-4">
              Cây đang bệnh? Tra đúng, xử lý nhanh
            </h2>
            <p className="text-foreground-600 text-base md:text-lg leading-relaxed mb-6">
              Tìm sâu bệnh theo cây trồng hoặc theo triệu chứng bạn thấy ngoài đồng. Mỗi kết quả có
              hình minh họa và biện pháp phòng ngừa.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                to="/sau-benh"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-primary-500 text-background-50 font-semibold hover:bg-primary-600 transition-colors cursor-pointer whitespace-nowrap"
              >
                <i className="ri-search-line text-lg" />
                Tra cứu sâu bệnh
              </Link>
              <Link
                to="/nhan-dien-anh"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md border border-primary-300 text-primary-700 font-semibold hover:bg-primary-50 transition-colors cursor-pointer whitespace-nowrap"
              >
                <i className="ri-camera-lens-line text-lg" />
                Chụp ảnh để AI xem
              </Link>
            </div>
          </div>

          <div className="rounded-lg bg-background-50 border border-background-200/70 p-5 md:p-7">
            <div className="mb-6">
              <p className="text-sm font-semibold text-foreground-800 mb-3">Tìm theo triệu chứng</p>
              <div className="flex flex-wrap gap-2">
                {SYMPTOM_TAGS.map((tag) => (
                  <Link
                    key={tag}
                    to="/sau-benh"
                    className="px-3 py-2.5 md:py-1.5 rounded-full bg-accent-100 text-accent-800 text-sm font-medium hover:bg-accent-200 transition-colors cursor-pointer"
                  >
                    {tag}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold text-foreground-800 mb-3">Tìm theo cây trồng</p>
              <div className="flex flex-wrap gap-2">
                {CROP_TAGS.map((tag) => (
                  <Link
                    key={tag}
                    to="/sau-benh"
                    className="px-3 py-2.5 md:py-1.5 rounded-full bg-primary-100 text-primary-800 text-sm font-medium hover:bg-primary-200 transition-colors cursor-pointer"
                  >
                    {tag}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 7. KHO KIẾN THỨC (Hu)                                          */}
      {/* ============================================================== */}
      <section className="w-full px-4 md:px-8 py-14 md:py-20 bg-background-50">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-10 md:mb-14">
            <span className="inline-flex items-center gap-2 text-primary-700 text-sm font-semibold mb-3">
              <i className="ri-book-open-line" />
              Kho kiến thức
            </span>
            <h2 className="font-heading font-bold text-2xl md:text-4xl text-foreground-950 mb-4">
              Kiến thức nông nghiệp, sắp xếp theo việc bạn cần
            </h2>
            <p className="text-foreground-600 text-base md:text-lg leading-relaxed">
              Sáu nhóm chủ đề từ trồng đến bảo quản, giúp bạn tra cứu nhanh đúng phần mình đang cần.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
            {KNOWLEDGE_TOPICS.map((topic) => (
              <Link
                key={topic.title}
                to="/kien-thuc"
                className="group p-5 md:p-6 rounded-lg border border-background-200/70 bg-background-100 hover:border-primary-300 transition-colors cursor-pointer flex items-start gap-4"
              >
                <span className="w-12 h-12 flex items-center justify-center rounded-lg bg-secondary-100 text-secondary-700 shrink-0">
                  <i className={`${topic.icon} text-2xl`} />
                </span>
                <div>
                  <h3 className="font-heading font-semibold text-base md:text-lg text-foreground-950 mb-1.5">
                    {topic.title}
                  </h3>
                  <p className="text-sm text-foreground-600 leading-relaxed">{topic.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 8. CTA ĐỒNG HÀNH (Uu)                                          */}
      {/* ============================================================== */}
      <section className="w-full px-4 md:px-8 py-14 md:py-20 bg-background-50">
        <div className="max-w-7xl mx-auto">
          <div className="relative overflow-hidden rounded-lg bg-primary-600">
            <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-primary-500/40 pointer-events-none" />
            <div className="absolute -left-10 -bottom-20 w-56 h-56 rounded-full bg-accent-500/20 pointer-events-none" />
            <div className="relative z-10 px-6 md:px-12 py-12 md:py-16 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
              <div className="max-w-2xl">
                <h2 className="font-heading font-bold text-2xl md:text-4xl text-background-50 mb-4">
                  Đồng hành cùng nông dân Quảng Trị mỗi mùa vụ
                </h2>
                <p className="text-background-100 text-base md:text-lg leading-relaxed">
                  Tạo tài khoản để lưu lịch sử hỏi đáp, theo dõi cây trồng quan tâm và xem lại kết quả
                  phân tích hình ảnh bất cứ lúc nào.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                <button
                  type="button"
                  onClick={onOpenLogin}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-background-50 text-primary-700 font-semibold hover:bg-background-100 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <i className="ri-google-fill text-lg" />
                  Đăng nhập bằng Google
                </button>
                <Link
                  to="/kien-thuc"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-primary-700 text-background-50 font-semibold hover:bg-primary-800 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Xem kho kiến thức
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
