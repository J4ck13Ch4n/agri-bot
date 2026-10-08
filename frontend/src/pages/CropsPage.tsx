import { useState } from 'react'
import { Icon } from '../components/Icon'
import { CROPS_DATA, type CropItem } from '../data/cropsData'

export function CropsPage() {
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [selectedCrop, setSelectedCrop] = useState<CropItem | null>(null)

  const categories = [
    { id: 'all', label: 'Tất cả cây trồng' },
    { id: 'luong_thuc', label: 'Cây lương thực' },
    { id: 'cong_nghiep', label: 'Cây công nghiệp' },
    { id: 'duoc_lieu_lam', label: 'Dược liệu & Lâm nghiệp' },
  ]

  const filtered = CROPS_DATA.filter((item) => {
    const matchCat = selectedCategory === 'all' || item.category === selectedCategory
    const matchSearch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.regions.some((r) => r.toLowerCase().includes(search.toLowerCase())) ||
      item.summary.toLowerCase().includes(search.toLowerCase())
    return matchCat && matchSearch
  })

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      {/* Header */}
      <div className="border-b border-gray-200 pb-6">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2f6b3a]">
          <Icon name="plant" size={16} />
          <span>Thư Viện Nông Nghiệp Quảng Trị</span>
        </div>
        <h1 className="mt-1 text-2xl font-extrabold text-gray-900 sm:text-4xl">
          Cây Trồng Chủ Lực &amp; Quy Trình Kỹ Thuật
        </h1>
        <p className="mt-2 text-sm text-gray-600 max-w-3xl">
          Tra cứu toàn diện các giống cây trồng đặc trưng tỉnh Quảng Trị: Hướng dẫn kỹ thuật từ làm đất,
          chọn giống, bón phân cân đối, tưới tiêu đến thu hoạch chuẩn hóa VietGAP và hữu cơ.
        </p>

        {/* Search & Filter Bar */}
        <div className="mt-6 flex flex-col sm:flex-row items-center gap-4">
          <div className="relative w-full sm:w-80">
            <Icon
              name="search"
              size={18}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Tìm theo tên cây, huyện thị..."
              className="w-full rounded-xl border border-gray-300 bg-white py-2.5 pl-10 pr-4 text-xs text-gray-900 placeholder:text-gray-400 focus:border-[#2f6b3a] focus:outline-none focus:ring-1 focus:ring-[#2f6b3a]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                  selectedCategory === cat.id
                    ? 'bg-[#2f6b3a] text-white shadow-xs'
                    : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Crops Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((crop) => (
          <div
            key={crop.id}
            className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-xs transition-all hover:shadow-lg hover:border-emerald-300"
          >
            <div>
              <div className="relative h-52 w-full overflow-hidden bg-gray-100">
                <img
                  src={crop.imageUrl}
                  alt={crop.name}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <span className="absolute top-3 right-3 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-[#2f6b3a] shadow-xs">
                  {crop.categoryLabel}
                </span>
                <div className="absolute bottom-3 left-3 flex flex-wrap gap-1">
                  {crop.regions.slice(0, 2).map((r, i) => (
                    <span key={i} className="rounded-md bg-black/60 px-2 py-0.5 text-[10px] font-medium text-white">
                      {r}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-6 space-y-3">
                <h2 className="text-xl font-bold text-gray-900 group-hover:text-[#2f6b3a] transition-colors">
                  {crop.name}
                </h2>
                <p className="text-xs italic text-gray-500">{crop.scientificName}</p>
                <p className="text-xs text-gray-600 line-clamp-3 leading-relaxed">
                  {crop.summary}
                </p>

                <div className="rounded-xl bg-emerald-50/70 p-3 text-xs space-y-1 text-emerald-950 border border-emerald-100">
                  <p><span className="font-bold">Mùa vụ:</span> {crop.season}</p>
                  <p><span className="font-bold">Năng suất:</span> {crop.yield}</p>
                </div>
              </div>
            </div>

            <div className="p-6 pt-0 flex gap-2">
              <button
                type="button"
                onClick={() => setSelectedCrop(crop)}
                className="flex-1 rounded-xl bg-emerald-100 py-2.5 text-xs font-bold text-[#2f6b3a] hover:bg-emerald-200 transition-colors"
              >
                Xem quy trình
              </button>
              <a
                href={`#/tro-ly-ai?q=${encodeURIComponent(`Tôi muốn tìm hiểu kỹ thuật canh tác cho ${crop.name} ở Quảng Trị?`)}`}
                className="flex items-center justify-center rounded-xl bg-[#2f6b3a] px-3 text-white hover:bg-[#1f4a28]"
                title="Hỏi AI về cây trồng này"
              >
                <Icon name="sparkles" size={16} />
              </a>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="rounded-3xl border border-dashed border-gray-300 p-12 text-center text-gray-500">
          Không tìm thấy cây trồng phù hợp với từ khóa "{search}".
        </div>
      )}

      {/* Modal Detail */}
      {selectedCrop && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs animate-fade-in"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-gray-100">
            <button
              type="button"
              onClick={() => setSelectedCrop(null)}
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full text-gray-400 hover:bg-gray-100 hover:text-gray-700"
            >
              <Icon name="close" size={20} />
            </button>

            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="rounded-lg bg-emerald-100 px-3 py-1 text-xs font-bold text-[#2f6b3a]">
                {selectedCrop.categoryLabel}
              </span>
              <span className="text-xs text-gray-500 font-medium">
                Vùng trồng: {selectedCrop.regions.join(', ')}
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
              {selectedCrop.name}
            </h2>
            <p className="text-sm italic text-gray-500 mb-6">{selectedCrop.scientificName}</p>

            <div className="space-y-6 text-xs text-gray-700">
              {/* Thổ nhưỡng & mùa vụ */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="rounded-2xl bg-emerald-50 p-4 border border-emerald-100">
                  <p className="font-bold text-emerald-950 mb-1 flex items-center gap-1.5">
                    <Icon name="sun" size={15} />
                    <span>Lịch thời vụ:</span>
                  </p>
                  <p className="leading-relaxed">{selectedCrop.season}</p>
                </div>
                <div className="rounded-2xl bg-amber-50 p-4 border border-amber-100">
                  <p className="font-bold text-amber-950 mb-1 flex items-center gap-1.5">
                    <Icon name="plant" size={15} />
                    <span>Thổ nhưỡng thích hợp:</span>
                  </p>
                  <p className="leading-relaxed">{selectedCrop.soil} - {selectedCrop.soilDesc}</p>
                </div>
              </div>

              {/* Kỹ thuật trồng */}
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900 border-b border-gray-100 pb-1 mb-2">
                  1. Kỹ thuật làm giống &amp; Xuống bầu / Cấy:
                </h3>
                <ul className="space-y-1.5 pl-4 list-disc">
                  {selectedCrop.plantingTechnique.map((p, idx) => (
                    <li key={idx} className="leading-relaxed">{p}</li>
                  ))}
                </ul>
              </div>

              {/* Bón phân */}
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900 border-b border-gray-100 pb-1 mb-2">
                  2. Quy trình bón phân cân đối:
                </h3>
                <ul className="space-y-1.5 pl-4 list-disc">
                  {selectedCrop.fertilizing.map((f, idx) => (
                    <li key={idx} className="leading-relaxed">{f}</li>
                  ))}
                </ul>
              </div>

              {/* Tưới tiêu */}
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900 border-b border-gray-100 pb-1 mb-2">
                  3. Quản lý nước &amp; Tưới tiêu:
                </h3>
                <ul className="space-y-1.5 pl-4 list-disc">
                  {selectedCrop.watering.map((w, idx) => (
                    <li key={idx} className="leading-relaxed">{w}</li>
                  ))}
                </ul>
              </div>

              {/* Thu hoạch */}
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900 border-b border-gray-100 pb-1 mb-2">
                  4. Thu hoạch &amp; Tiêu chuẩn năng suất:
                </h3>
                <ul className="space-y-1.5 pl-4 list-disc">
                  {selectedCrop.harvest.map((h, idx) => (
                    <li key={idx} className="leading-relaxed">{h}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-gray-100 pt-5">
              <a
                href={`#/tro-ly-ai?q=${encodeURIComponent(`Tôi đang canh tác ${selectedCrop.name} tại Quảng Trị, hãy tư vấn cho tôi lịch bón phân và các bệnh thường gặp?`)}`}
                className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#2f6b3a] px-6 py-3 text-xs font-bold text-white shadow hover:bg-[#1f4a28]"
              >
                <Icon name="sparkles" size={16} />
                <span>Hỏi Trợ Lý AI Chi Tiết Về Cây Này</span>
              </a>

              <button
                type="button"
                onClick={() => setSelectedCrop(null)}
                className="w-full sm:w-auto rounded-xl border border-gray-300 px-5 py-3 text-xs font-bold text-gray-700 hover:bg-gray-50"
              >
                Đóng cửa sổ
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
