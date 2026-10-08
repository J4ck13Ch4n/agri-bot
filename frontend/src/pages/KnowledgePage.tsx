import { useState, useEffect } from 'react'
import { Link } from '../components/Link'
import {
  KNOWLEDGE_ARTICLES,
  KNOWLEDGE_CATEGORIES,
  type ArticleItem,
} from '../data/knowledgeData'

export function KnowledgePage() {
  const [search, setSearch] = useState('')
  const [selectedCat, setSelectedCat] = useState<string>('all')
  const [readingArticle, setReadingArticle] = useState<ArticleItem | null>(null)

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
    <div className="mx-auto max-w-7xl px-4 md:px-8 py-8 md:py-12 space-y-8">
      {/* Header */}
      <div className="border-b border-background-200 pb-8">
        <span className="inline-flex items-center gap-2 text-primary-700 text-sm font-semibold mb-3">
          <i className="ri-book-open-line" />
          Kho kiến thức nông nghiệp
        </span>
        <h1 className="font-heading font-bold text-2xl md:text-4xl text-foreground-950 mb-4">
          Kiến thức nông nghiệp, sắp xếp theo việc bạn cần
        </h1>
        <p className="text-foreground-600 text-base md:text-lg leading-relaxed max-w-3xl">
          Sáu nhóm chủ đề từ trồng đến bảo quản, giúp bạn tra cứu nhanh đúng phần mình đang cần.
        </p>

        {/* Search & Tabs */}
        <div className="mt-6 flex flex-col sm:flex-row items-center gap-4">
          <div className="relative w-full sm:w-80">
            <i className="ri-search-line absolute left-3.5 top-1/2 -translate-y-1/2 text-foreground-500" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Tìm ngâm ủ mạ, Trichoderma, cà phê..."
              className="w-full rounded-md border border-background-200 bg-background-50 py-2.5 pl-10 pr-4 text-sm text-foreground-950 placeholder:text-foreground-500 focus:border-primary-500 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5 w-full sm:w-auto">
            {KNOWLEDGE_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCat(cat.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                  selectedCat === cat.id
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
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
        {filtered.map((art) => (
          <div
            key={art.id}
            className="group p-5 md:p-6 rounded-lg border border-background-200/70 bg-background-100 hover:border-primary-300 transition-colors cursor-pointer flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="px-2.5 py-0.5 rounded-full bg-secondary-100 text-secondary-800 font-semibold">
                  {art.categoryName}
                </span>
                <span className="text-foreground-500">{art.readTime}</span>
              </div>

              <div>
                <h2 className="font-heading font-semibold text-base md:text-lg text-foreground-950 mb-2 leading-snug">
                  {art.title}
                </h2>
                <p className="text-sm text-foreground-600 leading-relaxed line-clamp-3">
                  {art.summary}
                </p>
              </div>

              <div className="flex flex-wrap gap-1">
                {art.targetCrops.map((c, i) => (
                  <span
                    key={i}
                    className="px-2 py-0.5 rounded-md bg-background-50 text-[10px] text-foreground-600 border border-background-200/50"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-5 pt-3 border-t border-background-200/50 flex items-center justify-between text-xs">
              <span className="text-foreground-500 truncate max-w-[160px] text-[11px]">
                {art.authorOrSource}
              </span>
              <button
                type="button"
                onClick={() => setReadingArticle(art)}
                className="font-semibold text-primary-700 hover:underline flex items-center gap-1 cursor-pointer"
              >
                <span>Đọc hướng dẫn</span>
                <i className="ri-arrow-right-line" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="rounded-lg border border-dashed border-background-200 p-12 text-center text-foreground-600 text-sm">
          Không tìm thấy bài viết kỹ thuật nào theo tìm kiếm của bạn.
        </div>
      )}

      {/* Reader Modal */}
      {readingArticle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs animate-fade-in"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-lg bg-background-50 p-6 md:p-8 shadow-2xl border border-background-200">
            <button
              type="button"
              onClick={() => setReadingArticle(null)}
              className="absolute right-4 top-4 w-8 h-8 flex items-center justify-center rounded-md text-foreground-500 hover:bg-background-200 hover:text-foreground-950 cursor-pointer"
            >
              <i className="ri-close-line text-2xl" />
            </button>

            <span className="px-2.5 py-1 rounded-full bg-secondary-100 text-secondary-800 text-xs font-semibold">
              {readingArticle.categoryName}
            </span>
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-foreground-950 mt-2 leading-tight">
              {readingArticle.title}
            </h2>
            <p className="text-xs text-foreground-500 mt-1 mb-6">
              Nguồn biên soạn: {readingArticle.authorOrSource} · {readingArticle.readTime}
            </p>

            <div className="p-4 rounded-lg bg-background-100 border border-background-200 text-xs text-foreground-800 mb-6 leading-relaxed">
              <p className="font-semibold text-foreground-950 mb-1">Tóm tắt nội dung:</p>
              <p>{readingArticle.summary}</p>
            </div>

            <div className="space-y-5 text-sm text-foreground-700">
              {readingArticle.contentSteps.map((step, idx) => (
                <div key={idx} className="p-4 rounded-lg border border-background-200/70 bg-background-100/50">
                  <h3 className="font-heading font-semibold text-foreground-950 mb-2">
                    {step.heading}
                  </h3>
                  <p className="text-xs text-foreground-600 leading-relaxed">
                    {step.body}
                  </p>
                </div>
              ))}

              <div className="p-4 rounded-lg bg-secondary-50 border border-secondary-200/70">
                <h4 className="font-semibold text-secondary-800 text-xs uppercase tracking-wide mb-2">
                  Lưu ý quan trọng:
                </h4>
                <ul className="space-y-1.5 pl-4 list-disc text-xs text-foreground-700 leading-relaxed">
                  {readingArticle.keyTakeaways.map((take, idx) => (
                    <li key={idx}>{take}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-background-200 pt-5">
              <Link
                to={`/tro-ly-ai?q=${encodeURIComponent(`Tôi vừa đọc bài viết "${readingArticle.title}", hãy giải thích thêm cho tôi các bước thực hiện chi tiết?`)}`}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-primary-500 text-background-50 font-semibold hover:bg-primary-600 transition-colors text-xs cursor-pointer w-full sm:w-auto"
              >
                <i className="ri-robot-2-line" />
                Hỏi AI giải thích thêm
              </Link>

              <button
                type="button"
                onClick={() => setReadingArticle(null)}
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
