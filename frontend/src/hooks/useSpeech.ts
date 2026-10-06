import { useCallback, useEffect, useRef, useState } from 'react'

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

/** Đọc to bằng giọng tiếng Việt của trình duyệt. */
export function useSpeechSynthesis() {
  const supported = typeof window !== 'undefined' && 'speechSynthesis' in window
  const [speakingId, setSpeakingId] = useState<string | null>(null)

  useEffect(() => () => window.speechSynthesis?.cancel(), [])

  const stop = useCallback(() => {
    window.speechSynthesis?.cancel()
    setSpeakingId(null)
  }, [])

  const speak = useCallback((id: string, text: string) => {
    if (!('speechSynthesis' in window)) return
    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = 'vi-VN'
    utterance.rate = 0.95
    utterance.onend = () => setSpeakingId((cur) => (cur === id ? null : cur))
    utterance.onerror = () => setSpeakingId((cur) => (cur === id ? null : cur))
    setSpeakingId(id)
    window.speechSynthesis.speak(utterance)
  }, [])

  return { supported, speakingId, speak, stop }
}
