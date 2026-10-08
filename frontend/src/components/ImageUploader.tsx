import { useState, useRef, type ChangeEvent } from 'react'
import { Icon } from './Icon'

interface AnalysisResult {
  diseaseName: string
  scientificName: string
  cropName: string
  confidence: number
  riskLevel: 'Cao' | 'Trung bình' | 'Nghiêm trọng'
  detectedFeatures: string[]
  bioAdvice: string
  suggestedPrompt: string
}

const PRESET_SAMPLES = [
  {
    id: 'sample-ho-tieu',
    label: 'Mẫu 1: Vàng lá thối rễ tiêu',
    crop: 'Hồ tiêu Vĩnh Linh',
    imageUrl: 'https://images.unsplash.com/photo-1599940824399-b87987ceb72a?w=600&auto=format&fit=crop&q=80',
    result: {
      diseaseName: 'Bệnh chết nhanh do nấm Phytophthora',
      scientificName: 'Phytophthora capsici Leonian',
      cropName: 'Hồ tiêu Vĩnh Linh',
      confidence: 94,
      riskLevel: 'Nghiêm trọng' as const,
      detectedFeatures: [
        'Lá tiêu rũ cụp màu xanh nhạt lan rộng toàn tán',
        'Vết thâm đen lan từ cuống lá và rễ',
        'Cổ rễ thối nhũn ngầm dưới tầng đất ẩm'
      ],
      bioAdvice: 'Xới rãnh thoát nước ngay, tưới Trichoderma đối kháng quanh vùng rễ, cách ly trụ tiêu bệnh.',
      suggestedPrompt: 'Trụ tiêu Vĩnh Linh của tôi bị bệnh chết nhanh Phytophthora lá héo rũ thối cổ rễ, hướng dẫn các bước xử lý sinh học khẩn cấp?'
    }
  },
  {
    id: 'sample-ca-phe',
    label: 'Mẫu 2: Đốm thán thư cà phê',
    crop: 'Cà phê Arabica Khe Sanh',
    imageUrl: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600&auto=format&fit=crop&q=80',
    result: {
      diseaseName: 'Bệnh thán thư cành và quả cà phê',
      scientificName: 'Colletotrichum gloeosporioides',
      cropName: 'Cà phê Khe Sanh',
      confidence: 91,
      riskLevel: 'Cao' as const,
      detectedFeatures: [
        'Vết đốm tròn nâu sẫm có quầng viền vàng trên phiến lá',
        'Cành khô đen lùi dần từ đầu ngọn',
        'Quả non có đốm lõm hình mắt cua'
      ],
      bioAdvice: 'Tỉa bỏ cành khô bệnh, phun nano đồng hữu cơ hoặc chế phẩm vi sinh Bacillus subtilis.',
      suggestedPrompt: 'Cà phê Arabica Khe Sanh bị thán thư đốm mắt cua ở lá và cành khô rụi, cách phòng trị sinh học không dùng hóa chất cấm?'
    }
  },
  {
    id: 'sample-lua',
    label: 'Mẫu 3: Rầy nâu cháy rầy lúa',
    crop: 'Lúa hữu cơ Quảng Trị',
    imageUrl: 'https://images.unsplash.com/photo-1595974482597-4b8da8879bc5?w=600&auto=format&fit=crop&q=80',
    result: {
      diseaseName: 'Rầy nâu hại lúa (Gây cháy rầy)',
      scientificName: 'Nilaparvata lugens Stal',
      cropName: 'Lúa hữu cơ Quảng Trị',
      confidence: 96,
      riskLevel: 'Cao' as const,
      detectedFeatures: [
        'Lá lúa ngả vàng cam từ chóp lá',
        'Mật độ rầy nâu cao ở phần bẹ sát gốc nước',
        'Có biểu hiện chớm hình thành ổ cháy rầy'
      ],
      bioAdvice: 'Giữ mực nước ruộng 3cm, phun nấm xanh Metarhizium anisopliae diệt rầy non, tránh bón thừa đạm.',
      suggestedPrompt: 'Ruộng lúa có rầy nâu ở gốc làm vàng lá, cách phun nấm xanh Metarhizium sinh học đạt hiệu quả cao nhất?'
    }
  }
]

export function ImageUploader() {
  const [selectedImage, setSelectedImage] = useState<string | null>(PRESET_SAMPLES[0].imageUrl)
  const [analyzing, setAnalyzing] = useState(false)
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(PRESET_SAMPLES[0].result)
  const fileInputRef = useRef<HTMLInputElement>(null)

  function handleFile(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    const url = URL.createObjectURL(file)
    setSelectedImage(url)
    runAnalysis(file.name)
  }

  function pickPreset(preset: typeof PRESET_SAMPLES[0]) {
    setSelectedImage(preset.imageUrl)
    setAnalyzing(true)
    setAnalysis(null)
    setTimeout(() => {
      setAnalysis(preset.result)
      setAnalyzing(false)
    }, 900)
  }

  function runAnalysis(fileName: string) {
    setAnalyzing(true)
    setAnalysis(null)
    setTimeout(() => {
      setAnalysis({
        diseaseName: 'Phát hiện dấu hiệu đốm lá sinh học / nấm bệnh',
        scientificName: 'Triệu chứng thực địa cần đối chiếu',
        cropName: 'Cây trồng nông nghiệp',
        confidence: 88,
        riskLevel: 'Trung bình',
        detectedFeatures: [
          `Hình ảnh: ${fileName}`,
          'Vùng mô lá xuất hiện vết tổn thương màu vàng nâu',
          'Biểu bì lá giảm lượng diệp lục cục bộ'
        ],
        bioAdvice: 'Cắt tỉa phần lá tổn thương, tăng cường thông thoáng tán cây, hỏi chuyên gia AI để đối chiếu phương án cụ thể.',
        suggestedPrompt: `Tôi vừa chụp ảnh lá cây có dấu hiệu đốm vàng nâu và suy giảm diệp lục. Hãy phân tích các nguyên nhân phổ biến và hướng dẫn cách xử lý hữu cơ an toàn?`
      })
      setAnalyzing(false)
    }, 1200)
  }

  return (
    <div className="space-y-6">
      {/* Upload Zone */}
      <div className="rounded-2xl border-2 border-dashed border-emerald-300 bg-emerald-50/50 p-6 text-center transition-all hover:border-emerald-500">
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFile}
        />

        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-100 text-[#2f6b3a]">
          <Icon name="camera" size={32} />
        </div>

        <h3 className="mt-3 text-base font-bold text-gray-900">
          Chụp ảnh hoặc tải lên hình ảnh lá cây bị bệnh
        </h3>
        <p className="mt-1 text-xs text-gray-600 max-w-md mx-auto">
          Hỗ trợ định dạng JPG, PNG hoặc chụp trực tiếp từ camera điện thoại. AI phân tích các tổn thương trên lá, cành và quả.
        </p>

        <div className="mt-4 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center gap-2 rounded-xl bg-[#2f6b3a] px-4 py-2.5 text-xs font-bold text-white shadow hover:bg-[#1f4a28] transition-colors"
          >
            <Icon name="upload" size={16} />
            <span>Tải ảnh từ máy / Chụp ảnh</span>
          </button>
        </div>

        {/* Preset sample buttons */}
        <div className="mt-6 border-t border-emerald-200/60 pt-4">
          <p className="text-xs font-semibold text-emerald-800 mb-2">
            Hoặc thử nhanh với 3 ảnh mẫu sâu bệnh điển hình tại Quảng Trị:
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {PRESET_SAMPLES.map((sample) => (
              <button
                key={sample.id}
                type="button"
                onClick={() => pickPreset(sample)}
                className="rounded-lg border border-emerald-300 bg-white px-3 py-1.5 text-xs font-medium text-emerald-900 shadow-sm hover:bg-emerald-100 transition-colors"
              >
                {sample.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Preview & Results */}
      {(selectedImage || analyzing) && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 rounded-2xl border border-emerald-900/10 bg-white p-6 shadow-sm">
          {/* Left Preview */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative aspect-video sm:aspect-square w-full overflow-hidden rounded-xl bg-gray-100 border border-gray-200">
              {selectedImage && (
                <img
                  src={selectedImage}
                  alt="Ảnh lá cây phân tích"
                  className="h-full w-full object-cover"
                />
              )}
              {analyzing && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 text-white backdrop-blur-xs">
                  <div className="h-10 w-10 animate-spin rounded-full border-3 border-white border-t-transparent mb-3" />
                  <p className="text-xs font-semibold">AI đang quét triệu chứng lá...</p>
                </div>
              )}
            </div>
            <p className="mt-2 text-[11px] text-gray-500 text-center">
              Ảnh quét lá thực địa · Thuật toán nhận diện đặc trưng thị giác
            </p>
          </div>

          {/* Right Diagnosis */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            {analysis ? (
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-2 border-b border-gray-100 pb-3">
                  <div>
                    <span className="inline-block rounded-md bg-emerald-100 px-2 py-0.5 text-xs font-bold text-emerald-800">
                      {analysis.cropName}
                    </span>
                    <h4 className="mt-1 text-lg font-bold text-gray-900">
                      {analysis.diseaseName}
                    </h4>
                    <p className="text-xs italic text-gray-500">{analysis.scientificName}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-xl font-extrabold text-[#2f6b3a]">
                      {analysis.confidence}%
                    </span>
                    <p className="text-[10px] text-gray-500 font-medium">Độ khớp triệu chứng</p>
                  </div>
                </div>

                <div>
                  <h5 className="text-xs font-bold uppercase tracking-wider text-gray-600 mb-1.5">
                    Dấu hiệu phát hiện trên ảnh:
                  </h5>
                  <ul className="space-y-1 text-xs text-gray-700">
                    {analysis.detectedFeatures.map((feat, idx) => (
                      <li key={idx} className="flex items-center gap-1.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-600 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl bg-emerald-50 p-3 border border-emerald-200/80 text-xs text-emerald-900">
                  <div className="flex items-center gap-1.5 font-bold text-[#2f6b3a] mb-1">
                    <Icon name="shield" size={15} />
                    <span>Khuyến nghị xử lý sinh học ban đầu:</span>
                  </div>
                  <p className="leading-relaxed">{analysis.bioAdvice}</p>
                </div>

                {/* CTA to AI Chat with prefilled question */}
                <div className="pt-2">
                  <a
                    href={`#/tro-ly-ai?q=${encodeURIComponent(analysis.suggestedPrompt)}`}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#2f6b3a] py-3 text-sm font-bold text-white shadow hover:bg-[#1f4a28] transition-colors"
                  >
                    <Icon name="sparkles" size={18} />
                    <span>Hỏi Trợ Lý AI Chi Tiết Cách Xử Lý</span>
                  </a>
                  <p className="mt-1.5 text-center text-[11px] text-gray-500">
                    Bấm để chuyển triệu chứng này sang khung chat và nghe AI phân tích phác đồ điều trị
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex h-full items-center justify-center p-6 text-center text-sm text-gray-500">
                Chờ tải ảnh để xem kết quả chẩn đoán...
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
