import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { ChatResponse } from '../api'
import {
  CONFIDENCE_LABEL,
  speakableText,
  stripCitations,
  stripIcons,
  stripTrailingAdvisory,
  toBlocks,
  type Span,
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

// Câu trả lời dài hơn ngưỡng này (đơn vị em) sẽ tự thu gọn kèm nút "Xem tiếp".
const COLLAPSE_EM = 40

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

function Inline({ spans }: { spans: Span[] }) {
  return (
    <>
      {spans.map((span, i) => (span.bold ? <b key={i}>{span.text}</b> : span.text))}
    </>
  )
}

export function AnswerCard({ id, data, speaking, canSpeak, onSpeak, onStopSpeaking }: Props) {
  const [showSources, setShowSources] = useState(false)
  const [copy, setCopy] = useState<'idle' | 'ok' | 'fail'>('idle')
  const [canCollapse, setCanCollapse] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const answerRef = useRef<HTMLDivElement>(null)

  const warning = stripIcons(data.warning ?? '')
  const cleaned = stripCitations(stripIcons(data.answer))
  // Đã có khung cảnh báo bên dưới thì bỏ câu nhắc tham vấn lặp ở cuối câu trả lời.
  const answer = warning ? stripTrailingAdvisory(cleaned) : cleaned
  const blocks = toBlocks(answer)
  const sources = data.sources

  // Đo chiều cao tự nhiên của câu trả lời để biết có cần thu gọn không.
  useLayoutEffect(() => {
    const el = answerRef.current
    if (!el) return
    const measure = () => {
      const fontSize = parseFloat(getComputedStyle(el).fontSize) || 17
      setCanCollapse(el.scrollHeight > COLLAPSE_EM * fontSize + 8)
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [answer])

  useEffect(() => {
    if (copy === 'idle') return
    const timer = window.setTimeout(() => setCopy('idle'), 1800)
    return () => window.clearTimeout(timer)
  }, [copy])

  const collapsed = canCollapse && !expanded

  return (
    <div className="bubble bubble-ai" data-mid={id}>
      <div
        ref={answerRef}
        className={collapsed ? 'answer answer-collapsed' : 'answer'}
        id={`answer-${id}`}
      >
        {blocks.map((block, i) => {
          if (block.kind === 'p') {
            return (
              <p key={i}>
                <Inline spans={block.spans} />
              </p>
            )
          }
          const List = block.kind === 'ol' ? 'ol' : 'ul'
          return (
            <List key={i} className={block.kind === 'ol' ? 'steps' : 'points'}>
              {block.items.map((item, j) => (
                <li key={j}>
                  <span>
                    <Inline spans={item} />
                  </span>
                </li>
              ))}
            </List>
          )
        })}
      </div>

      {canCollapse && (
        <button
          type="button"
          className="more"
          aria-expanded={expanded}
          aria-controls={`answer-${id}`}
          onClick={() => setExpanded((v) => !v)}
        >
          <span>{expanded ? 'Thu gọn' : 'Xem tiếp'}</span>
          <Icon name={expanded ? 'chevron-up' : 'chevron-down'} size={18} />
        </button>
      )}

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
