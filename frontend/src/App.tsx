import { useCallback, useEffect, useState } from 'react'
import { AuthError, fetchHealth, fetchSession, onUnauthorized } from './api'
import { Layout } from './components/Layout'
import { PageHeader } from './components/PageHeader'
import { AIAssistantPage } from './pages/AIAssistantPage'
import { CropsPage } from './pages/CropsPage'
import { HomePage } from './pages/HomePage'
import { ImageRecognitionPage } from './pages/ImageRecognitionPage'
import { KnowledgePage } from './pages/KnowledgePage'
import { PestsPage } from './pages/PestsPage'
import { WeatherPage } from './pages/WeatherPage'
import { getCurrentRoute, navigate } from './route'
import { clearToken, loadToken } from './storage'

type Gate = 'checking' | 'offline' | 'ready'

const EXPIRED_NOTICE = 'Phiên đăng nhập đã hết hạn. Vui lòng nhập lại mã truy cập.'

export default function App() {
  const [route, setRoute] = useState(getCurrentRoute)
  const [gate, setGate] = useState<Gate>('checking')
  const [authOn, setAuthOn] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(Boolean(loadToken()))
  const [loginModalOpen, setLoginModalOpen] = useState(false)
  const [notice, setNotice] = useState<string | null>(null)

  // Lắng nghe thay đổi popstate (chuẩn HTML5 pushState & history navigation)
  useEffect(() => {
    const handlePopState = () => {
      const current = getCurrentRoute()
      setRoute(current)
      if (current.path === '/dang-nhap') {
        setLoginModalOpen(true)
      }
    }
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const checkSession = useCallback(async () => {
    try {
      const health = await fetchHealth()
      setAuthOn(health.auth)
      if (!health.auth) {
        setIsLoggedIn(true)
        setGate('ready')
        return
      }
      if (!loadToken()) {
        setIsLoggedIn(false)
        setGate('ready')
        return
      }
      try {
        await fetchSession()
        setIsLoggedIn(true)
        setGate('ready')
      } catch (err) {
        if (!(err instanceof AuthError)) throw err
        clearToken()
        setIsLoggedIn(false)
        setNotice(EXPIRED_NOTICE)
        setGate('ready')
      }
    } catch {
      setGate('offline')
    }
  }, [])

  useEffect(() => {
    void checkSession()
  }, [checkSession])

  useEffect(
    () =>
      onUnauthorized(() => {
        setIsLoggedIn(false)
        setNotice(EXPIRED_NOTICE)
        setLoginModalOpen(true)
      }),
    [],
  )

  function handleLogout() {
    clearToken()
    setIsLoggedIn(false)
    setNotice(null)
  }

  function handleLoginSuccess() {
    setIsLoggedIn(true)
    setNotice(null)
    setLoginModalOpen(false)
    if (route.path === '/dang-nhap') {
      navigate('/')
    }
  }

  const path = route.path

  return (
    <Layout
      currentPath={path}
      authOn={authOn}
      isLoggedIn={isLoggedIn}
      isLoginModalOpen={loginModalOpen}
      loginNotice={notice}
      onOpenLogin={() => setLoginModalOpen(true)}
      onCloseLogin={() => {
        setLoginModalOpen(false)
        if (path === '/dang-nhap') {
          navigate('/')
        }
      }}
      onLoginSuccess={handleLoginSuccess}
      onLogout={handleLogout}
    >
      {/* Trang chủ */}
      {(path === '/' || path === '/dang-nhap') && (
        <HomePage onOpenLogin={() => setLoginModalOpen(true)} />
      )}

      {/* Trợ lý AI */}
      {path === '/tro-ly-ai' && (
        gate === 'offline' ? (
          <div className="mx-auto my-16 max-w-md rounded-lg border border-red-200 bg-red-50 p-8 text-center" role="alert">
            <i className="ri-error-warning-line text-4xl text-red-600 mb-3" />
            <h2 className="text-lg font-bold text-red-950">Không kết nối được máy chủ AI</h2>
            <p className="mt-1 text-xs text-red-700 leading-relaxed">
              Vui lòng kiểm tra kết nối mạng hoặc thử lại sau ít phút.
            </p>
            <button
              type="button"
              onClick={() => void checkSession()}
              className="mt-5 inline-flex items-center gap-1.5 rounded-md bg-primary-500 px-5 py-2.5 text-xs font-semibold text-background-50 hover:bg-primary-600 cursor-pointer"
            >
              <i className="ri-refresh-line" />
              <span>Thử lại</span>
            </button>
          </div>
        ) : (
          <AIAssistantPage
            authOn={authOn}
            onLogout={handleLogout}
            initialQuestion={route.query.q}
          />
        )
      )}

      {/* Cây trồng */}
      {(path === '/cay-trong' || path.startsWith('/cay-trong/')) && <CropsPage />}

      {/* Sâu bệnh */}
      {path === '/sau-benh' && <PestsPage />}

      {/* Thời tiết */}
      {path === '/thoi-tiet' && <WeatherPage />}

      {/* Kho kiến thức */}
      {(path === '/kien-thuc' || path.startsWith('/kien-thuc/')) && <KnowledgePage />}

      {/* Nhận diện ảnh */}
      {path === '/nhan-dien-anh' && <ImageRecognitionPage />}

      {/* Tài khoản người dùng */}
      {path === '/tai-khoan' && (
        <PageHeader
          title="Tài khoản người dùng"
          description="Đăng nhập Google hoặc mã truy cập để lưu lịch sử hỏi đáp, cây trồng quan tâm và kết quả phân tích hình ảnh."
          icon="ri-user-star-line"
        />
      )}

      {/* Trang quản trị */}
      {path === '/quan-tri' && (
        <PageHeader
          title="Trang quản trị"
          description="Quản lý người dùng, bài viết, dữ liệu cây trồng, câu hỏi thường gặp và thống kê lượt dùng AI Quảng Trị."
          icon="ri-admin-line"
        />
      )}
    </Layout>
  )
}
