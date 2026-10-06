import { useCallback, useEffect, useState } from 'react'
import { AuthError, fetchHealth, fetchSession, onUnauthorized } from './api'
import { Chat } from './components/Chat'
import { Icon } from './components/Icon'
import { Login } from './components/Login'
import { RolePicker } from './components/RolePicker'
import { roleByKey, type RoleKey } from './roles'
import { clearToken, loadRole, loadToken, saveRole } from './storage'

// checking: đang hỏi máy chủ | offline: không liên lạc được | required: cần nhập mã | ready: vào được
type Gate = 'checking' | 'offline' | 'required' | 'ready'

const EXPIRED_NOTICE = 'Phiên đăng nhập đã hết hạn. Vui lòng nhập lại mã.'

export default function App() {
  // Người dùng cũ vào thẳng khung chat với vai trò đã chọn lần trước.
  const [roleKey, setRoleKey] = useState<RoleKey | null>(loadRole)
  const [lastRole, setLastRole] = useState<RoleKey | null>(roleKey)
  const [gate, setGate] = useState<Gate>('checking')
  const [authOn, setAuthOn] = useState(false)
  const [notice, setNotice] = useState<string | null>(null)
  const role = roleKey ? roleByKey(roleKey) : null

  const checkSession = useCallback(async () => {
    setGate('checking')
    try {
      const health = await fetchHealth()
      setAuthOn(health.auth)
      if (!health.auth) {
        setGate('ready')
        return
      }
      if (!health.authReady) {
        setNotice('Máy chủ chưa cấu hình đăng nhập. Vui lòng liên hệ quản trị.')
        setGate('required')
        return
      }
      if (!loadToken()) {
        setGate('required')
        return
      }
      try {
        await fetchSession()
        setGate('ready')
      } catch (err) {
        if (!(err instanceof AuthError)) throw err
        clearToken()
        setNotice(EXPIRED_NOTICE)
        setGate('required')
      }
    } catch {
      setGate('offline')
    }
  }, [])

  useEffect(() => {
    void checkSession()
  }, [checkSession])

  // Đang dùng mà máy chủ báo 401 (token hết hạn hoặc mã bị thu hồi): quay về trang nhập mã.
  useEffect(
    () =>
      onUnauthorized(() => {
        setNotice(EXPIRED_NOTICE)
        setGate('required')
      }),
    [],
  )

  function pickRole(key: RoleKey) {
    saveRole(key)
    setLastRole(key)
    setRoleKey(key)
  }

  function logout() {
    clearToken()
    setNotice(null)
    setGate('required')
  }

  return (
    <div className="app">
      <header className="header">
        <div className="header-inner">
          <span className="logo">
            <Icon name="logo" size={24} />
          </span>
          <div className="brand">
            <h1>Nông Lâm AI</h1>
            <p>Trợ lý nông-lâm nghiệp &amp; STEM Quảng Trị</p>
          </div>

          {gate === 'ready' && role && (
            <button
              type="button"
              className="role-switch"
              onClick={() => setRoleKey(null)}
              aria-label={`Đổi vai trò, hiện tại: ${role.name}`}
            >
              <Icon name={role.icon} size={20} />
              <span className="role-switch-name">{role.short ?? role.name}</span>
              <Icon name="chevron-down" size={18} />
            </button>
          )}
        </div>
      </header>

      <main className="main">
        {gate === 'checking' && (
          <div className="center" role="status" aria-label="Đang kiểm tra">
            <span className="dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          </div>
        )}

        {gate === 'offline' && (
          <div className="center" role="alert">
            <p className="center-text">Không kết nối được máy chủ.</p>
            <button type="button" className="action" onClick={() => void checkSession()}>
              <Icon name="refresh" size={18} />
              <span>Thử lại</span>
            </button>
          </div>
        )}

        {gate === 'required' && (
          <Login
            notice={notice}
            onSuccess={() => {
              setNotice(null)
              setGate('ready')
            }}
          />
        )}

        {gate === 'ready' &&
          (role ? (
            <Chat key={role.key} role={role} />
          ) : (
            <RolePicker
              current={lastRole}
              onPick={pickRole}
              onLogout={authOn ? logout : undefined}
            />
          ))}
      </main>
    </div>
  )
}
