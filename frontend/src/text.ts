import type { Confidence } from './api'

const ICON_RE = /[\p{Extended_Pictographic}\u{FE0F}\u{200D}\u{20E3}]/gu

/** Bỏ mọi emoji/biểu tượng (kể cả từ backend hoặc LLM) để giao diện không có icon. */
export function stripIcons(text: string): string {
  return text
    .replace(ICON_RE, '')
    .replace(/[ \t]{2,}/g, ' ')
    .replace(/[ \t]+$/gm, '')
    .trim()
}

/** Bỏ mã tài liệu thô như `[stem-vietgap-lua-08]` mà LLM đôi khi chèn vào câu trả lời. */
export function stripCitations(text: string): string {
  return text
    .replace(/\s*\[[a-z][a-z0-9]*(?:-[a-z0-9]+)*-\d+\]/g, '')
    .replace(/\(\s*Nguồn:?\s*\)/gi, '')
    .replace(/[ \t]+([.,;:)])/g, '$1')
    .replace(/([^.])\.\.(?!\.)/g, '$1.')
    .replace(/[ \t]{2,}/g, ' ')
    .trim()
}

const ADVISORY_RE = /(tham vấn|hỏi ý kiến|liên hệ)[^.!?\n]*(chuyên gia|cán bộ)/i

function isAdvisory(sentence: string): boolean {
  return sentence.length <= 180 && !/\d/.test(sentence) && ADVISORY_RE.test(sentence)
}

/**
 * Bỏ câu nhắc "hãy tham vấn chuyên gia" ở cuối câu trả lời. Giao diện đã có khung
 * cảnh báo riêng nên LLM thêm vào sẽ bị lặp. Chỉ bỏ các câu ở CUỐI, ngắn, không có số,
 * và không bao giờ làm câu trả lời rỗng.
 */
export function stripTrailingAdvisory(text: string): string {
  const lines = text.split('\n')
  let end = lines.length
  while (end > 0 && lines[end - 1]?.trim() === '') end -= 1

  while (end > 0) {
    const line = lines[end - 1] ?? ''
    // Tách sau . ! ? và cả sau ")" để không nuốt nhầm phần "(Nguồn: ...)" đứng trước.
    const sentences = line.split(/(?<=[.!?)])\s+/)
    let kept = sentences.length
    while (kept > 0 && isAdvisory(sentences[kept - 1] ?? '')) kept -= 1
    if (kept === sentences.length) break
    if (kept > 0) {
      lines[end - 1] = sentences.slice(0, kept).join(' ')
      break
    }
    // Cả dòng là câu nhắc: bỏ dòng, rồi xét tiếp dòng phía trên.
    end -= 1
    while (end > 0 && lines[end - 1]?.trim() === '') end -= 1
  }

  const result = lines.slice(0, end).join('\n').trim()
  return result === '' ? text : result
}

export interface Span {
  text: string
  bold: boolean
}

/** Tách `**đậm**` thành các đoạn; không dùng innerHTML nên an toàn trước XSS. */
export function parseInline(line: string): Span[] {
  const spans: Span[] = []
  const re = /\*\*(.+?)\*\*/g
  let last = 0
  for (const m of line.matchAll(re)) {
    const index = m.index ?? 0
    if (index > last) spans.push({ text: line.slice(last, index), bold: false })
    spans.push({ text: m[1] ?? '', bold: true })
    last = index + m[0].length
  }
  if (last < line.length) spans.push({ text: line.slice(last), bold: false })
  return spans
}

/** Chia câu trả lời thành các dòng, giữ dòng trống làm khoảng cách đoạn. */
export function toLines(text: string): Span[][] {
  return text.split('\n').map(parseInline)
}

export type Block =
  | { kind: 'p'; spans: Span[] }
  | { kind: 'ol' | 'ul'; items: Span[][] }

const ORDERED_RE = /^\s*\d{1,2}[.)]\s+(.+)$/
const BULLET_RE = /^\s*[-•*]\s+(.+)$/

/**
 * Gom các dòng "1. ...", "2. ..." thành danh sách các bước và "- ..." thành gạch đầu
 * dòng để đọc lướt trên điện thoại; dòng khác là đoạn văn, dòng trống bị bỏ.
 */
export function toBlocks(text: string): Block[] {
  const blocks: Block[] = []
  for (const raw of text.split('\n')) {
    const line = raw.trimEnd()
    if (line.trim() === '') continue

    const ordered = ORDERED_RE.exec(line)
    const bullet = ordered ? null : BULLET_RE.exec(line)
    const kind = ordered ? 'ol' : bullet ? 'ul' : null
    const content = ordered?.[1] ?? bullet?.[1]

    if (kind && content !== undefined) {
      const last = blocks[blocks.length - 1]
      if (last && last.kind === kind) last.items.push(parseInline(content))
      else blocks.push({ kind, items: [parseInline(content)] })
    } else {
      blocks.push({ kind: 'p', spans: parseInline(line.trim()) })
    }
  }
  return blocks
}

export const CONFIDENCE_LABEL: Record<Confidence, string> = {
  cao: 'Tin cậy cao',
  trung_binh: 'Tin cậy vừa',
  thap: 'Tin cậy thấp',
}

/** Văn bản thuần để đọc to: bỏ dấu ** và icon. */
export function speakableText(text: string): string {
  return stripCitations(stripIcons(text)).replace(/\*\*/g, '')
}

/** Giới hạn độ dài gửi đi đọc (khớp giới hạn của máy chủ), ưu tiên cắt ở cuối câu. */
export const SPEECH_MAX_CHARS = 1200

export function limitForSpeech(text: string, max = SPEECH_MAX_CHARS): string {
  if (text.length <= max) return text
  const head = text.slice(0, max)
  const lastStop = Math.max(
    head.lastIndexOf('. '),
    head.lastIndexOf('! '),
    head.lastIndexOf('? '),
    head.lastIndexOf('\n'),
  )
  if (lastStop >= max * 0.4) return head.slice(0, lastStop + 1).trim()
  const lastSpace = head.lastIndexOf(' ')
  return (lastSpace > 0 ? head.slice(0, lastSpace) : head).trim()
}

/** Định dạng mã truy cập khi gõ: viết hoa, bỏ ký tự lạ, chèn "-" sau mỗi 4 ký tự. */
export function formatAccessCode(raw: string): string {
  const clean = raw.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 24)
  return clean.replace(/(.{4})(?=.)/g, '$1-')
}
