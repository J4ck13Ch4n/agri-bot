import { useState } from 'react'
import { Link } from '../components/Link'
import { PESTS_DATA, PEST_SYMPTOMS_MAP, type PestItem } from '../data/pestsData'

export function PestsPage() {
  const [search, setSearch] = useState('')
  const [activeSymptom, setActiveSymptom] = useState<string>('all')
  const [selectedCropFilter, setSelectedCropFilter] = useState<string>('all')
  const [selectedPest, setSelectedPest] = useState<PestItem | null>(null)

  const cropFilters = [
    { id: 'all', label: 'Tất cả cây trồng' },
    { id: 'lua', label: 'Lúa' },
    { id: 'tieu', label: 'Hồ tiêu' },
    { id: 'ca-phe', label: 'Cà phê' },
    { id: 'cao-su', label: 'Cao su' },
    { id: 'san', label: 'Sắn' },
  ]

  const filtered = PESTS_DATA.filter((item) => {
    const matchSymptom = activeSymptom === 'all' || item.symptomKeys.includes(activeSymptom as any)
    const matchCrop =
      selectedCropFilter === 'all' ||
      (selectedCropFilter === 'lua' && item.cropId.includes('lua')) ||
      (selectedCropFilter === 'tieu' && item.cropId.includes('tieu')) ||
      (selectedCropFilter === 'ca-phe' && item.cropId.includes('ca-phe')) ||
      (selectedCropFilter === 'cao-su' && item.cropId.includes('cao-su')) ||
      (selectedCropFilter === 'san' && item.cropId.includes('san'))

    const matchSearch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.cropTarget.toLowerCase().includes(search.toLowerCase()) ||
      item.damageDesc.toLowerCase().includes(search.toLowerCase()) ||
      item.symptoms.some((s) => s.toLowerCase().includes(search.toLowerCase()))

    return matchSymptom && matchCrop && matchSearch
  })

  return (
    <div className="mx-auto max-w-7xl px-4 md:px-8 py-8 md:py-12 space-y-8">
      {/* Header */}
      <div className="border-b border-background-200 pb-8">
        <span className="inline-flex items-center gap-2 text-accent-700 text-sm font-semibold mb-3">
          <i className="ri-bug-2-line" />
          Tra cứu sâu bệnh &amp; IPM
        </span>
        <h1 className="font-heading font-bold text-2xl md:text-4xl text-foreground-950 mb-4">
          Cây đang bệnh? Tra đúng, xử lý nhanh
        </h1>
        <p className="text-foreground-600 text-base md:text-lg leading-relaxed max-w-3xl">
          Tìm sâu bệnh theo cây trồng hoặc theo triệu chứng bạn thấy ngoài đồng. Mỗi kết quả có biện pháp phòng ngừa sinh học và hướng dẫn bảo vệ thực vật an toàn.
        </p>

        {/* Search Input */}
        <div className="mt-6 flex flex-col sm:flex-row items-center gap-4">
          <div className="relative w-full sm:w-80">
            <i className="ri-search-line absolute left-3.5 top-1/2 -translate-y-1/2 text-foreground-500" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Tìm bệnh vàng lá, rầy nâu, thán thư..."
              className="w-full rounded-md border border-background-200 bg-background-50 py-2.5 pl-10 pr-4 text-sm text-foreground-950 placeholder:text-foreground-500 focus:border-primary-500 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5 w-full sm:w-auto">
            {cropFilters.map((cf) => (
              <button
                key={cf.id}
                type="button"
                onClick={() => setSelectedCropFilter(cf.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                  selectedCropFilter === cf.id
                    ? 'bg-primary-500 text-background-50 font-semibold'
                    : 'bg-background-100 border border-background-200 text-foreground-700 hover:bg-background-200'
                }`}
              >
                {cf.label}
              </button>
            ))}
          </div>
        </div>

        {/* Symptoms Tags */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-foreground-800">Triệu chứng:</span>
          <button
            type="button"
            onClick={() => setActiveSymptom('all')}
            className={`px-3 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer ${
              activeSymptom === 'all'
                ? 'bg-accent-700 text-background-50 font-semibold'
                : 'bg-accent-100 text-accent-800 hover:bg-accent-200'
            }`}
          >
            Tất cả
          </button>
          {PEST_SYMPTOMS_MAP.map((sym) => (
            <button
              key={sym.key}
              type="button"
              onClick={() => setActiveSymptom(sym.key)}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                activeSymptom === sym.key
                  ? 'bg-accent-700 text-background-50 font-semibold'
                  : 'bg-accent-100 text-accent-800 hover:bg-accent-200'
              }`}
            >
              {sym.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
        {filtered.map((pest) => (
          <div
            key={pest.id}
            className="group rounded-lg bg-background-50 border border-background-200/70 p-5 md:p-6 hover:border-primary-300 transition-colors flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded-full bg-secondary-100 text-secondary-800 text-[11px] font-semibold">
                  {pest.cropTarget}
                </span>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                  pest.severity === 'nguy_hiem' ? 'bg-red-100 text-red-800' : 'bg-amber-100 text-amber-800'
                }`}>
                  {pest.severity === 'nguy_hiem' ? 'Nguy hiểm' : 'Cần phòng trừ'}
                </span>
              </div>

              <div>
                <h2 className="font-heading font-semibold text-lg text-foreground-950 mb-1">
                  {pest.name}
                </h2>
                <p className="text-xs text-foreground-500 italic">{pest.scientificName}</p>
                <p className="text-sm text-foreground-600 leading-relaxed mt-2 line-clamp-3">
                  {pest.damageDesc}
                </p>
              </div>

              <div className="p-3 rounded-md bg-background-100 border border-background-200 text-xs text-foreground-700 space-y-1">
                <p className="font-semibold text-foreground-950">Dấu hiệu nhận biết:</p>
                <p className="line-clamp-2 italic text-foreground-600">{pest.symptoms[0]}</p>
              </div>
            </div>

            <div className="mt-5 pt-3 border-t border-background-200/50 flex gap-2">
              <button
                type="button"
                onClick={() => setSelectedPest(pest)}
                className="flex-1 py-2 rounded-md bg-primary-100 text-primary-700 text-xs font-semibold hover:bg-primary-200 transition-colors cursor-pointer"
              >
                Xem cách trị
              </button>
              <Link
                to={`/tro-ly-ai?q=${encodeURIComponent(pest.suggestedPrompt)}`}
                className="px-3 py-2 rounded-md bg-primary-500 text-background-50 hover:bg-primary-600 transition-colors flex items-center justify-center cursor-pointer"
                title="Hỏi AI cách trị"
              >
                <i className="ri-robot-2-line text-sm" />
              </Link>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="rounded-lg border border-dashed border-background-200 p-12 text-center text-foreground-600 text-sm">
          Không tìm thấy sâu bệnh phù hợp với điều kiện tìm kiếm.
        </div>
      )}

      {/* Modal Detail */}
      {selectedPest && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs animate-fade-in"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg bg-background-50 p-6 md:p-8 shadow-2xl border border-background-200">
            <button
              type="button"
              onClick={() => setSelectedPest(null)}
              className="absolute right-4 top-4 w-8 h-8 flex items-center justify-center rounded-md text-foreground-500 hover:bg-background-200 hover:text-foreground-950 cursor-pointer"
            >
              <i className="ri-close-line text-2xl" />
            </button>

            <span className="px-2.5 py-1 rounded-full bg-secondary-100 text-secondary-800 text-xs font-semibold">
              Đối tượng hại: {selectedPest.cropTarget}
            </span>
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-foreground-950 mt-2">
              {selectedPest.name}
            </h2>
            <p className="text-xs text-foreground-500 italic mb-6">{selectedPest.scientificName}</p>

            <div className="space-y-5 text-sm text-foreground-700">
              <div className="p-4 rounded-lg bg-background-100 border border-background-200">
                <p className="font-semibold text-foreground-950 mb-1">Quy luật và tác hại:</p>
                <p className="text-xs text-foreground-600 leading-relaxed">{selectedPest.damageDesc}</p>
              </div>

              <div>
                <h3 className="font-heading font-semibold text-foreground-950 mb-2 border-b border-background-200 pb-1">
                  Triệu chứng thực địa điển hình:
                </h3>
                <ul className="space-y-1.5 pl-4 list-disc text-xs text-foreground-600 leading-relaxed">
                  {selectedPest.symptoms.map((sym, idx) => (
                    <li key={idx}>{sym}</li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-lg bg-secondary-50 border border-secondary-200/70">
                <h3 className="font-semibold text-secondary-800 flex items-center gap-1.5 mb-2 text-xs uppercase tracking-wide">
                  <i className="ri-shield-check-line text-base" /> Biện pháp sinh học phòng trừ (Ưu tiên):
                </h3>
                <ul className="space-y-1.5 pl-4 list-disc text-xs text-foreground-700 leading-relaxed">
                  {selectedPest.bioRemedies.map((bio, idx) => (
                    <li key={idx}>{bio}</li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-lg bg-amber-50 border border-amber-200 text-amber-950">
                <h3 className="font-semibold text-xs uppercase tracking-wide flex items-center gap-1.5 mb-1 text-amber-900">
                  <i className="ri-alert-line text-base text-amber-700" /> Cảnh báo an toàn hóa chất BVTV:
                </h3>
                <p className="text-xs leading-relaxed">{selectedPest.chemicalCaution}</p>
              </div>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-background-200 pt-5">
              <Link
                to={`/tro-ly-ai?q=${encodeURIComponent(selectedPest.suggestedPrompt)}`}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-primary-500 text-background-50 font-semibold hover:bg-primary-600 transition-colors text-xs cursor-pointer w-full sm:w-auto"
              >
                <i className="ri-robot-2-line" />
                Hỏi AI phác đồ điều trị chi tiết
              </Link>

              <button
                type="button"
                onClick={() => setSelectedPest(null)}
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
