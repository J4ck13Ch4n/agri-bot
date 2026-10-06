import { useCallback, useEffect, useRef, useState } from 'react'
import { ApiError, askChat, type ChatResponse } from '../api'
import { useSpeechRecognition, useSpeechSynthesis } from '../hooks/useSpeech'
import type { Role } from '../roles'
import { stripIcons } from '../text'
import { AnswerCard } from './AnswerCard'
import { Composer } from './Composer'
import { Icon } from './Icon'

type Message =
  | { id: string; kind: 'greeting'; text: string }
  | { id: string; kind: 'user'; text: string }
  | { id: string; kind: 'answer'; data: ChatResponse }
  | { id: string; kind: 'error'; text: string; question: string }

function newSessionId(): string {
  return typeof crypto.randomUUID === 'function'
    ? crypto.randomUUID()
    : `${Date.now().toString(16)}-${Math.random().toString(16).slice(2)}`
}

interface Props {
  role: Role
}

export function Chat({ role }: Props) {
  const [messages, setMessages] = useState<Message[]>(() => [
    { id: 'greeting', kind: 'greeting', text: role.greet },
  ])
  const [draft, setDraft] = useState('')
  const [loading, setLoading] = useState(false)

  const session = useRef(newSessionId())
  const counter = useRef(0)
  const pending = useRef<AbortController | null>(null)
  const bottom = useRef<HTMLDivElement>(null)
  const list = useRef<HTMLDivElement>(null)
  const voiceBase = useRef('')

  const nextId = () => `m${(counter.current += 1)}`

  const onTranscript = useCallback(
    (text: string) => setDraft(`${voiceBase.current} ${text}`.trim()),
    [],
  )
  const mic = useSpeechRecognition(onTranscript)
  const tts = useSpeechSynthesis()

  useEffect(() => () => pending.current?.abort(), [])

  // Câu trả lời mới: cuộn tới ĐẦU câu trả lời để đọc từ trên xuống.
  // Các trường hợp khác (câu hỏi, đang soạn, lỗi): cuộn xuống cuối.
  useEffect(() => {
    const last = messages[messages.length - 1]
    if (!loading && last?.kind === 'answer') {
      list.current
        ?.querySelector(`[data-mid="${last.id}"]`)
        ?.scrollIntoView({ block: 'start', behavior: 'smooth' })
      return
    }
    bottom.current?.scrollIntoView({ block: 'end', behavior: 'smooth' })
  }, [messages, loading])

  const send = useCallback(
    async (raw: string) => {
      const question = raw.trim()
      if (!question || loading) return
      mic.stop()
      tts.stop()
      setMessages((prev) => [...prev, { id: nextId(), kind: 'user', text: question }])
      setDraft('')
      setLoading(true)

      const controller = new AbortController()
      pending.current = controller
      try {
        const data = await askChat(question, role.key, session.current, controller.signal)
        setMessages((prev) => [...prev, { id: nextId(), kind: 'answer', data }])
      } catch (err) {
        if (controller.signal.aborted) return
        const text =
          err instanceof ApiError ? err.message : 'Đã có lỗi xảy ra. Vui lòng thử lại.'
        setMessages((prev) => [...prev, { id: nextId(), kind: 'error', text, question }])
      } finally {
        if (pending.current === controller) pending.current = null
        setLoading(false)
      }
    },
    [loading, mic, tts, role.key],
  )

  function toggleMic() {
    if (mic.listening) {
      mic.stop()
      return
    }
    voiceBase.current = draft
    mic.start()
  }

  return (
    <section className="chat" aria-label="Khung trò chuyện">
      <div className="suggest" role="list">
        {role.suggestions.map((s) => (
          <button
            key={s}
            type="button"
            role="listitem"
            className="suggest-chip"
            disabled={loading}
            onClick={() => void send(s)}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="messages" role="log" aria-live="polite" ref={list}>
        {messages.map((m) => {
          switch (m.kind) {
            case 'greeting':
              return (
                <div key={m.id} className="bubble bubble-ai">
                  <p>{stripIcons(m.text)}</p>
                </div>
              )
            case 'user':
              return (
                <div key={m.id} className="bubble bubble-user">
                  <p>{m.text}</p>
                </div>
              )
            case 'answer':
              return (
                <AnswerCard
                  key={m.id}
                  id={m.id}
                  data={m.data}
                  canSpeak={tts.supported}
                  speaking={tts.speakingId === m.id}
                  onSpeak={tts.speak}
                  onStopSpeaking={tts.stop}
                />
              )
            case 'error':
              return (
                <div key={m.id} className="bubble bubble-error" role="alert">
                  <p className="error-text">
                    <Icon name="alert" size={18} className="error-icon" />
                    <span>{m.text}</span>
                  </p>
                  <button
                    type="button"
                    className="action action-error"
                    disabled={loading}
                    onClick={() => void send(m.question)}
                  >
                    <Icon name="refresh" size={18} />
                    <span>Thử lại</span>
                  </button>
                </div>
              )
          }
        })}

        {loading && (
          <div
            className="bubble bubble-ai bubble-loading"
            role="status"
            aria-label="Đang soạn câu trả lời"
          >
            <span className="dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          </div>
        )}
        <div ref={bottom} />
      </div>

      <Composer
        value={draft}
        onChange={setDraft}
        onSend={() => void send(draft)}
        busy={loading}
        micSupported={mic.supported}
        listening={mic.listening}
        micError={mic.error}
        onMicToggle={toggleMic}
      />
    </section>
  )
}
