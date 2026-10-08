import { useState } from 'react'
import { Icon } from '../components/Icon'
import { CROPS_DATA, type CropItem } from '../data/cropsData'
import { KNOWLEDGE_ARTICLES } from '../data/knowledgeData'
import { PESTS_DATA, PEST_SYMPTOMS_MAP, type PestItem } from '../data/pestsData'
import { DISTRICTS_WEATHER, FIVE_DAY_FORECAST, TOP_3_FARMING_TASKS } from '../data/weatherData'

interface Props {
  onOpenLogin: () => void
}

export function HomePage({ onOpenLogin }: Props) {
  // Modal xem nhanh cây trồng từ trang chủ
  const [selectedCrop, setSelectedCrop] = useState<CropItem | null>(null)
  // Lọc sâu bệnh nhanh từ trang chủ
  const [activeSymptom, setActiveSymptom] = useState<string>('all')
  // Modal xem nhanh sâu bệnh
  const [selectedPest, setSelectedPest] = useState<PestItem | null>(null)

  const currentWeather = DISTRICTS_WEATHER['dong-ha']

  // Lọc sâu bệnh
  const filteredPests = PESTS_DATA.filter((p) => {
    if (activeSymptom === 'all') return true
    return p.symptomKeys.includes(activeSymptom as any)
  }).slice(0, 4)

  const featureCards = [
    {
      title: 'Trợ lý AI 24/7',
      desc: 'Hỏi đáp kỹ thuật trồng trọt, phân bón, giải đáp bằng giọng nói bản địa.',
      icon: 'sparkles',
      href: '#/tro-ly-ai',
      badge: 'Trọng tâm',
      color: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    },
    {
      title: 'Nhận diện ảnh lá bệnh',
      desc: 'Chụp hoặc tải ảnh lá cây, AI chẩn đoán bệnh rầy nâu, thán thư tức thì.',
      icon: 'camera',
      href: '#/nhan-dien-anh',
      badge: 'Thị giác máy tính',
      color: 'bg-teal-50 text-teal-800 border-teal-200',
    },
    {
      title: 'Thư viện cây trồng',
      desc: 'Quy trình canh tác chuẩn cho lúa hữu cơ, tiêu Vĩnh Linh, cà phê Khe Sanh.',
      icon: 'plant',
      href: '#/cay-trong',
      badge: 'Chủ lực',
      color: 'bg-green-50 text-green-800 border-green-200',
    },
    {
      title: 'Thời tiết nông vụ',
      desc: 'Dự báo chi tiết 10 huyện thị Quảng Trị kèm 3 việc làm cụ thể theo thời tiết.',
      icon: 'sun',
      href: '#/thoi-tiet',
      badge: 'Hàng ngày',
      color: 'bg-amber-50 text-amber-800 border-amber-200',
    },
    {
      title: 'Tra cứu sâu bệnh & IPM',
      desc: 'Tìm kiếm triệu chứng vàng lá, đốm nâu, biện pháp sinh học Trichoderma.',
      icon: 'bug',
      href: '#/sau-benh',
      badge: 'Sinh học',
      color: 'bg-rose-50 text-rose-800 border-rose-200',
    },
    {
      title: 'Kho kiến thức canh tác',
      desc: '6 nhóm bài viết kỹ thuật từ ngâm ủ mạ, bón phân đến bảo quản nông sản.',
      icon: 'book',
      href: '#/kien-thuc',
      badge: 'Cẩm nang',
      color: 'bg-blue-50 text-blue-800 border-blue-200',
    },
    {
      title: 'Quản lý tài khoản',
      desc: 'Nhập mã truy cập nhóm do HTX hoặc trường học cấp để lưu phiên dùng.',
      icon: 'key',
      onClick: onOpenLogin,
      badge: 'Bảo mật',
      color: 'bg-purple-50 text-purple-800 border-purple-200',
    },
    {
      title: 'Trạng thái hệ thống',
      desc: 'Kết nối mô hình RAG TF-IDF, dữ liệu khuyến nông Quảng Trị đã kiểm chứng.',
      icon: 'activity',
      href: '#/tro-ly-ai',
      badge: 'Khuyến nông',
      color: 'bg-cyan-50 text-cyan-800 border-cyan-200',
    },
    {
      title: 'Khám phá mùa vụ',
      desc: 'Theo dõi lịch xuống giống lúa Đông Xuân, Hè Thu và phòng ngừa rét hại.',
      icon: 'compass',
      href: '#/cay-trong',
      badge: 'Mùa vụ',
      color: 'bg-lime-50 text-lime-800 border-lime-200',
    },
  ]

  return (
    <div className="space-y-16 py-6 sm:space-y-24 sm:py-10">
      {/* ============================================================== */}
      {/* 1. HERO SECTION                                                */}
      {/* ============================================================== */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Text */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100/90 px-3.5 py-1 text-xs font-bold text-[#2f6b3a] border border-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-600 animate-ping" />
              <span>Nền Tảng Trợ Lý Nông Nghiệp AI Quảng Trị</span>
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-5xl lg:text-[42px] leading-tight font-serif">
              Nông Nghiệp AI Quảng Trị
              <span className="block mt-1 text-[#2f6b3a] text-2xl sm:text-4xl font-sans font-bold">
                Trợ lý AI nông nghiệp cho Quảng Trị
              </span>
            </h1>

            <p className="text-base text-gray-700 sm:text-lg leading-relaxed max-w-2xl">
              Đồng hành cùng bà con nông dân và hợp tác xã Quảng Trị: Chẩn đoán sâu bệnh tức thì qua ảnh chụp,
              tư vấn kỹ thuật canh tác lúa, hồ tiêu, cà phê theo thổ nhưỡng địa phương và cập nhật thời tiết nông vụ chuẩn xác.
            </p>

            {/* 2 CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#/tro-ly-ai"
                className="flex items-center gap-2 rounded-xl bg-[#2f6b3a] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-900/20 hover:bg-[#1f4a28] hover:shadow-xl transition-all"
              >
                <Icon name="sparkles" size={18} />
                <span>Hỏi trợ lý AI</span>
              </a>

              <a
                href="#/nhan-dien-anh"
                className="flex items-center gap-2 rounded-xl border-2 border-[#2f6b3a] bg-white px-6 py-3.5 text-sm font-bold text-[#2f6b3a] shadow-sm hover:bg-emerald-50 transition-all"
              >
                <Icon name="camera" size={18} />
                <span>Chụp ảnh lá, cây</span>
              </a>
            </div>

            {/* 3 Metrics */}
            <div className="grid grid-cols-3 gap-4 border-t border-gray-200 pt-6">
              <div className="space-y-0.5">
                <p className="text-2xl font-extrabold text-[#2f6b3a] sm:text-3xl">12+</p>
                <p className="text-xs font-semibold text-gray-600">Cây trồng chủ lực</p>
                <p className="text-[11px] text-gray-500">Tiêu, Lúa, Cà phê, Sắn...</p>
              </div>
              <div className="space-y-0.5">
                <p className="text-2xl font-extrabold text-[#2f6b3a] sm:text-3xl">24/7</p>
                <p className="text-xs font-semibold text-gray-600">Trợ lý AI sẵn sàng</p>
                <p className="text-[11px] text-gray-500">Giọng nói & Văn bản</p>
              </div>
              <div className="space-y-0.5">
                <p className="text-2xl font-extrabold text-[#2f6b3a] sm:text-3xl">100%</p>
                <p className="text-xs font-semibold text-gray-600">Tiếng Việt dễ hiểu</p>
                <p className="text-[11px] text-gray-500">Chuẩn hóa cho nhà nông</p>
              </div>
            </div>
          </div>

          {/* Right Image Banner */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="relative overflow-hidden rounded-3xl shadow-2xl border-4 border-white bg-emerald-900/10">
                <img
                  src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=800&auto=format&fit=crop&q=80"
                  alt="Cánh đồng nông nghiệp Quảng Trị"
                  className="h-96 w-full object-cover lg:h-[460px]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                {/* Floating badge */}
                <div className="absolute bottom-6 left-6 right-6 rounded-2xl bg-white/95 p-4 shadow-lg backdrop-blur-sm border border-emerald-100">
                  <div className="flex items-center gap-3">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-[#2f6b3a]">
                      <Icon name="logo" size={26} />
                    </span>
                    <div>
                      <p className="text-xs font-bold text-gray-900">Quảng Trị SmartAgri AI</p>
                      <p className="text-[11px] text-gray-600">
                        Áp dụng tại Vĩnh Linh, Gio Linh, Hướng Hóa, Hải Lăng, Cam Lộ...
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 2. 9 CHỨC NĂNG CHÍNH                                           */}
      {/* ============================================================== */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-2 mb-10">
          <span className="text-xs font-extrabold uppercase tracking-wider text-[#2f6b3a]">
            Tiện Ích Trực Tuyến
          </span>
          <h2 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
            9 Chức Năng Nông Nghiệp Thông Minh
          </h2>
          <p className="text-sm text-gray-600">
            Hệ sinh thái tiện ích tích hợp toàn diện phục vụ nông dân, khuyến nông viên và doanh nghiệp.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featureCards.map((card, idx) => {
            const Content = (
              <div
                className={`relative flex flex-col justify-between rounded-2xl border p-5 shadow-xs transition-all hover:shadow-md hover:-translate-y-0.5 ${card.color} h-full`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/90 shadow-xs">
                      <Icon name={card.icon} size={20} />
                    </span>
                    <span className="rounded-full bg-white/80 px-2.5 py-0.5 text-[10px] font-bold shadow-2xs">
                      {card.badge}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-bold text-gray-900">{card.title}</h3>
                  <p className="mt-1 text-xs text-gray-600 leading-relaxed">{card.desc}</p>
                </div>
                <div className="mt-4 flex items-center gap-1 text-xs font-bold text-[#2f6b3a]">
                  <span>Mở phân hệ</span>
                  <Icon name="arrow-right" size={14} />
                </div>
              </div>
            )

            if (card.onClick) {
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={card.onClick}
                  className="text-left w-full h-full block"
                >
                  {Content}
                </button>
              )
            }

            return (
              <a key={idx} href={card.href} className="block h-full">
                {Content}
              </a>
            )
          })}
        </div>
      </section>

      {/* ============================================================== */}
      {/* 3. THƯ VIỆN CÂY TRỒNG                                          */}
      {/* ============================================================== */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#2f6b3a]">
              Thổ Nhưỡng &amp; Khí Hậu
            </span>
            <h2 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
              Thư Viện Cây Trồng Chủ Lực Quảng Trị
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              Quy trình kỹ thuật chi tiết theo đặc thù từng vùng gò đồi, đồng bằng và miền núi.
            </p>
          </div>
          <a
            href="#/cay-trong"
            className="flex items-center gap-1 text-xs font-bold text-[#2f6b3a] hover:underline"
          >
            <span>Xem tất cả danh mục cây trồng</span>
            <Icon name="arrow-right" size={14} />
          </a>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CROPS_DATA.slice(0, 6).map((crop) => (
            <div
              key={crop.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xs transition-all hover:shadow-lg hover:border-emerald-300"
            >
              <div className="relative h-48 w-full overflow-hidden bg-gray-100">
                <img
                  src={crop.imageUrl}
                  alt={crop.name}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <span className="absolute top-3 right-3 rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-bold text-[#2f6b3a] shadow-xs">
                  {crop.categoryLabel}
                </span>
                <span className="absolute bottom-3 left-3 rounded-md bg-black/65 px-2 py-0.5 text-[11px] font-medium text-white">
                  {crop.regions[0]}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5 space-y-3">
                <div>
                  <h3 className="text-lg font-bold text-gray-900 group-hover:text-[#2f6b3a] transition-colors">
                    {crop.name}
                  </h3>
                  <p className="text-xs italic text-gray-500">{crop.scientificName}</p>
                  <p className="mt-2 text-xs text-gray-600 line-clamp-2 leading-relaxed">
                    {crop.summary}
                  </p>
                </div>

                <div className="border-t border-gray-100 pt-3 flex items-center justify-between text-xs">
                  <span className="font-semibold text-emerald-800">
                    Năng suất: {crop.yield}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedCrop(crop)}
                    className="font-bold text-[#2f6b3a] hover:underline"
                  >
                    Xem chi tiết
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ============================================================== */}
      {/* 4. TRÍ TUỆ NHÂN TẠO (AI HIGHLIGHT)                              */}
      {/* ============================================================== */}
      <section className="bg-gradient-to-br from-[#23582c] to-[#173b1d] py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-2 mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-300">
              Công Nghệ Đột Phá
            </span>
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              2 Phương Thức Tương Tác Trí Tuệ Nhân Tạo
            </h2>
            <p className="text-sm text-emerald-100/80">
              Thiết kế đơn giản, thân thiện cho mọi đối tượng từ nông dân lớn tuổi đến học sinh và cán bộ kỹ thuật.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {/* Box 1: Voice & Chat */}
            <div className="rounded-3xl border border-emerald-500/30 bg-white/10 p-8 backdrop-blur-md flex flex-col justify-between">
              <div>
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-400 text-emerald-950 shadow-md mb-6">
                  <Icon name="mic" size={28} />
                </div>
                <h3 className="text-xl font-bold text-white">1. Hỏi đáp bằng lời nói &amp; chữ viết</h3>
                <p className="mt-2 text-sm text-emerald-100 leading-relaxed">
                  Bấm nút micro trên điện thoại và nói tự nhiên bằng tiếng Việt. Trợ lý AI nghe hiểu, trích dẫn tài liệu
                  khuyến nông chính xác và có nút "Nghe" đọc to câu trả lời cho bà con thuận tiện khi đang làm vườn.
                </p>
                <div className="mt-4 rounded-xl bg-black/20 p-3 text-xs text-emerald-200 border border-emerald-400/20">
                  <p className="font-semibold text-white">Ví dụ câu hỏi mẫu:</p>
                  <p className="italic mt-1">"Hồ tiêu Vĩnh Linh đang bị vàng lá thối rễ, tôi nên xử lý Trichoderma thế nào?"</p>
                </div>
              </div>
              <div className="mt-6">
                <a
                  href="#/tro-ly-ai"
                  className="flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-xs font-bold text-emerald-950 shadow hover:bg-emerald-100 transition-colors"
                >
                  <Icon name="sparkles" size={16} />
                  <span>Trò Chuyện Ngay Với AI</span>
                </a>
              </div>
            </div>

            {/* Box 2: Image Recognition */}
            <div className="rounded-3xl border border-emerald-500/30 bg-white/10 p-8 backdrop-blur-md flex flex-col justify-between">
              <div>
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-300 text-teal-950 shadow-md mb-6">
                  <Icon name="camera" size={28} />
                </div>
                <h3 className="text-xl font-bold text-white">2. Gửi ảnh lá chẩn đoán sâu bệnh</h3>
                <p className="mt-2 text-sm text-emerald-100 leading-relaxed">
                  Chụp ảnh lá cây bị đốm, cháy rầy hoặc khảm lá bằng điện thoại. AI phân tích các đặc trưng thị giác,
                  đối chiếu bộ dữ liệu dịch hại Quảng Trị và gợi ý phác đồ phòng ngừa sinh học IPM kịp thời.
                </p>
                <div className="mt-4 rounded-xl bg-black/20 p-3 text-xs text-emerald-200 border border-emerald-400/20">
                  <p className="font-semibold text-white">Độ chính xác cao:</p>
                  <p className="mt-1">Nhận diện rầy nâu hại lúa, bệnh chết nhanh hồ tiêu, thán thư cà phê Khe Sanh...</p>
                </div>
              </div>
              <div className="mt-6">
                <a
                  href="#/nhan-dien-anh"
                  className="flex items-center justify-center gap-2 rounded-xl bg-emerald-400 px-5 py-3 text-xs font-bold text-emerald-950 shadow hover:bg-emerald-300 transition-colors"
                >
                  <Icon name="camera" size={16} />
                  <span>Tải Ảnh Chẩn Đoán Bệnh</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 5. THỜI TIẾT QUẢNG TRỊ HÔM NAY                                 */}
      {/* ============================================================== */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#2f6b3a]">
              Khí Tượng Nông Vụ
            </span>
            <h2 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
              Thời Tiết Quảng Trị Hôm Nay
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              Dữ liệu khí tượng cập nhật liên tục kèm khuyến nghị việc cần làm ngoài đồng ruộng.
            </p>
          </div>
          <a
            href="#/thoi-tiet"
            className="flex items-center gap-1 text-xs font-bold text-[#2f6b3a] hover:underline"
          >
            <span>Dự báo 10 huyện thị</span>
            <Icon name="arrow-right" size={14} />
          </a>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Main Weather Card */}
          <div className="lg:col-span-5 rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50 via-white to-emerald-50/30 p-6 shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-gray-900">{currentWeather.name}</h3>
                  <p className="text-xs text-gray-500">Cập nhật: {currentWeather.updateTime}</p>
                </div>
                <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-bold text-[#2f6b3a]">
                  {currentWeather.condition}
                </span>
              </div>

              <div className="mt-6 flex items-center gap-4">
                <span className="text-5xl font-extrabold text-[#2f6b3a]">{currentWeather.temp}°C</span>
                <div className="text-xs text-gray-600 space-y-0.5">
                  <p>Cảm giác như: <span className="font-bold text-gray-900">{currentWeather.feelsLike}°C</span></p>
                  <p>Độ ẩm đất/không khí: <span className="font-bold text-gray-900">{currentWeather.humidity}%</span></p>
                  <p>Chỉ số UV: <span className="font-bold text-gray-900">{currentWeather.uvIndex} (Cao)</span></p>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-2 border-t border-emerald-100 pt-4 text-center">
                <div className="rounded-lg bg-white p-2 border border-emerald-100">
                  <p className="text-[10px] text-gray-500">Gió</p>
                  <p className="text-xs font-bold text-gray-900">{currentWeather.windSpeedKmh} km/h</p>
                </div>
                <div className="rounded-lg bg-white p-2 border border-emerald-100">
                  <p className="text-[10px] text-gray-500">Lượng mưa</p>
                  <p className="text-xs font-bold text-gray-900">{currentWeather.rainfallMm} mm</p>
                </div>
                <div className="rounded-lg bg-white p-2 border border-emerald-100">
                  <p className="text-[10px] text-gray-500">Không khí</p>
                  <p className="text-xs font-bold text-emerald-800">AQI 38 (Tốt)</p>
                </div>
              </div>
            </div>

            {/* 5-day mini forecast */}
            <div className="mt-6 border-t border-emerald-100 pt-4">
              <p className="text-xs font-bold text-gray-700 mb-2">Dự báo 5 ngày tới:</p>
              <div className="grid grid-cols-5 gap-1.5 text-center">
                {FIVE_DAY_FORECAST.slice(0, 5).map((f, i) => (
                  <div key={i} className="rounded-lg bg-white/80 p-2 border border-emerald-50 text-[11px]">
                    <p className="font-medium text-gray-500">{f.day}</p>
                    <p className="my-1 font-bold text-[#2f6b3a]">{f.tempMax}°</p>
                    <p className="text-[10px] text-blue-600">{f.rainProbability}% mưa</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 3 Farming recommendations */}
          <div className="lg:col-span-7 flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-6 shadow-xs">
            <div>
              <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                <Icon name="check-circle" size={20} className="text-[#2f6b3a]" />
                <span>3 Gợi Ý Công Việc Đồng Án Cụ Thể Theo Thời Tiết</span>
              </h3>
              <p className="text-xs text-gray-500 mt-0.5">
                Khuyến cáo kỹ thuật phù hợp với điều kiện nhiệt độ và độ ẩm hôm nay tại Quảng Trị.
              </p>

              <div className="mt-5 space-y-3.5">
                {TOP_3_FARMING_TASKS.map((task, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-emerald-100 bg-emerald-50/40 p-4 transition-colors hover:bg-emerald-50"
                  >
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-bold text-gray-900 flex items-center gap-2">
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#2f6b3a] text-white text-[11px] font-bold">
                          {idx + 1}
                        </span>
                        <span>{task.title}</span>
                      </h4>
                      <span className="rounded-md bg-white px-2 py-0.5 text-[10px] font-bold text-emerald-800 border border-emerald-200">
                        {task.tag}
                      </span>
                    </div>
                    <p className="mt-2 text-xs text-gray-600 leading-relaxed pl-7">
                      {task.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
              <span>Nguồn: Đài Khí tượng Thủy văn tỉnh Quảng Trị</span>
              <a href="#/thoi-tiet" className="font-bold text-[#2f6b3a] hover:underline">
                Xem lịch mùa vụ chi tiết
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 6. TRA CỨU SÂU BỆNH                                            */}
      {/* ============================================================== */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#2f6b3a]">
              Bảo Vệ Thực Vật Sinh Học
            </span>
            <h2 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
              Tra Cứu Nhanh Sâu Bệnh &amp; Biện Pháp IPM
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              Phát hiện sớm các triệu chứng thực địa và phòng trừ bằng chế phẩm sinh học an toàn.
            </p>
          </div>
          <a
            href="#/sau-benh"
            className="flex items-center gap-1 text-xs font-bold text-[#2f6b3a] hover:underline"
          >
            <span>Kho dữ liệu sâu bệnh toàn diện</span>
            <Icon name="arrow-right" size={14} />
          </a>
        </div>

        {/* Symptom filter chips */}
        <div className="flex flex-wrap items-center gap-2 mb-6">
          <span className="text-xs font-bold text-gray-600 mr-1">Lọc theo triệu chứng:</span>
          <button
            type="button"
            onClick={() => setActiveSymptom('all')}
            className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
              activeSymptom === 'all'
                ? 'bg-[#2f6b3a] text-white shadow-xs'
                : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
            }`}
          >
            Tất cả
          </button>
          {PEST_SYMPTOMS_MAP.map((sym) => (
            <button
              key={sym.key}
              type="button"
              onClick={() => setActiveSymptom(sym.key)}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                activeSymptom === sym.key
                  ? 'bg-[#2f6b3a] text-white shadow-xs'
                  : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
              }`}
            >
              {sym.label}
            </button>
          ))}
        </div>

        {/* Pest Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredPests.map((pest) => (
            <div
              key={pest.id}
              className="group flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-5 shadow-xs transition-all hover:shadow-md hover:border-emerald-300"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-[#2f6b3a]">
                    {pest.cropTarget}
                  </span>
                  <span className="rounded-full bg-rose-100 px-2 py-0.5 text-[10px] font-bold text-rose-800">
                    {pest.severity === 'nguy_hiem' ? 'Nguy hiểm' : 'Cần phòng trừ'}
                  </span>
                </div>

                <h3 className="mt-3 text-base font-bold text-gray-900 group-hover:text-[#2f6b3a] transition-colors">
                  {pest.name}
                </h3>
                <p className="text-[11px] italic text-gray-500">{pest.scientificName}</p>

                <p className="mt-2 text-xs text-gray-600 line-clamp-3 leading-relaxed">
                  {pest.damageDesc}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-xs">
                <button
                  type="button"
                  onClick={() => setSelectedPest(pest)}
                  className="font-semibold text-gray-600 hover:text-gray-900"
                >
                  Xem triệu chứng
                </button>
                <a
                  href={`#/tro-ly-ai?q=${encodeURIComponent(pest.suggestedPrompt)}`}
                  className="font-bold text-[#2f6b3a] hover:underline flex items-center gap-1"
                >
                  <span>Hỏi cách trị</span>
                  <Icon name="arrow-right" size={12} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ============================================================== */}
      {/* 7. KHO KIẾN THỨC CANH TÁC                                     */}
      {/* ============================================================== */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#2f6b3a]">
              Chuyên Đề Khuyến Nông
            </span>
            <h2 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
              Kho Kiến Thức Canh Tác 6 Chuyên Đề
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              Bài viết hướng dẫn kỹ thuật từng bước chuẩn hóa từ Chi cục Trồng trọt và Bảo vệ thực vật.
            </p>
          </div>
          <a
            href="#/kien-thuc"
            className="flex items-center gap-1 text-xs font-bold text-[#2f6b3a] hover:underline"
          >
            <span>Tất cả bài viết kỹ thuật</span>
            <Icon name="arrow-right" size={14} />
          </a>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {KNOWLEDGE_ARTICLES.slice(0, 6).map((art) => (
            <div
              key={art.id}
              className="flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-6 shadow-xs transition-all hover:shadow-md hover:border-emerald-300"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="rounded-md bg-emerald-100 px-2 py-0.5 font-bold text-[#2f6b3a]">
                    {art.categoryName}
                  </span>
                  <span className="text-gray-500 font-medium">{art.readTime}</span>
                </div>

                <h3 className="text-base font-bold text-gray-900 line-clamp-2 leading-snug">
                  {art.title}
                </h3>

                <p className="text-xs text-gray-600 line-clamp-3 leading-relaxed">
                  {art.summary}
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-gray-100 flex items-center justify-between text-xs">
                <span className="text-gray-500 truncate max-w-[180px]">
                  {art.authorOrSource}
                </span>
                <a
                  href={`#/kien-thuc?id=${art.id}`}
                  className="font-bold text-[#2f6b3a] hover:underline shrink-0"
                >
                  Đọc tiếp →
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ============================================================== */}
      {/* 8. CTA ĐỒNG HÀNH & KÊU GỌI                                     */}
      {/* ============================================================== */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#1f4a28] via-[#2f6b3a] to-[#256d33] px-6 py-12 text-white shadow-xl sm:px-12 sm:py-16">
          <div className="relative z-10 max-w-2xl space-y-4">
            <span className="rounded-full bg-white/20 px-3.5 py-1 text-xs font-bold text-emerald-100">
              Đồng Hành Cùng Nhà Nông Quảng Trị
            </span>
            <h2 className="text-2xl font-extrabold sm:text-4xl leading-tight">
              Sẵn Sàng Cho Mùa Vụ Nông Nghiệp Thông Minh?
            </h2>
            <p className="text-sm text-emerald-100/90 leading-relaxed sm:text-base">
              Đăng nhập với mã truy cập nhóm của hợp tác xã để kích hoạt trọn bộ tính năng trợ lý AI,
              hoặc khám phá ngay kho dữ liệu kỹ thuật hoàn toàn miễn phí.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={onOpenLogin}
                className="flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-[#1f4a28] shadow hover:bg-emerald-50 transition-colors"
              >
                <Icon name="key" size={18} />
                <span>Đăng Nhập Mã Truy Cập</span>
              </button>
              <a
                href="#/tro-ly-ai"
                className="flex items-center gap-2 rounded-xl border border-white/40 bg-white/10 px-6 py-3.5 text-sm font-bold text-white shadow hover:bg-white/20 transition-colors"
              >
                <Icon name="sparkles" size={18} />
                <span>Khám Phá Trợ Lý AI</span>
              </a>
            </div>
          </div>

          {/* Decorative Leaf Icon Background */}
          <div className="absolute -right-8 -bottom-10 opacity-15 pointer-events-none text-white">
            <Icon name="plant" size={260} />
          </div>
        </div>
      </section>

      {/* Quick Modal Xem Cây Trồng */}
      {selectedCrop && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl border border-gray-100">
            <button
              type="button"
              onClick={() => setSelectedCrop(null)}
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-gray-400 hover:bg-gray-100 hover:text-gray-700"
            >
              <Icon name="close" size={20} />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <span className="rounded-lg bg-emerald-100 px-2.5 py-1 text-xs font-bold text-[#2f6b3a]">
                {selectedCrop.categoryLabel}
              </span>
              <span className="text-xs text-gray-500 font-medium">
                Địa bàn: {selectedCrop.regions.join(', ')}
              </span>
            </div>

            <h3 className="text-2xl font-bold text-gray-900">{selectedCrop.name}</h3>
            <p className="text-xs italic text-gray-500 mb-4">{selectedCrop.scientificName}</p>

            <div className="space-y-4 text-xs text-gray-700">
              <div className="rounded-xl bg-emerald-50 p-3">
                <p className="font-bold text-emerald-950">Thời vụ canh tác:</p>
                <p className="mt-0.5">{selectedCrop.season}</p>
              </div>

              <div>
                <p className="font-bold text-gray-900 uppercase">Quy trình bón phân:</p>
                <ul className="mt-1 list-disc pl-5 space-y-1">
                  {selectedCrop.fertilizing.map((f, i) => (
                    <li key={i}>{f}</li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="font-bold text-gray-900 uppercase">Kỹ thuật trồng:</p>
                <ul className="mt-1 list-disc pl-5 space-y-1">
                  {selectedCrop.plantingTechnique.map((p, i) => (
                    <li key={i}>{p}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 flex justify-between items-center border-t border-gray-100 pt-4">
              <a
                href={`#/tro-ly-ai?q=${encodeURIComponent(`Tôi muốn tìm hiểu kỹ thuật trồng và bón phân cho ${selectedCrop.name} tại Quảng Trị?`)}`}
                className="flex items-center gap-2 rounded-xl bg-[#2f6b3a] px-4 py-2.5 text-xs font-bold text-white shadow hover:bg-[#1f4a28]"
              >
                <Icon name="sparkles" size={15} />
                <span>Hỏi AI về cây trồng này</span>
              </a>
              <button
                type="button"
                onClick={() => setSelectedCrop(null)}
                className="rounded-xl border border-gray-300 px-4 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-50"
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Quick Modal Xem Sâu Bệnh */}
      {selectedPest && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl border border-gray-100">
            <button
              type="button"
              onClick={() => setSelectedPest(null)}
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-gray-400 hover:bg-gray-100 hover:text-gray-700"
            >
              <Icon name="close" size={20} />
            </button>

            <span className="rounded-lg bg-rose-100 px-2.5 py-1 text-xs font-bold text-rose-800">
              Đối tượng hại: {selectedPest.cropTarget}
            </span>
            <h3 className="mt-3 text-2xl font-bold text-gray-900">{selectedPest.name}</h3>
            <p className="text-xs italic text-gray-500 mb-4">{selectedPest.scientificName}</p>

            <div className="space-y-4 text-xs text-gray-700">
              <div>
                <p className="font-bold text-gray-900 uppercase">Triệu chứng nhận biết:</p>
                <ul className="mt-1 list-disc pl-5 space-y-1">
                  {selectedPest.symptoms.map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl bg-emerald-50 p-3 border border-emerald-200">
                <p className="font-bold text-emerald-950">Biện pháp sinh học phòng trừ:</p>
                <ul className="mt-1 list-disc pl-5 space-y-1">
                  {selectedPest.bioRemedies.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl bg-amber-50 p-3 border border-amber-200 text-amber-900">
                <p className="font-bold">Cảnh báo hóa chất:</p>
                <p className="mt-0.5">{selectedPest.chemicalCaution}</p>
              </div>
            </div>

            <div className="mt-6 flex justify-between items-center border-t border-gray-100 pt-4">
              <a
                href={`#/tro-ly-ai?q=${encodeURIComponent(selectedPest.suggestedPrompt)}`}
                className="flex items-center gap-2 rounded-xl bg-[#2f6b3a] px-4 py-2.5 text-xs font-bold text-white shadow hover:bg-[#1f4a28]"
              >
                <Icon name="sparkles" size={15} />
                <span>Hỏi AI cách phòng trị dứt điểm</span>
              </a>
              <button
                type="button"
                onClick={() => setSelectedPest(null)}
                className="rounded-xl border border-gray-300 px-4 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-50"
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
