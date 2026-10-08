import { useState, type FormEvent } from 'react'
import { ApiError, login } from '../api'
import { saveToken } from '../storage'
import { formatAccessCode } from '../text'
import { Icon } from './Icon'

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
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="login-modal-title"
    >
      <div className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl border border-emerald-900/10">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-gray-400 hover:bg-gray-100 hover:text-gray-700 transition-colors"
          aria-label="Đóng"
        >
          <Icon name="close" size={20} />
        </button>

        <div className="flex flex-col items-center text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-[#2f6b3a] shadow-inner">
            <Icon name="key" size={28} />
          </span>

          <h2 id="login-modal-title" className="mt-4 text-xl font-bold text-gray-900">
            Mã Truy Cập Nhóm
          </h2>
          <p className="mt-1 text-sm text-gray-600">
            Nhập mã truy cập được hợp tác xã, trường học hoặc quản trị viên cung cấp để sử dụng đầy đủ tính năng AI.
          </p>
        </div>

        {notice && (
          <div className="mt-4 rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs text-amber-900">
            {notice}
          </div>
        )}

        <form onSubmit={submit} className="mt-5 space-y-4" noValidate>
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
              className="w-full rounded-xl border-2 border-emerald-200 bg-emerald-50/40 px-4 py-3 text-center text-xl font-mono font-bold tracking-widest uppercase text-emerald-950 placeholder:text-gray-400 focus:border-[#2f6b3a] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2f6b3a]/20"
              aria-invalid={error !== null}
            />
          </div>

          {error && (
            <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-700" role="alert">
              <Icon name="alert" size={16} className="text-red-600 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-xl border border-gray-300 bg-white py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Hủy
            </button>
            <button
              type="submit"
              disabled={busy || code.trim().length === 0}
              className="flex-1 rounded-xl bg-[#2f6b3a] py-3 text-sm font-bold text-white shadow hover:bg-[#1f4a28] disabled:opacity-50 transition-colors"
            >
              {busy ? 'Đang kiểm tra...' : 'Xác thực'}
            </button>
          </div>
        </form>

        <p className="mt-4 text-center text-[11px] text-gray-500">
          Chưa có mã? Vui lòng liên hệ ban quản lý HTX hoặc cán bộ khuyến nông cơ sở.
        </p>
      </div>
    </div>
  )
}
