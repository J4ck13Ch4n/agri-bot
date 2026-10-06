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

export const CONFIDENCE_LABEL: Record<Confidence, string> = {
  cao: 'Độ tin cậy cao',
  trung_binh: 'Độ tin cậy trung bình',
  thap: 'Độ tin cậy thấp',
}

/** Văn bản thuần để đọc to: bỏ dấu ** và icon. */
export function speakableText(text: string): string {
  return stripCitations(stripIcons(text)).replace(/\*\*/g, '')
}
