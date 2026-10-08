import { useEffect, useState } from 'react'
import { Link } from './Link'

interface Props {
  currentPath: string
  authOn: boolean
  isLoggedIn: boolean
  onOpenLogin: () => void
  onLogout: () => void
}

const NAV_ITEMS = [
  { label: 'Trang chủ', to: '/' },
  { label: 'Trợ lý AI', to: '/tro-ly-ai' },
  { label: 'Nhận diện ảnh', to: '/nhan-dien-anh' },
  { label: 'Cây trồng', to: '/cay-trong' },
  { label: 'Sâu bệnh', to: '/sau-benh' },
  { label: 'Thời tiết', to: '/thoi-tiet' },
  { label: 'Kho kiến thức', to: '/kien-thuc' },
]

export function Navbar({ currentPath, isLoggedIn, onOpenLogin }: Props) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  const isHome = currentPath === '/'
  const isTransparent = isHome && !scrolled && !mobileOpen

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [currentPath])

  const isActive = (to: string) => {
    if (to === '/') return currentPath === '/'
    return currentPath === to || currentPath.startsWith(`${to}/`)
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isTransparent
          ? 'bg-transparent'
          : 'bg-background-50/95 backdrop-blur border-b border-background-200 shadow-xs'
      }`}
    >
      <div className="w-full px-4 md:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 cursor-pointer shrink-0">
            <span
              className={`w-10 h-10 md:w-11 md:h-11 flex items-center justify-center rounded-lg transition-colors ${
                isTransparent ? 'bg-background-50/20 backdrop-blur' : 'bg-primary-500'
              }`}
            >
              <i className="ri-plant-line text-xl md:text-2xl text-background-50" />
            </span>
            <span className="flex flex-col leading-tight">
              <span
                className={`font-heading font-bold text-base md:text-lg transition-colors ${
                  isTransparent ? 'text-background-50' : 'text-primary-800'
                }`}
              >
                Nông Nghiệp AI
              </span>
              <span
                className={`text-[11px] md:text-xs font-medium tracking-wide transition-colors ${
                  isTransparent ? 'text-background-100' : 'text-secondary-600'
                }`}
              >
                Quảng Trị
              </span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Điều hướng chính">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.to)
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`px-3 py-2 text-sm font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    isTransparent
                      ? active
                        ? 'text-background-50 bg-background-50/20'
                        : 'text-background-100 hover:text-background-50 hover:bg-background-50/10'
                      : active
                        ? 'text-primary-700 bg-primary-100 font-semibold'
                        : 'text-foreground-700 hover:text-primary-700 hover:bg-primary-50'
                  }`}
                >
                  {item.label}
                </Link>
              )
            })}
          </nav>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenLogin}
              className={`hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                isTransparent
                  ? 'text-background-50 bg-background-50/15 hover:bg-background-50/25 border border-background-50/30'
                  : 'text-foreground-700 bg-background-100 hover:bg-background-200 border border-background-200/80'
              }`}
            >
              <i className="ri-user-line text-sm" />
              <span>{isLoggedIn ? 'Tài khoản' : 'Đăng nhập'}</span>
            </button>

            <Link
              to="/tro-ly-ai"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-primary-500 text-background-50 text-xs md:text-sm font-semibold hover:bg-primary-600 transition-colors cursor-pointer whitespace-nowrap shadow-xs"
            >
              <i className="ri-robot-2-line text-base" />
              <span className="sm:hidden">Hỏi AI</span>
              <span className="hidden sm:inline">Hỏi trợ lý AI</span>
            </Link>

            {/* Mobile menu trigger */}
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`lg:hidden w-10 h-10 flex items-center justify-center rounded-md cursor-pointer ${
                isTransparent
                  ? 'text-background-50 hover:bg-background-50/10'
                  : 'text-foreground-700 hover:bg-background-100'
              }`}
              aria-label={mobileOpen ? 'Đóng menu' : 'Mở menu'}
            >
              <i className={`${mobileOpen ? 'ri-close-line' : 'ri-menu-line'} text-2xl`} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-background-50/98 backdrop-blur border-b border-background-200 px-4 py-4 space-y-1 shadow-lg">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.to)
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`block px-3 py-2.5 text-sm font-medium rounded-md transition-colors ${
                  active
                    ? 'text-primary-700 bg-primary-100 font-semibold'
                    : 'text-foreground-700 hover:text-primary-700 hover:bg-primary-50'
                }`}
              >
                {item.label}
              </Link>
            )
          })}
          <div className="pt-2 border-t border-background-200 flex flex-col gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false)
                onOpenLogin()
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 text-xs font-semibold rounded-md border border-background-200 text-foreground-700 hover:bg-background-100 cursor-pointer"
            >
              <i className="ri-user-line text-sm" />
              <span>{isLoggedIn ? 'Tài khoản người dùng' : 'Đăng nhập mã truy cập'}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
