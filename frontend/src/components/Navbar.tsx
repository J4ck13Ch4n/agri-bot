import { useEffect, useState } from 'react'
import { Icon } from './Icon'

interface Props {
  currentPath: string
  authOn: boolean
  isLoggedIn: boolean
  onOpenLogin: () => void
  onLogout: () => void
}

const NAV_ITEMS = [
  { href: '#/', label: 'Trang chủ', icon: 'compass' },
  { href: '#/tro-ly-ai', label: 'Trợ lý AI', icon: 'sparkles', badge: 'AI 24/7' },
  { href: '#/nhan-dien-anh', label: 'Nhận diện ảnh', icon: 'camera' },
  { href: '#/cay-trong', label: 'Cây trồng', icon: 'plant' },
  { href: '#/sau-benh', label: 'Sâu bệnh', icon: 'bug' },
  { href: '#/thoi-tiet', label: 'Thời tiết', icon: 'sun' },
  { href: '#/kien-thuc', label: 'Kho kiến thức', icon: 'book' },
]

export function Navbar({ currentPath, authOn, isLoggedIn, onOpenLogin, onLogout }: Props) {
  const [mobileOpen, setMobileOpen] = useState(false)

  // Đóng mobile menu khi chuyển trang
  useEffect(() => {
    setMobileOpen(false)
  }, [currentPath])

  const isActive = (href: string) => {
    if (href === '#/') {
      return currentPath === '' || currentPath === '/' || currentPath === '#/'
    }
    return currentPath.startsWith(href)
  }

  return (
    <header className="sticky top-0 z-40 w-full border-b border-emerald-900/10 bg-[#2f6b3a] text-white shadow-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <a href="#/" className="flex items-center gap-3 transition-opacity hover:opacity-90">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/20 text-white shadow-inner">
            <Icon name="logo" size={24} />
          </span>
          <div className="flex flex-col">
            <span className="text-base font-bold tracking-tight text-white sm:text-lg">
              Nông Nghiệp AI Quảng Trị
            </span>
            <span className="text-[11px] font-medium text-emerald-100/85">
              Cổng thông tin & Trợ lý canh tác
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 xl:gap-2 md:flex" aria-label="Điều hướng chính">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href)
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? 'bg-white/20 text-white shadow-sm'
                    : 'text-emerald-50 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon name={item.icon} size={16} />
                <span>{item.label}</span>
                {item.badge && (
                  <span className="ml-1 rounded-full bg-amber-400 px-1.5 py-0.2 text-[10px] font-extrabold text-emerald-950">
                    {item.badge}
                  </span>
                )}
              </a>
            )
          })}
        </nav>

        {/* Right side CTA / Auth */}
        <div className="hidden items-center gap-2 sm:flex">
          {authOn && (
            <>
              {isLoggedIn ? (
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-800/80 px-2.5 py-1 text-xs font-semibold text-emerald-100 border border-emerald-500/30">
                    <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                    Đã đăng nhập
                  </span>
                  <button
                    type="button"
                    onClick={onLogout}
                    className="flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium text-emerald-100 hover:bg-white/10 hover:text-white transition-colors"
                  >
                    <Icon name="logout" size={14} />
                    <span>Thoát</span>
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={onOpenLogin}
                  className="flex items-center gap-1.5 rounded-lg bg-emerald-800/70 px-3 py-1.5 text-xs font-semibold text-white border border-emerald-500/30 hover:bg-emerald-800 transition-colors"
                >
                  <Icon name="key" size={14} />
                  <span>Mã truy cập</span>
                </button>
              )}
            </>
          )}

          <a
            href="#/tro-ly-ai"
            className="flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3.5 py-2 text-xs font-bold text-emerald-950 shadow hover:bg-emerald-400 transition-all hover:shadow-md"
          >
            <Icon name="mic" size={15} />
            <span>Hỏi Trợ Lý AI</span>
          </a>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-white md:hidden hover:bg-white/20 transition-colors"
          aria-label={mobileOpen ? 'Đóng menu' : 'Mở menu'}
        >
          <Icon name={mobileOpen ? 'close' : 'menu'} size={22} />
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-emerald-600/30 bg-[#25572e] px-4 py-3 md:hidden">
          <div className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href)
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium ${
                    active ? 'bg-white/20 text-white font-bold' : 'text-emerald-100 hover:bg-white/10'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon name={item.icon} size={18} />
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span className="rounded-full bg-amber-400 px-2 py-0.5 text-[10px] font-bold text-emerald-950">
                      {item.badge}
                    </span>
                  )}
                </a>
              )
            })}
          </div>

          <div className="mt-4 border-t border-emerald-700/60 pt-3">
            {authOn && (
              <div className="mb-2 flex items-center justify-between">
                {isLoggedIn ? (
                  <>
                    <span className="text-xs text-emerald-200">Trạng thái: Đã xác thực</span>
                    <button
                      type="button"
                      onClick={onLogout}
                      className="text-xs text-amber-300 font-semibold underline"
                    >
                      Đăng xuất
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false)
                      onOpenLogin()
                    }}
                    className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-white/15 py-2 text-xs font-semibold text-white"
                  >
                    <Icon name="key" size={14} />
                    <span>Đăng nhập mã truy cập</span>
                  </button>
                )}
              </div>
            )}
            <a
              href="#/tro-ly-ai"
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-500 py-2.5 text-sm font-bold text-emerald-950 shadow"
            >
              <Icon name="sparkles" size={18} />
              <span>Mở Khung Chat Trợ Lý AI</span>
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
