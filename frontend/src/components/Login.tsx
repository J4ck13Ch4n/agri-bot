import { useState, type FormEvent } from 'react'
import { ApiError, login } from '../api'
import { saveToken } from '../storage'
import { formatAccessCode } from '../text'
import { Icon } from './Icon'

interface Props {
  /** Thông báo hiện phía trên ô nhập (ví dụ phiên hết hạn). */
  notice?: string | null
  onSuccess: () => void
}

export function Login({ notice, onSuccess }: Props) {
  const [code, setCode] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  async function submit(event: FormEvent) {
    event.preventDefault()
    if (busy || code.length === 0) return
    setBusy(true)
    setError(null)
    try {
      const { token } = await login(code)
      saveToken(token)
      onSuccess()
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Đã có lỗi xảy ra. Vui lòng thử lại.')
      setBusy(false)
    }
  }

  return (
    <section className="login" aria-labelledby="login-title">
      <span className="login-icon">
        <Icon name="key" size={30} />
      </span>
      <h2 id="login-title">Nhập mã truy cập</h2>

      {notice && (
        <p className="login-notice" role="status">
          {notice}
        </p>
      )}

      <form onSubmit={submit} noValidate>
        <label htmlFor="access-code" className="visually-hidden">
          Mã truy cập
        </label>
        <input
          id="access-code"
          className="login-input"
          value={code}
          onChange={(e) => setCode(formatAccessCode(e.target.value))}
          placeholder="XXXX-XXXX"
          autoFocus
          autoComplete="off"
          autoCapitalize="characters"
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint="go"
          maxLength={29}
          aria-invalid={error !== null}
          aria-describedby={error ? 'login-error' : undefined}
        />

        {error && (
          <p id="login-error" className="login-error" role="alert">
            <Icon name="alert" size={18} className="error-icon" />
            <span>{error}</span>
          </p>
        )}

        <button type="submit" className="login-button" disabled={busy || code.length === 0}>
          {busy ? 'Đang kiểm tra...' : 'Vào'}
        </button>
      </form>

      <p className="login-help">Mã do nhà trường hoặc hợp tác xã cung cấp.</p>
    </section>
  )
}
