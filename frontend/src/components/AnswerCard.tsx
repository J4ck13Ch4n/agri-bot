import { useEffect, useState } from 'react'
import type { ChatResponse } from '../api'
import {
  CONFIDENCE_LABEL,
  speakableText,
  stripCitations,
  stripIcons,
  stripTrailingAdvisory,
  toLines,
} from '../text'
import { Icon } from './Icon'

interface Props {
  id: string
  data: ChatResponse
  speaking: boolean
  canSpeak: boolean
  onSpeak: (id: string, text: string) => void
  onStopSpeaking: () => void
}

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    // Trình duyệt cũ hoặc không phải HTTPS: dùng cách dự phòng.
    const area = document.createElement('textarea')
    area.value = text
    area.style.position = 'fixed'
    area.style.opacity = '0'
    document.body.appendChild(area)
    area.select()
    const ok = document.execCommand('copy')
    area.remove()
    return ok
  }
}

export function AnswerCard({ id, data, speaking, canSpeak, onSpeak, onStopSpeaking }: Props) {
  const [showSources, setShowSources] = useState(false)
  const [copy, setCopy] = useState<'idle' | 'ok' | 'fail'>('idle')

  const warning = stripIcons(data.warning ?? '')
  const cleaned = stripCitations(stripIcons(data.answer))
  // Đã có khung cảnh báo bên dưới thì bỏ câu nhắc tham vấn lặp ở cuối câu trả lời.
  const answer = warning ? stripTrailingAdvisory(cleaned) : cleaned
  const sources = data.sources

  useEffect(() => {
    if (copy === 'idle') return
    const timer = window.setTimeout(() => setCopy('idle'), 1800)
    return () => window.clearTimeout(timer)
  }, [copy])

  return (
    <div className="bubble bubble-ai" data-mid={id}>
      <div className="answer">
        {toLines(answer).map((spans, i) => (
          // Các dòng chỉ đổi khi cả câu trả lời đổi, nên dùng chỉ số làm key là an toàn.
          <p key={i} className={spans.length === 0 ? 'answer-gap' : undefined}>
            {spans.map((span, j) => (span.bold ? <b key={j}>{span.text}</b> : span.text))}
          </p>
        ))}
      </div>

      {warning && (
        <p className="warning" role="note">
          <Icon name="alert" size={18} className="warning-icon" />
          <span>{warning}</span>
        </p>
      )}

      <div className="actions">
        {canSpeak && (
          <button
            type="button"
            className="action"
            aria-pressed={speaking}
            aria-label={speaking ? 'Dừng đọc' : 'Đọc to câu trả lời'}
            onClick={() => (speaking ? onStopSpeaking() : onSpeak(id, speakableText(answer)))}
          >
            <Icon name={speaking ? 'stop' : 'speaker'} size={18} />
            <span>{speaking ? 'Dừng' : 'Nghe'}</span>
          </button>
        )}

        <button
          type="button"
          className="action"
          aria-label={
            copy === 'ok' ? 'Đã sao chép' : copy === 'fail' ? 'Không sao chép được' : 'Sao chép câu trả lời'
          }
          onClick={async () => setCopy((await copyText(speakableText(answer))) ? 'ok' : 'fail')}
        >
          <Icon name={copy === 'ok' ? 'check' : copy === 'fail' ? 'alert' : 'copy'} size={18} />
          <span>{copy === 'ok' ? 'Đã chép' : copy === 'fail' ? 'Lỗi chép' : 'Chép'}</span>
        </button>

        {sources.length > 0 && (
          <button
            type="button"
            className="action"
            aria-expanded={showSources}
            aria-label={`Nguồn tham khảo, ${sources.length} nguồn`}
            onClick={() => setShowSources((v) => !v)}
          >
            <Icon name="book" size={18} />
            <span>Nguồn {sources.length}</span>
          </button>
        )}
      </div>

      {showSources && (
        <ul className="sources">
          {sources.map((s) => (
            <li key={s.id}>
              <span className="source-title">{stripIcons(s.title || s.id)}</span>
              <span className="source-meta">
                {s.source ? `${stripIcons(s.source)} · ` : ''}
                <span className={`conf conf-${s.confidence}`}>
                  {CONFIDENCE_LABEL[s.confidence] ?? ''}
                </span>
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
