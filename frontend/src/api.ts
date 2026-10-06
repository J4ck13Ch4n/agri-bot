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

const TIMEOUT_MS = 60_000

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
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question, session_id: sessionId, user_type: userType }),
      signal: timeout.signal,
    })
    if (!res.ok) {
      const body: unknown = await res.json().catch(() => null)
      const detail = detailOf(body)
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
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text }),
      signal: timeout.signal,
    })
    if (!res.ok) {
      const body: unknown = await res.json().catch(() => null)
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
