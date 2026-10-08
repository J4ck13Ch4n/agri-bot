import { useState } from 'react'
import { Link } from '../components/Link'
import { CROPS_DATA, type CropItem } from '../data/cropsData'

export function CropsPage() {
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [selectedCrop, setSelectedCrop] = useState<CropItem | null>(null)

  const categories = [
    { id: 'all', label: 'Tất cả' },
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
    <div className="mx-auto max-w-7xl px-4 md:px-8 py-8 md:py-12 space-y-8">
      {/* Header */}
      <div className="border-b border-background-200 pb-8">
        <span className="inline-flex items-center gap-2 text-primary-700 text-sm font-semibold mb-3">
          <i className="ri-plant-line" />
          Thư viện cây trồng
        </span>
        <h1 className="font-heading font-bold text-2xl md:text-4xl text-foreground-950 mb-4">
          Cây trồng phổ biến tại Quảng Trị
        </h1>
        <p className="text-foreground-600 text-base md:text-lg leading-relaxed max-w-3xl">
          Mỗi loại cây được tổng hợp mùa vụ, đất trồng, kỹ thuật chăm sóc và cách thu hoạch ngắn gọn, dễ áp dụng.
        </p>

        {/* Search & Filter */}
        <div className="mt-6 flex flex-col sm:flex-row items-center gap-4">
          <div className="relative w-full sm:w-80">
            <i className="ri-search-line absolute left-3.5 top-1/2 -translate-y-1/2 text-foreground-500" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Tìm theo tên cây, huyện thị..."
              className="w-full rounded-md border border-background-200 bg-background-50 py-2.5 pl-10 pr-4 text-sm text-foreground-950 placeholder:text-foreground-500 focus:border-primary-500 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-2 rounded-md text-sm font-medium transition-colors cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-primary-500 text-background-50 font-semibold'
                    : 'bg-background-100 border border-background-200 text-foreground-700 hover:bg-background-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
        {filtered.map((crop) => (
          <div
            key={crop.id}
            className="group rounded-lg overflow-hidden bg-background-50 border border-background-200/70 hover:border-primary-300 transition-colors cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="relative w-full h-44 overflow-hidden">
                <img
                  src={crop.imageUrl}
                  alt={`${crop.name} tại Quảng Trị`}
                  title={`${crop.name} - cây trồng Quảng Trị`}
                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-background-50/90 backdrop-blur text-[11px] font-semibold text-secondary-800">
                  {crop.categoryLabel}
                </span>
              </div>

              <div className="p-4 md:p-5 flex flex-col flex-1">
                <h2 className="font-heading font-semibold text-lg text-foreground-950 mb-2">
                  {crop.name}
                </h2>
                <p className="text-xs text-foreground-500 italic mb-2">{crop.scientificName}</p>
                <p className="text-sm text-foreground-600 leading-relaxed line-clamp-3">
                  {crop.summary}
                </p>

                <div className="mt-4 pt-3 border-t border-background-200/50 text-xs text-foreground-600 space-y-1">
                  <p><span className="font-semibold text-foreground-800">Vùng trồng:</span> {crop.regions.join(', ')}</p>
                  <p><span className="font-semibold text-foreground-800">Năng suất:</span> {crop.yield}</p>
                </div>
              </div>
            </div>

            <div className="p-4 md:p-5 pt-0 flex gap-2">
              <button
                type="button"
                onClick={() => setSelectedCrop(crop)}
                className="flex-1 py-2 rounded-md bg-primary-100 text-primary-700 text-xs font-semibold hover:bg-primary-200 transition-colors cursor-pointer"
              >
                Xem quy trình
              </button>
              <Link
                to={`/tro-ly-ai?q=${encodeURIComponent(`Tôi muốn tìm hiểu kỹ thuật canh tác cho ${crop.name} ở Quảng Trị?`)}`}
                className="px-3 py-2 rounded-md bg-primary-500 text-background-50 hover:bg-primary-600 transition-colors flex items-center justify-center cursor-pointer"
                title="Hỏi AI về cây trồng này"
              >
                <i className="ri-robot-2-line text-sm" />
              </Link>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="rounded-lg border border-dashed border-background-200 p-12 text-center text-foreground-600 text-sm">
          Không tìm thấy cây trồng phù hợp với từ khóa "{search}".
        </div>
      )}

      {/* Detail Modal */}
      {selectedCrop && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs animate-fade-in"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-lg bg-background-50 p-6 md:p-8 shadow-2xl border border-background-200">
            <button
              type="button"
              onClick={() => setSelectedCrop(null)}
              className="absolute right-4 top-4 w-8 h-8 flex items-center justify-center rounded-md text-foreground-500 hover:bg-background-200 hover:text-foreground-950 cursor-pointer"
            >
              <i className="ri-close-line text-2xl" />
            </button>

            <span className="px-2.5 py-1 rounded-full bg-secondary-100 text-secondary-800 text-xs font-semibold">
              {selectedCrop.categoryLabel}
            </span>
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-foreground-950 mt-2">
              {selectedCrop.name}
            </h2>
            <p className="text-xs text-foreground-500 italic mb-6">{selectedCrop.scientificName}</p>

            <div className="space-y-6 text-sm text-foreground-700">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-lg bg-background-100 border border-background-200">
                  <p className="font-semibold text-foreground-950 mb-1 flex items-center gap-1.5">
                    <i className="ri-calendar-line text-primary-700" /> Lịch thời vụ:
                  </p>
                  <p className="text-xs text-foreground-600 leading-relaxed">{selectedCrop.season}</p>
                </div>
                <div className="p-4 rounded-lg bg-background-100 border border-background-200">
                  <p className="font-semibold text-foreground-950 mb-1 flex items-center gap-1.5">
                    <i className="ri-earth-line text-primary-700" /> Thổ nhưỡng thích hợp:
                  </p>
                  <p className="text-xs text-foreground-600 leading-relaxed">{selectedCrop.soil} - {selectedCrop.soilDesc}</p>
                </div>
              </div>

              <div>
                <h3 className="font-heading font-semibold text-foreground-950 mb-2 border-b border-background-200 pb-1">
                  1. Kỹ thuật làm giống &amp; Xuống giống:
                </h3>
                <ul className="space-y-1.5 pl-4 list-disc text-xs text-foreground-600 leading-relaxed">
                  {selectedCrop.plantingTechnique.map((p, idx) => (
                    <li key={idx}>{p}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-heading font-semibold text-foreground-950 mb-2 border-b border-background-200 pb-1">
                  2. Quy trình bón phân cân đối:
                </h3>
                <ul className="space-y-1.5 pl-4 list-disc text-xs text-foreground-600 leading-relaxed">
                  {selectedCrop.fertilizing.map((f, idx) => (
                    <li key={idx}>{f}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-heading font-semibold text-foreground-950 mb-2 border-b border-background-200 pb-1">
                  3. Quản lý nước &amp; Tưới tiêu:
                </h3>
                <ul className="space-y-1.5 pl-4 list-disc text-xs text-foreground-600 leading-relaxed">
                  {selectedCrop.watering.map((w, idx) => (
                    <li key={idx}>{w}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-heading font-semibold text-foreground-950 mb-2 border-b border-background-200 pb-1">
                  4. Thu hoạch &amp; Tiêu chuẩn:
                </h3>
                <ul className="space-y-1.5 pl-4 list-disc text-xs text-foreground-600 leading-relaxed">
                  {selectedCrop.harvest.map((h, idx) => (
                    <li key={idx}>{h}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-background-200 pt-5">
              <Link
                to={`/tro-ly-ai?q=${encodeURIComponent(`Tôi đang canh tác ${selectedCrop.name} tại Quảng Trị, hãy tư vấn cho tôi lịch bón phân và các bệnh thường gặp?`)}`}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-primary-500 text-background-50 font-semibold hover:bg-primary-600 transition-colors text-xs cursor-pointer w-full sm:w-auto"
              >
                <i className="ri-robot-2-line" />
                Hỏi trợ lý AI về cây này
              </Link>

              <button
                type="button"
                onClick={() => setSelectedCrop(null)}
                className="px-4 py-2 rounded-md border border-background-200 text-foreground-700 text-xs font-medium hover:bg-background-100 cursor-pointer w-full sm:w-auto"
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
