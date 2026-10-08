import { useCallback, useEffect, useState } from 'react'
import { AuthError, fetchHealth, fetchSession, onUnauthorized } from './api'
import { Layout } from './components/Layout'
import { Icon } from './components/Icon'
import { AIAssistantPage } from './pages/AIAssistantPage'
import { CropsPage } from './pages/CropsPage'
import { HomePage } from './pages/HomePage'
import { ImageRecognitionPage } from './pages/ImageRecognitionPage'
import { KnowledgePage } from './pages/KnowledgePage'
import { PestsPage } from './pages/PestsPage'
import { WeatherPage } from './pages/WeatherPage'
import { clearToken, loadToken } from './storage'

type Gate = 'checking' | 'offline' | 'ready'

const EXPIRED_NOTICE = 'Phiên đăng nhập đã hết hạn. Vui lòng nhập lại mã truy cập.'

function getHashRoute(): { path: string; query: Record<string, string> } {
  const hash = window.location.hash || '#/'
  const [routePart, queryPart] = hash.split('?')
  const query: Record<string, string> = {}
  if (queryPart) {
    const sp = new URLSearchParams(queryPart)
    sp.forEach((v, k) => {
      query[k] = v
    })
  }
  return { path: routePart.replace(/\/+$/, '') || '#/', query }
}

export default function App() {
  const [route, setRoute] = useState(getHashRoute)
  const [gate, setGate] = useState<Gate>('checking')
  const [authOn, setAuthOn] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(Boolean(loadToken()))
  const [loginModalOpen, setLoginModalOpen] = useState(false)
  const [notice, setNotice] = useState<string | null>(null)

  // Lắng nghe thay đổi URL hash
  useEffect(() => {
    const onHashChange = () => {
      const current = getHashRoute()
      setRoute(current)
      if (current.path === '#/dang-nhap') {
        setLoginModalOpen(true)
      }
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const checkSession = useCallback(async () => {
    setGate('checking')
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
    if (route.path === '#/dang-nhap') {
      window.location.hash = '#/'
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
        if (path === '#/dang-nhap') {
          window.location.hash = '#/'
        }
      }}
      onLoginSuccess={handleLoginSuccess}
      onLogout={handleLogout}
    >
      {gate === 'checking' && (
        <div className="flex h-96 flex-col items-center justify-center gap-3" role="status" aria-label="Đang kết nối máy chủ">
          <div className="h-10 w-10 animate-spin rounded-full border-3 border-[#2f6b3a] border-t-transparent" />
          <p className="text-xs text-gray-500">Đang kiểm tra kết nối hệ thống...</p>
        </div>
      )}

      {gate === 'offline' && (
        <div className="mx-auto my-16 max-w-md rounded-3xl border border-red-200 bg-red-50/70 p-8 text-center" role="alert">
          <Icon name="alert" size={36} className="mx-auto text-red-600 mb-3" />
          <h2 className="text-lg font-bold text-red-950">Không kết nối được máy chủ</h2>
          <p className="mt-1 text-xs text-red-700 leading-relaxed">
            Vui lòng kiểm tra kết nối mạng hoặc thử lại sau ít phút.
          </p>
          <button
            type="button"
            onClick={() => void checkSession()}
            className="mt-5 inline-flex items-center gap-1.5 rounded-xl bg-[#2f6b3a] px-5 py-2.5 text-xs font-bold text-white shadow hover:bg-[#1f4a28]"
          >
            <Icon name="refresh" size={15} />
            <span>Thử lại</span>
          </button>
        </div>
      )}

      {gate === 'ready' && (
        <>
          {(path === '#/' || path === '' || path === '#/dang-nhap') && (
            <HomePage onOpenLogin={() => setLoginModalOpen(true)} />
          )}

          {path === '#/tro-ly-ai' && (
            <AIAssistantPage
              authOn={authOn}
              onLogout={handleLogout}
              initialQuestion={route.query.q}
            />
          )}

          {path === '#/cay-trong' && <CropsPage />}

          {path === '#/sau-benh' && <PestsPage />}

          {path === '#/thoi-tiet' && <WeatherPage />}

          {path === '#/kien-thuc' && <KnowledgePage />}

          {path === '#/nhan-dien-anh' && <ImageRecognitionPage />}
        </>
      )}
    </Layout>
  )
}
