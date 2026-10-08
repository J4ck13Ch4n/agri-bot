import { useState, useEffect } from 'react'
import { Icon } from '../components/Icon'
import {
  KNOWLEDGE_ARTICLES,
  KNOWLEDGE_CATEGORIES,
  type ArticleItem,
} from '../data/knowledgeData'

export function KnowledgePage() {
  const [search, setSearch] = useState('')
  const [selectedCat, setSelectedCat] = useState<string>('all')
  const [readingArticle, setReadingArticle] = useState<ArticleItem | null>(null)

  // Mở bài viết nếu có query ?id=... trong hash URL
  useEffect(() => {
    const hash = window.location.hash
    const match = hash.match(/id=([^&]+)/)
    if (match && match[1]) {
      const art = KNOWLEDGE_ARTICLES.find((a) => a.id === match[1])
      if (art) setReadingArticle(art)
    }
  }, [])

  const filtered = KNOWLEDGE_ARTICLES.filter((item) => {
    const matchCat = selectedCat === 'all' || item.categoryId === selectedCat
    const matchSearch =
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.summary.toLowerCase().includes(search.toLowerCase()) ||
      item.targetCrops.some((c) => c.toLowerCase().includes(search.toLowerCase()))
    return matchCat && matchSearch
  })

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      {/* Header */}
      <div className="border-b border-gray-200 pb-6">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2f6b3a]">
          <Icon name="book" size={16} />
          <span>Cẩm Nang Khuyến Nông Tỉnh Quảng Trị</span>
        </div>
        <h1 className="mt-1 text-2xl font-extrabold text-gray-900 sm:text-4xl">
          Kho Kiến Thức Canh Tác 6 Chuyên Đề
        </h1>
        <p className="mt-2 text-sm text-gray-600 max-w-3xl">
          Tập hợp các tài liệu hướng dẫn kỹ thuật nông nghiệp chuẩn mực từ Chi cục Trồng trọt,
          Viện Khoa học Nông Lâm nghiệp miền Trung và Trung tâm Khuyến nông Quảng Trị.
        </p>

        {/* Search & Tabs */}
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
              placeholder="Tìm ngâm ủ mạ, Trichoderma, cà phê..."
              className="w-full rounded-xl border border-gray-300 bg-white py-2.5 pl-10 pr-4 text-xs text-gray-900 placeholder:text-gray-400 focus:border-[#2f6b3a] focus:outline-none focus:ring-1 focus:ring-[#2f6b3a]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5 w-full sm:w-auto">
            {KNOWLEDGE_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCat(cat.id)}
                className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
                  selectedCat === cat.id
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

      {/* Articles Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((art) => (
          <div
            key={art.id}
            className="group flex flex-col justify-between rounded-3xl border border-gray-200 bg-white p-6 shadow-xs transition-all hover:shadow-lg hover:border-emerald-300"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs">
                <span className="rounded-md bg-emerald-100 px-2.5 py-1 font-bold text-[#2f6b3a]">
                  {art.categoryName}
                </span>
                <span className="text-gray-500 font-medium">{art.readTime}</span>
              </div>

              <div>
                <h2 className="text-lg font-bold text-gray-900 group-hover:text-[#2f6b3a] transition-colors leading-snug">
                  {art.title}
                </h2>
                <p className="mt-2 text-xs text-gray-600 line-clamp-3 leading-relaxed">
                  {art.summary}
                </p>
              </div>

              <div className="flex flex-wrap gap-1">
                {art.targetCrops.map((c, i) => (
                  <span
                    key={i}
                    className="rounded-md bg-gray-100 px-2 py-0.5 text-[10px] font-medium text-gray-600"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between text-xs">
              <span className="text-gray-500 text-[11px] truncate max-w-[160px]">
                {art.authorOrSource}
              </span>
              <button
                type="button"
                onClick={() => setReadingArticle(art)}
                className="font-bold text-[#2f6b3a] hover:underline flex items-center gap-1"
              >
                <span>Đọc hướng dẫn</span>
                <Icon name="arrow-right" size={12} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="rounded-3xl border border-dashed border-gray-300 p-12 text-center text-gray-500">
          Không tìm thấy bài viết kỹ thuật nào theo tìm kiếm của bạn.
        </div>
      )}

      {/* Reader Modal */}
      {readingArticle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs animate-fade-in"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-white p-6 sm:p-10 shadow-2xl border border-gray-100">
            <button
              type="button"
              onClick={() => setReadingArticle(null)}
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full text-gray-400 hover:bg-gray-100 hover:text-gray-700"
            >
              <Icon name="close" size={20} />
            </button>

            <div className="flex items-center gap-2 mb-3">
              <span className="rounded-md bg-emerald-100 px-3 py-1 text-xs font-bold text-[#2f6b3a]">
                {readingArticle.categoryName}
              </span>
              <span className="text-xs text-gray-500 font-medium">
                {readingArticle.readTime}
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 leading-tight">
              {readingArticle.title}
            </h2>
            <p className="mt-1 text-xs text-gray-500 mb-6">
              Nguồn biên soạn: {readingArticle.authorOrSource}
            </p>

            <div className="rounded-2xl bg-emerald-50/60 p-4 text-xs text-emerald-950 border border-emerald-100 mb-6">
              <p className="font-bold mb-1">Tóm tắt nội dung cốt lõi:</p>
              <p className="leading-relaxed">{readingArticle.summary}</p>
            </div>

            {/* Steps */}
            <div className="space-y-6 text-xs text-gray-800">
              {readingArticle.contentSteps.map((step, idx) => (
                <div key={idx} className="rounded-2xl border border-gray-100 p-4 bg-gray-50/40">
                  <h3 className="text-sm font-bold text-gray-900 mb-2">
                    {step.heading}
                  </h3>
                  <p className="leading-relaxed text-gray-700 text-xs sm:text-sm">
                    {step.body}
                  </p>
                </div>
              ))}

              {/* Key Takeaways */}
              <div className="rounded-2xl bg-amber-50/60 p-4 border border-amber-200">
                <h4 className="text-xs font-bold uppercase tracking-wider text-amber-950 mb-2">
                  Lưu ý quan trọng cần ghi nhớ:
                </h4>
                <ul className="space-y-1.5 pl-4 list-disc text-amber-950">
                  {readingArticle.keyTakeaways.map((take, idx) => (
                    <li key={idx} className="leading-relaxed">{take}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-gray-100 pt-5">
              <a
                href={`#/tro-ly-ai?q=${encodeURIComponent(`Tôi vừa đọc bài viết "${readingArticle.title}", hãy giải thích thêm cho tôi các bước thực hiện chi tiết?`)}`}
                className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#2f6b3a] px-6 py-3 text-xs font-bold text-white shadow hover:bg-[#1f4a28]"
              >
                <Icon name="sparkles" size={16} />
                <span>Hỏi AI Giải Thích Chi Tiết Hơn</span>
              </a>

              <button
                type="button"
                onClick={() => setReadingArticle(null)}
                className="w-full sm:w-auto rounded-xl border border-gray-300 px-5 py-3 text-xs font-bold text-gray-700 hover:bg-gray-50"
              >
                Đóng bài viết
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
