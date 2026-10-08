import { useEffect, useRef, type KeyboardEvent } from 'react'
import { Icon } from './Icon'

export const MAX_LENGTH = 2000
const COUNTER_FROM = 1800
const MAX_HEIGHT = 140

interface Props {
  value: string
  onChange: (value: string) => void
  onSend: () => void
  busy: boolean
  micSupported: boolean
  listening: boolean
  micError: string | null
  onMicToggle: () => void
  /** Làm nổi nút Gửi (ví dụ sau khi người dùng vừa nói xong). */
  highlightSend?: boolean
}

export function Composer({
  value,
  onChange,
  onSend,
  busy,
  micSupported,
  listening,
  micError,
  onMicToggle,
  highlightSend = false,
}: Props) {
  const area = useRef<HTMLTextAreaElement>(null)

  // Ô nhập tự cao theo nội dung, tối đa MAX_HEIGHT.
  useEffect(() => {
    const el = area.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${Math.min(el.scrollHeight, MAX_HEIGHT)}px`
  }, [value])

  const canSend = !busy && value.trim().length > 0

  function onKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    // Bỏ qua Enter khi đang gõ dấu tiếng Việt (IME) để không gửi nhầm.
    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault()
      if (canSend) onSend()
    }
  }

  return (
    <form
      className="composer"
      onSubmit={(e) => {
        e.preventDefault()
        if (canSend) onSend()
      }}
    >
      {(listening || micError) && (
        <p className={micError ? 'composer-status status-error' : 'composer-status'} role="status">
          {micError ?? 'Đang nghe...'}
        </p>
      )}

      <div className="composer-row">
        {micSupported && (
          <button
            type="button"
            className={listening ? 'btn btn-mic btn-mic-on' : 'btn btn-mic'}
            onClick={onMicToggle}
            aria-pressed={listening}
            aria-label={listening ? 'Dừng nói' : 'Nói để hỏi'}
          >
            <Icon name={listening ? 'stop' : 'mic'} size={22} />
          </button>
        )}

        <textarea
          ref={area}
          rows={1}
          value={value}
          maxLength={MAX_LENGTH}
          placeholder="Nhập câu hỏi..."
          aria-label="Câu hỏi của bạn"
          enterKeyHint="send"
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={onKeyDown}
        />

        <button
          type="submit"
          className={highlightSend ? 'btn btn-send btn-send-ready' : 'btn btn-send'}
          disabled={!canSend}
          aria-label="Gửi câu hỏi"
        >
          <Icon name="send" size={22} />
        </button>
      </div>

      {value.length >= COUNTER_FROM && (
        <p className="composer-count">
          {value.length}/{MAX_LENGTH}
        </p>
      )}
    </form>
  )
}
