import { useState } from 'react'
import { Icon } from '../components/Icon'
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
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      {/* Header */}
      <div className="border-b border-gray-200 pb-6">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2f6b3a]">
          <Icon name="bug" size={16} />
          <span>Bảo Vệ Thực Vật Sinh Học &amp; IPM</span>
        </div>
        <h1 className="mt-1 text-2xl font-extrabold text-gray-900 sm:text-4xl">
          Tra Cứu Dịch Hại &amp; Sâu Bệnh Nông Nghiệp
        </h1>
        <p className="mt-2 text-sm text-gray-600 max-w-3xl">
          Nhận diện nhanh các loài sâu bệnh hại trên lúa, hồ tiêu, cà phê, cao su và sắn tại Quảng Trị.
          Ưu tiên hàng đầu các biện pháp sinh học, nấm đối kháng Trichoderma, nấm ký sinh và bảo tồn thiên địch.
        </p>

        {/* Search Input */}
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
              placeholder="Tìm bệnh vàng lá, rầy nâu, thán thư..."
              className="w-full rounded-xl border border-gray-300 bg-white py-2.5 pl-10 pr-4 text-xs text-gray-900 placeholder:text-gray-400 focus:border-[#2f6b3a] focus:outline-none focus:ring-1 focus:ring-[#2f6b3a]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5 w-full sm:w-auto">
            {cropFilters.map((cf) => (
              <button
                key={cf.id}
                type="button"
                onClick={() => setSelectedCropFilter(cf.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  selectedCropFilter === cf.id
                    ? 'bg-[#2f6b3a] text-white'
                    : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
                }`}
              >
                {cf.label}
              </button>
            ))}
          </div>
        </div>

        {/* Symptoms Tags */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-gray-600">Lọc theo triệu chứng:</span>
          <button
            type="button"
            onClick={() => setActiveSymptom('all')}
            className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
              activeSymptom === 'all'
                ? 'bg-emerald-100 text-[#2f6b3a] font-bold border border-emerald-300'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Tất cả
          </button>
          {PEST_SYMPTOMS_MAP.map((sym) => (
            <button
              key={sym.key}
              type="button"
              onClick={() => setActiveSymptom(sym.key)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                activeSymptom === sym.key
                  ? 'bg-emerald-100 text-[#2f6b3a] font-bold border border-emerald-300'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {sym.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid List */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((pest) => (
          <div
            key={pest.id}
            className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-gray-200 bg-white p-6 shadow-xs transition-all hover:shadow-lg hover:border-emerald-300"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="rounded-lg bg-emerald-100 px-2.5 py-1 text-xs font-bold text-[#2f6b3a]">
                  {pest.cropTarget}
                </span>
                <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                  pest.severity === 'nguy_hiem' ? 'bg-rose-100 text-rose-800' : 'bg-amber-100 text-amber-800'
                }`}>
                  {pest.severity === 'nguy_hiem' ? 'Nguy hiểm cao' : 'Cần phòng trừ'}
                </span>
              </div>

              <div>
                <h2 className="text-xl font-bold text-gray-900 group-hover:text-[#2f6b3a] transition-colors">
                  {pest.name}
                </h2>
                <p className="text-xs italic text-gray-500">{pest.scientificName}</p>
                <p className="mt-2 text-xs text-gray-600 line-clamp-3 leading-relaxed">
                  {pest.damageDesc}
                </p>
              </div>

              {/* Dấu hiệu nhanh */}
              <div className="rounded-2xl bg-gray-50 p-3 text-xs text-gray-700 space-y-1">
                <p className="font-bold text-gray-900">Dấu hiệu nhận biết:</p>
                <p className="line-clamp-2 italic text-gray-600">{pest.symptoms[0]}</p>
              </div>
            </div>

            <div className="mt-6 flex gap-2 pt-2 border-t border-gray-100">
              <button
                type="button"
                onClick={() => setSelectedPest(pest)}
                className="flex-1 rounded-xl bg-emerald-100 py-2.5 text-xs font-bold text-[#2f6b3a] hover:bg-emerald-200 transition-colors"
              >
                Xem chi tiết &amp; Cách trị
              </button>
              <a
                href={`#/tro-ly-ai?q=${encodeURIComponent(pest.suggestedPrompt)}`}
                className="flex items-center justify-center rounded-xl bg-[#2f6b3a] px-3.5 text-white hover:bg-[#1f4a28]"
                title="Hỏi AI cách trị"
              >
                <Icon name="sparkles" size={16} />
              </a>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="rounded-3xl border border-dashed border-gray-300 p-12 text-center text-gray-500">
          Không tìm thấy sâu bệnh phù hợp với điều kiện tìm kiếm.
        </div>
      )}

      {/* Modal Detail */}
      {selectedPest && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs animate-fade-in"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-gray-100">
            <button
              type="button"
              onClick={() => setSelectedPest(null)}
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full text-gray-400 hover:bg-gray-100 hover:text-gray-700"
            >
              <Icon name="close" size={20} />
            </button>

            <span className="rounded-lg bg-emerald-100 px-3 py-1 text-xs font-bold text-[#2f6b3a]">
              {selectedPest.cropTarget}
            </span>
            <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold text-gray-900">
              {selectedPest.name}
            </h2>
            <p className="text-xs italic text-gray-500 mb-6">{selectedPest.scientificName}</p>

            <div className="space-y-6 text-xs text-gray-700">
              {/* Tác hại */}
              <div className="rounded-2xl bg-gray-50 p-4 border border-gray-200">
                <p className="font-bold text-gray-900 mb-1">Mức độ và quy luật gây hại:</p>
                <p className="leading-relaxed">{selectedPest.damageDesc}</p>
              </div>

              {/* Triệu chứng thực địa */}
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900 border-b border-gray-100 pb-1 mb-2">
                  Triệu chứng thực địa điển hình:
                </h3>
                <ul className="space-y-1.5 pl-4 list-disc">
                  {selectedPest.symptoms.map((sym, idx) => (
                    <li key={idx} className="leading-relaxed">{sym}</li>
                  ))}
                </ul>
              </div>

              {/* Biện pháp sinh học */}
              <div className="rounded-2xl bg-emerald-50 p-4 border border-emerald-200">
                <h3 className="text-sm font-bold text-emerald-950 flex items-center gap-1.5 mb-2">
                  <Icon name="shield" size={16} className="text-[#2f6b3a]" />
                  <span>Biện pháp sinh học an toàn (Ưu tiên số 1):</span>
                </h3>
                <ul className="space-y-1.5 pl-4 list-disc text-emerald-950">
                  {selectedPest.bioRemedies.map((bio, idx) => (
                    <li key={idx} className="leading-relaxed">{bio}</li>
                  ))}
                </ul>
              </div>

              {/* Biện pháp canh tác */}
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900 border-b border-gray-100 pb-1 mb-2">
                  Biện pháp canh tác &amp; Vệ sinh đồng ruộng:
                </h3>
                <ul className="space-y-1.5 pl-4 list-disc">
                  {selectedPest.culturalControl.map((c, idx) => (
                    <li key={idx} className="leading-relaxed">{c}</li>
                  ))}
                </ul>
              </div>

              {/* Cảnh báo an toàn BVTV */}
              <div className="rounded-2xl bg-amber-50 p-4 border border-amber-300 text-amber-900">
                <h3 className="text-xs font-bold uppercase tracking-wider text-amber-950 flex items-center gap-1.5 mb-1">
                  <Icon name="alert" size={15} className="text-amber-700" />
                  <span>Cảnh báo hóa chất bảo vệ thực vật:</span>
                </h3>
                <p className="leading-relaxed">{selectedPest.chemicalCaution}</p>
              </div>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-gray-100 pt-5">
              <a
                href={`#/tro-ly-ai?q=${encodeURIComponent(selectedPest.suggestedPrompt)}`}
                className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#2f6b3a] px-6 py-3 text-xs font-bold text-white shadow hover:bg-[#1f4a28]"
              >
                <Icon name="sparkles" size={16} />
                <span>Hỏi AI phác đồ điều trị chi tiết</span>
              </a>

              <button
                type="button"
                onClick={() => setSelectedPest(null)}
                className="w-full sm:w-auto rounded-xl border border-gray-300 px-5 py-3 text-xs font-bold text-gray-700 hover:bg-gray-50"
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
