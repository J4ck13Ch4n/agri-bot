import { useCallback, useEffect, useRef, useState } from 'react'
import { ApiError, fetchSpeech } from '../api'
import { limitForSpeech } from '../text'

interface RecognitionResultItem {
  transcript: string
}
interface RecognitionResult {
  isFinal: boolean
  0: RecognitionResultItem
  length: number
}
interface RecognitionEvent {
  resultIndex: number
  results: ArrayLike<RecognitionResult>
}
interface Recognition {
  lang: string
  interimResults: boolean
  continuous: boolean
  onresult: ((e: RecognitionEvent) => void) | null
  onerror: ((e: { error: string }) => void) | null
  onend: (() => void) | null
  start(): void
  stop(): void
  abort(): void
}
type RecognitionCtor = new () => Recognition

function recognitionCtor(): RecognitionCtor | null {
  const w = window as unknown as {
    SpeechRecognition?: RecognitionCtor
    webkitSpeechRecognition?: RecognitionCtor
  }
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null
}

const MIC_ERRORS: Record<string, string> = {
  'not-allowed': 'Trình duyệt chưa được cấp quyền dùng micro.',
  'service-not-allowed': 'Trình duyệt chưa được cấp quyền dùng micro.',
  'no-speech': 'Không nghe thấy giọng nói. Vui lòng thử lại.',
  'audio-capture': 'Không tìm thấy micro trên thiết bị.',
  network: 'Không kết nối được dịch vụ nhận dạng giọng nói.',
}

/** Nhận dạng giọng nói tiếng Việt (Web Speech API; chỉ Chrome/Edge/Safari mới có). */
export function useSpeechRecognition(onTranscript: (text: string) => void) {
  const supported = recognitionCtor() !== null
  const [listening, setListening] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const ref = useRef<Recognition | null>(null)
  const callback = useRef(onTranscript)

  useEffect(() => {
    callback.current = onTranscript
  }, [onTranscript])

  useEffect(() => () => ref.current?.abort(), [])

  const stop = useCallback(() => ref.current?.stop(), [])

  const start = useCallback(() => {
    const Ctor = recognitionCtor()
    if (!Ctor) return
    ref.current?.abort()
    const rec = new Ctor()
    rec.lang = 'vi-VN'
    rec.interimResults = true
    rec.continuous = false
    rec.onresult = (e) => {
      let text = ''
      for (let i = 0; i < e.results.length; i += 1) {
        const item = e.results[i]
        if (item) text += item[0].transcript
      }
      callback.current(text.trim())
    }
    rec.onerror = (e) => setError(MIC_ERRORS[e.error] ?? 'Nhận dạng giọng nói gặp lỗi.')
    rec.onend = () => setListening(false)
    ref.current = rec
    setError(null)
    setListening(true)
    try {
      rec.start()
    } catch {
      setListening(false)
    }
  }, [])

  return { supported, listening, error, start, stop }
}

export type SpeechState = 'idle' | 'loading' | 'playing' | 'error'

// WAV im lặng rất ngắn: phát ngay trong cú chạm để trình duyệt di động (nhất là
// iPhone) cho phép phát tiếng sau khi tải xong âm thanh từ máy chủ.
const SILENT_WAV = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA='

const ERROR_RESET_MS = 2500

function hasBrowserVietnameseVoice(): boolean {
  if (!('speechSynthesis' in window)) return false
  return window.speechSynthesis.getVoices().some((v) => v.lang.toLowerCase().startsWith('vi'))
}

/**
 * Đọc to bằng giọng tiếng Việt do máy chủ tạo (mp3), phát bằng thẻ audio.
 * Nếu máy chủ lỗi mà máy có sẵn giọng tiếng Việt thì dùng giọng của trình duyệt.
 * Âm thanh đã tải được giữ theo từng câu trả lời nên nghe lại không phải tải lại.
 */
export function useSpeechPlayback() {
  const [active, setActive] = useState<{
    id: string
    state: Exclude<SpeechState, 'idle'>
    message?: string
  } | null>(null)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const abortRef = useRef<AbortController | null>(null)
  const urls = useRef(new Map<string, string>())
  // Mỗi lần bấm tăng một nhịp; kết quả bất đồng bộ của lần bấm cũ bị bỏ qua.
  const run = useRef(0)

  const halt = useCallback(() => {
    run.current += 1
    abortRef.current?.abort()
    abortRef.current = null
    const audio = audioRef.current
    if (audio) {
      audio.onended = null
      audio.onerror = null
      audio.pause()
    }
    if ('speechSynthesis' in window) window.speechSynthesis.cancel()
  }, [])

  const stop = useCallback(() => {
    halt()
    setActive(null)
  }, [halt])

  useEffect(() => {
    const cache = urls.current
    return () => {
      halt()
      cache.forEach((url) => URL.revokeObjectURL(url))
      cache.clear()
    }
  }, [halt])

  useEffect(() => {
    if (active?.state !== 'error') return
    const timer = window.setTimeout(() => setActive(null), ERROR_RESET_MS)
    return () => window.clearTimeout(timer)
  }, [active])

  const speak = useCallback(
    async (id: string, text: string) => {
      halt()
      const mine = run.current
      const isCurrent = () => run.current === mine

      const audio = audioRef.current ?? (audioRef.current = new Audio())
      // Mở khóa phát tiếng ngay trong cú chạm, trước khi chờ mạng.
      audio.src = SILENT_WAV
      void audio.play().catch(() => undefined)
      setActive({ id, state: 'loading' })

      try {
        let url = urls.current.get(id)
        if (!url) {
          const controller = new AbortController()
          abortRef.current = controller
          const blob = await fetchSpeech(limitForSpeech(text), controller.signal)
          if (!isCurrent()) return
          url = URL.createObjectURL(blob)
          urls.current.set(id, url)
        }
        audio.onended = () => {
          if (isCurrent()) setActive(null)
        }
        audio.onerror = () => {
          if (isCurrent()) setActive({ id, state: 'error', message: 'Không phát được âm thanh.' })
        }
        audio.src = url
        await audio.play()
        if (isCurrent()) setActive({ id, state: 'playing' })
      } catch (err) {
        if (!isCurrent()) return
        if (hasBrowserVietnameseVoice()) {
          const utterance = new SpeechSynthesisUtterance(text)
          utterance.lang = 'vi-VN'
          utterance.rate = 0.95
          utterance.onend = () => {
            if (isCurrent()) setActive(null)
          }
          utterance.onerror = utterance.onend
          window.speechSynthesis.speak(utterance)
          setActive({ id, state: 'playing' })
          return
        }
        setActive({
          id,
          state: 'error',
          message: err instanceof ApiError ? err.message : 'Không đọc được. Vui lòng thử lại.',
        })
      }
    },
    [halt],
  )

  const stateOf = useCallback(
    (id: string): SpeechState => (active?.id === id ? active.state : 'idle'),
    [active],
  )

  const messageOf = useCallback(
    (id: string): string | undefined => (active?.id === id ? active.message : undefined),
    [active],
  )

  return { stateOf, messageOf, speak, stop }
}
