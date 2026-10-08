import { useState, type FormEvent } from 'react'
import { ApiError, login } from '../api'
import { saveToken } from '../storage'
import { formatAccessCode } from '../text'

interface Props {
  isOpen: boolean
  notice?: string | null
  onClose: () => void
  onSuccess: () => void
}

export function LoginModal({ isOpen, notice, onClose, onSuccess }: Props) {
  const [code, setCode] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  if (!isOpen) return null

  async function submit(event: FormEvent) {
    event.preventDefault()
    if (busy || code.trim().length === 0) return
    setBusy(true)
    setError(null)
    try {
      const { token } = await login(code.trim())
      saveToken(token)
      setCode('')
      onSuccess()
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Đã có lỗi xảy ra. Vui lòng thử lại.')
      setBusy(false)
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="login-modal-title"
    >
      <div className="relative w-full max-w-md rounded-lg bg-background-50 p-6 md:p-8 shadow-2xl border border-background-200">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 w-8 h-8 flex items-center justify-center rounded-md text-foreground-500 hover:bg-background-200 hover:text-foreground-950 transition-colors cursor-pointer"
          aria-label="Đóng"
        >
          <i className="ri-close-line text-2xl" />
        </button>

        <div className="flex flex-col items-center text-center">
          <span className="w-14 h-14 flex items-center justify-center rounded-lg bg-primary-100 text-primary-700 mb-4">
            <i className="ri-key-line text-3xl" />
          </span>

          <h2 id="login-modal-title" className="font-heading font-bold text-xl text-foreground-950">
            Nhập mã truy cập nhóm
          </h2>
          <p className="mt-1.5 text-xs text-foreground-600 leading-relaxed">
            Nhập mã do trường học, hợp tác xã hoặc quản trị viên cung cấp để sử dụng đầy đủ trợ lý AI.
          </p>
        </div>

        {notice && (
          <div className="mt-4 rounded-md border border-amber-300 bg-amber-50 p-3 text-xs text-amber-900 leading-relaxed">
            {notice}
          </div>
        )}

        <form onSubmit={submit} className="mt-6 space-y-4" noValidate>
          <div>
            <label htmlFor="modal-access-code" className="sr-only">
              Mã truy cập
            </label>
            <input
              id="modal-access-code"
              type="text"
              value={code}
              onChange={(e) => setCode(formatAccessCode(e.target.value))}
              placeholder="XXXX-XXXX"
              autoFocus
              autoComplete="off"
              autoCapitalize="characters"
              spellCheck={false}
              maxLength={29}
              className="w-full rounded-md border-2 border-primary-300 bg-background-100 px-4 py-3 text-center text-xl font-mono font-bold tracking-widest uppercase text-foreground-950 placeholder:text-foreground-400 focus:border-primary-600 focus:bg-background-50 focus:outline-none"
              aria-invalid={error !== null}
            />
          </div>

          {error && (
            <div className="flex items-center gap-2 rounded-md border border-red-200 bg-red-50 p-3 text-xs text-red-700" role="alert">
              <i className="ri-error-warning-line text-base text-red-600 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 rounded-md border border-background-200 bg-background-100 text-xs font-semibold text-foreground-700 hover:bg-background-200 transition-colors cursor-pointer"
            >
              Hủy
            </button>
            <button
              type="submit"
              disabled={busy || code.trim().length === 0}
              className="flex-1 py-3 rounded-md bg-primary-500 text-background-50 text-xs font-semibold hover:bg-primary-600 disabled:opacity-50 transition-colors cursor-pointer"
            >
              {busy ? 'Đang kiểm tra...' : 'Vào hệ thống'}
            </button>
          </div>
        </form>

        <p className="mt-5 text-center text-[11px] text-foreground-500">
          Chưa có mã? Vui lòng liên hệ cán bộ khuyến nông hoặc ban quản trị HTX.
        </p>
      </div>
    </div>
  )
}
