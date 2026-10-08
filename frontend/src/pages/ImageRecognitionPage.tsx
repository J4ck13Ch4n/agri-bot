import { Icon } from '../components/Icon'
import { ImageUploader } from '../components/ImageUploader'

export function ImageRecognitionPage() {
  const photoGuides = [
    {
      title: 'Chụp cận cảnh vết bệnh',
      desc: 'Đặt ống kính cách lá 15-25cm, lấy nét trực tiếp vào vết đốm hoặc ổ rầy.',
      icon: 'camera',
    },
    {
      title: 'Ánh sáng tự nhiên rõ ràng',
      desc: 'Nên chụp vào buổi sáng hoặc chiều râm, tránh chụp ngược sáng hoặc bóng đổ tối.',
      icon: 'sun',
    },
    {
      title: 'Lá còn tươi trên cây',
      desc: 'Ưu tiên chụp lá chớm bị bệnh đang gắn trên cành để AI nhận dạng đúng màu sắc mô bệnh.',
      icon: 'leaf',
    },
    {
      title: 'Chụp cả mặt trên và mặt dưới',
      desc: 'Nhiều loài rầy nâu, rệp sáp và nhện đỏ cư trú ở mặt dưới phiến lá.',
      icon: 'bug',
    },
  ]

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8 space-y-10">
      {/* Header */}
      <div className="border-b border-gray-200 pb-6 text-center max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3.5 py-1 text-xs font-bold text-[#2f6b3a] mb-2">
          <Icon name="camera" size={15} />
          <span>Thị Giác Máy Tính AI Nông Nghiệp</span>
        </div>
        <h1 className="text-2xl font-extrabold text-gray-900 sm:text-4xl">
          Chẩn Đoán Bệnh Cây Trồng Qua Hình Ảnh
        </h1>
        <p className="mt-2 text-sm text-gray-600">
          Tải lên hoặc chụp ảnh lá cây có dấu hiệu bất thường. Hệ thống AI phân tích tổn thương,
          đối chiếu mô hình dịch hại Quảng Trị và đưa ra khuyến nghị xử lý tức thì.
        </p>
      </div>

      {/* Main Image Uploader Component */}
      <ImageUploader />

      {/* Photography Guide for Farmers */}
      <div className="rounded-3xl border border-gray-200 bg-white p-6 sm:p-8 shadow-xs">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2f6b3a] mb-2">
          <Icon name="info" size={16} />
          <span>Mẹo Chụp Ảnh Thực Địa Đạt Chuẩn</span>
        </div>
        <h2 className="text-lg font-bold text-gray-900 mb-6">
          Làm sao để ảnh chụp đạt độ chính xác cao nhất?
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {photoGuides.map((guide, idx) => (
            <div key={idx} className="rounded-2xl bg-emerald-50/50 p-4 border border-emerald-100/60">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#2f6b3a] shadow-xs mb-3">
                <Icon name={guide.icon} size={20} />
              </span>
              <h3 className="text-sm font-bold text-gray-900">{guide.title}</h3>
              <p className="mt-1 text-xs text-gray-600 leading-relaxed">{guide.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
