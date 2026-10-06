import type { ChatResponse } from '../api'
import {
  CONFIDENCE_LABEL,
  speakableText,
  stripCitations,
  stripIcons,
  stripTrailingAdvisory,
  toLines,
} from '../text'

interface Props {
  id: string
  data: ChatResponse
  speaking: boolean
  canSpeak: boolean
  onSpeak: (id: string, text: string) => void
  onStopSpeaking: () => void
}

export function AnswerCard({ id, data, speaking, canSpeak, onSpeak, onStopSpeaking }: Props) {
  const warning = stripIcons(data.warning ?? '')
  const cleaned = stripCitations(stripIcons(data.answer))
  // Đã có khung cảnh báo bên dưới thì bỏ câu nhắc tham vấn lặp ở cuối câu trả lời.
  const answer = warning ? stripTrailingAdvisory(cleaned) : cleaned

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

      {data.sources.length > 0 && (
        <details className="sources">
          <summary>Nguồn tham khảo ({data.sources.length})</summary>
          <ul>
            {data.sources.map((s) => (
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
        </details>
      )}

      {warning && (
        <p className="warning" role="note">
          {warning}
        </p>
      )}

      {canSpeak && (
        <button
          type="button"
          className="chip-button"
          onClick={() => (speaking ? onStopSpeaking() : onSpeak(id, speakableText(answer)))}
        >
          {speaking ? 'Dừng đọc' : 'Đọc to'}
        </button>
      )}
    </div>
  )
}
