import { clearToken, loadToken } from './storage'

export type Confidence = 'cao' | 'trung_binh' | 'thap'

export interface Source {
  id: string
  title: string
  source: string
  confidence: Confidence
}

export interface ChatResponse {
  answer: string
  sources: Source[]
  domain: string
  user_type: string | null
  warning: string
  session_id: string
  latency_ms: number
}

export class ApiError extends Error {
  readonly status?: number

  constructor(message: string, status?: number) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

/** Máy chủ từ chối vì chưa đăng nhập hoặc token hết hạn/bị thu hồi. */
export class AuthError extends ApiError {
  constructor(message: string) {
    super(message, 401)
    this.name = 'AuthError'
  }
}

const TIMEOUT_MS = 60_000

let unauthorizedHandler: (() => void) | null = null

/** Đăng ký hàm được gọi khi máy chủ trả 401 (để giao diện quay về trang nhập mã). */
export function onUnauthorized(handler: () => void): () => void {
  unauthorizedHandler = handler
  return () => {
    if (unauthorizedHandler === handler) unauthorizedHandler = null
  }
}

function authHeaders(): Record<string, string> {
  const token = loadToken()
  return token ? { Authorization: `Bearer ${token}` } : {}
}

/** 401: xóa token cũ, báo cho giao diện, rồi ném AuthError. */
function rejectUnauthorized(detail: string | null): never {
  clearToken()
  unauthorizedHandler?.()
  throw new AuthError(detail ?? 'Phiên đăng nhập đã hết hạn. Vui lòng nhập lại mã truy cập.')
}

/**
 * Địa chỉ backend: ?api=... (tiện debug) > VITE_API_URL > cùng origin.
 * Khi chạy `npm run dev`, cùng origin được Vite proxy sang FastAPI.
 */
export function apiBase(): string {
  const fromQuery = new URLSearchParams(window.location.search).get('api')
  const base = fromQuery || import.meta.env.VITE_API_URL || ''
  return base.replace(/\/+$/, '')
}

function detailOf(body: unknown): string | null {
  if (body && typeof body === 'object' && 'detail' in body) {
    const detail = (body as { detail: unknown }).detail
    if (typeof detail === 'string') return detail
  }
  return null
}

export async function askChat(
  question: string,
  userType: string,
  sessionId: string,
  signal?: AbortSignal,
): Promise<ChatResponse> {
  const timeout = new AbortController()
  const timer = window.setTimeout(() => timeout.abort(), TIMEOUT_MS)
  const onAbort = () => timeout.abort()
  signal?.addEventListener('abort', onAbort)

  try {
    const res = await fetch(`${apiBase()}/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...authHeaders() },
      body: JSON.stringify({ question, session_id: sessionId, user_type: userType }),
      signal: timeout.signal,
    })
    if (!res.ok) {
      const body: unknown = await res.json().catch(() => null)
      const detail = detailOf(body)
      if (res.status === 401) rejectUnauthorized(detail)
      if (res.status === 429 || res.status === 503) {
        throw new ApiError(
          detail ?? 'Hệ thống đang quá tải. Vui lòng thử lại sau ít phút.',
          res.status,
        )
      }
      if (res.status === 422) {
        throw new ApiError(
          detail ?? 'Câu hỏi không hợp lệ (để trống hoặc dài quá 2000 ký tự).',
          res.status,
        )
      }
      throw new ApiError(detail ?? `Máy chủ gặp lỗi (mã ${res.status}). Vui lòng thử lại.`, res.status)
    }
    return (await res.json()) as ChatResponse
  } catch (err) {
    if (err instanceof ApiError) throw err
    if (signal?.aborted) throw err
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw new ApiError('Máy chủ phản hồi quá lâu. Vui lòng thử lại.')
    }
    throw new ApiError('Không kết nối được máy chủ. Vui lòng kiểm tra mạng và thử lại.')
  } finally {
    window.clearTimeout(timer)
    signal?.removeEventListener('abort', onAbort)
  }
}

/** Xin máy chủ đọc to một đoạn văn tiếng Việt; trả về dữ liệu mp3. */
export async function fetchSpeech(text: string, signal?: AbortSignal): Promise<Blob> {
  const timeout = new AbortController()
  const timer = window.setTimeout(() => timeout.abort(), TIMEOUT_MS)
  const onAbort = () => timeout.abort()
  signal?.addEventListener('abort', onAbort)

  try {
    const res = await fetch(`${apiBase()}/tts`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...authHeaders() },
      body: JSON.stringify({ text }),
      signal: timeout.signal,
    })
    if (!res.ok) {
      const body: unknown = await res.json().catch(() => null)
      if (res.status === 401) rejectUnauthorized(detailOf(body))
      throw new ApiError(
        detailOf(body) ?? `Không tạo được giọng đọc (mã ${res.status}).`,
        res.status,
      )
    }
    const blob = await res.blob()
    if (blob.size === 0) throw new ApiError('Giọng đọc trả về rỗng. Vui lòng thử lại.')
    return blob
  } catch (err) {
    if (err instanceof ApiError) throw err
    if (signal?.aborted) throw err
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw new ApiError('Giọng đọc phản hồi quá lâu. Vui lòng thử lại.')
    }
    throw new ApiError('Không kết nối được máy chủ. Vui lòng kiểm tra mạng và thử lại.')
  } finally {
    window.clearTimeout(timer)
    signal?.removeEventListener('abort', onAbort)
  }
}

export interface Health {
  auth: boolean
  authReady: boolean
}

/** Hỏi máy chủ có bật đăng nhập không (không cần token). */
export async function fetchHealth(): Promise<Health> {
  try {
    const res = await fetch(`${apiBase()}/health`)
    if (!res.ok) throw new ApiError(`Máy chủ gặp lỗi (mã ${res.status}).`, res.status)
    const body = (await res.json()) as { auth?: boolean; auth_ready?: boolean }
    return { auth: body.auth === true, authReady: body.auth_ready !== false }
  } catch (err) {
    if (err instanceof ApiError) throw err
    throw new ApiError('Không kết nối được máy chủ. Vui lòng kiểm tra mạng và thử lại.')
  }
}

/** Kiểm tra token đang lưu còn dùng được không; ném AuthError nếu hết hạn. */
export async function fetchSession(): Promise<string> {
  let res: Response
  try {
    res = await fetch(`${apiBase()}/auth/me`, { headers: authHeaders() })
  } catch {
    throw new ApiError('Không kết nối được máy chủ. Vui lòng kiểm tra mạng và thử lại.')
  }
  const body: unknown = await res.json().catch(() => null)
  if (res.status === 401) throw new AuthError(detailOf(body) ?? 'Cần đăng nhập.')
  if (!res.ok) throw new ApiError(detailOf(body) ?? `Máy chủ gặp lỗi (mã ${res.status}).`, res.status)
  return (body as { label: string }).label
}

/** Đổi mã truy cập lấy token. Lỗi trả về thông báo tiếng Việt để hiện cho người dùng. */
export async function login(code: string): Promise<{ token: string; label: string }> {
  let res: Response
  try {
    res = await fetch(`${apiBase()}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code }),
    })
  } catch {
    throw new ApiError('Không kết nối được máy chủ. Vui lòng kiểm tra mạng và thử lại.')
  }
  const body: unknown = await res.json().catch(() => null)
  if (!res.ok) {
    throw new ApiError(detailOf(body) ?? `Máy chủ gặp lỗi (mã ${res.status}).`, res.status)
  }
  const data = body as { token: string; label: string }
  return { token: data.token, label: data.label }
}
