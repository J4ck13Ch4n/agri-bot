import { ImageUploader } from '../components/ImageUploader'

export function ImageRecognitionPage() {
  const photoGuides = [
    {
      title: 'Chụp cận cảnh vết bệnh',
      desc: 'Đặt ống kính cách lá 15-25cm, lấy nét trực tiếp vào vết đốm hoặc ổ rầy.',
      icon: 'ri-focus-3-line',
    },
    {
      title: 'Ánh sáng tự nhiên rõ ràng',
      desc: 'Nên chụp vào buổi sáng hoặc chiều râm, tránh chụp ngược sáng hoặc bóng đổ tối.',
      icon: 'ri-sun-line',
    },
    {
      title: 'Lá còn tươi trên cây',
      desc: 'Ưu tiên chụp lá chớm bị bệnh đang gắn trên cành để AI nhận dạng đúng màu sắc mô bệnh.',
      icon: 'ri-leaf-line',
    },
    {
      title: 'Chụp cả mặt trên và mặt dưới',
      desc: 'Nhiều loài rầy nâu, rệp sáp và nhện đỏ cư trú ở mặt dưới phiến lá.',
      icon: 'ri-bug-line',
    },
  ]

  return (
    <div className="mx-auto max-w-5xl px-4 md:px-8 py-8 md:py-12 space-y-10">
      {/* Header */}
      <div className="border-b border-background-200 pb-8 text-center max-w-2xl mx-auto">
        <span className="inline-flex items-center gap-2 text-accent-700 text-sm font-semibold mb-3">
          <i className="ri-camera-lens-line" />
          Nhận diện hình ảnh
        </span>
        <h1 className="font-heading font-bold text-2xl md:text-4xl text-foreground-950 mb-4">
          Chẩn đoán sâu bệnh qua ảnh chụp
        </h1>
        <p className="text-foreground-600 text-base md:text-lg leading-relaxed">
          Chụp hoặc tải ảnh lá, cây, quả để AI phân tích dấu hiệu bất thường và gợi ý hướng xử lý an toàn cho nông dân Quảng Trị.
        </p>
      </div>

      {/* Main Image Uploader */}
      <ImageUploader />

      {/* Photography Guide for Farmers */}
      <div className="rounded-lg border border-background-200 bg-background-50 p-6 md:p-8">
        <h2 className="font-heading font-semibold text-lg text-foreground-950 mb-6 flex items-center gap-2">
          <i className="ri-information-line text-primary-700 text-xl" />
          Mẹo chụp ảnh thực địa giúp AI nhận diện chính xác
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {photoGuides.map((guide, idx) => (
            <div key={idx} className="p-4 rounded-lg bg-background-100 border border-background-200/60">
              <span className="w-10 h-10 flex items-center justify-center rounded-lg bg-background-50 text-primary-700 mb-3 shadow-2xs">
                <i className={`${guide.icon} text-xl`} />
              </span>
              <h3 className="font-heading font-semibold text-sm text-foreground-950 mb-1">{guide.title}</h3>
              <p className="text-xs text-foreground-600 leading-relaxed">{guide.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
