import { describe, expect, it } from 'vitest'
import {
  parseInline,
  speakableText,
  stripCitations,
  stripIcons,
  stripTrailingAdvisory,
  toLines,
} from './text'

describe('stripIcons', () => {
  it('bỏ emoji nhưng giữ tiếng Việt, dấu câu và ký hiệu thường', () => {
    expect(stripIcons('⚠️ Thông tin tham khảo — hỏi cán bộ → 5 kg/ha 100%')).toBe(
      'Thông tin tham khảo — hỏi cán bộ → 5 kg/ha 100%',
    )
  })

  it('bỏ emoji ghép nhiều thành phần và chỉ báo độ tin cậy', () => {
    expect(stripIcons('👨‍🌾 Nông dân 🟢🟡🔴 🎤 📚 🔊 🔒')).toBe('Nông dân')
  })

  it('giữ nguyên xuống dòng và gọn khoảng trắng thừa', () => {
    expect(stripIcons('Bước 1 😀   thứ nhất\n\nBước 2')).toBe('Bước 1 thứ nhất\n\nBước 2')
  })

  it('không đụng vào chữ có dấu', () => {
    const s = 'Hồ tiêu chết từ từ, tưới nước đủ ẩm'
    expect(stripIcons(s)).toBe(s)
  })
})

describe('parseInline / toLines', () => {
  it('tách đoạn đậm', () => {
    expect(parseInline('a **b** c')).toEqual([
      { text: 'a ', bold: false },
      { text: 'b', bold: true },
      { text: ' c', bold: false },
    ])
  })

  it('không diễn giải HTML (an toàn XSS)', () => {
    expect(parseInline('<img src=x onerror=alert(1)>')).toEqual([
      { text: '<img src=x onerror=alert(1)>', bold: false },
    ])
  })

  it('dòng trống cho ra mảng rỗng (khoảng cách đoạn)', () => {
    expect(toLines('a\n\nb').map((l) => l.length)).toEqual([1, 0, 1])
  })

  it('dấu ** chưa đóng được giữ nguyên', () => {
    expect(parseInline('a **b')).toEqual([{ text: 'a **b', bold: false }])
  })
})

describe('speakableText', () => {
  it('bỏ ** và icon trước khi đọc to', () => {
    expect(speakableText('**Bón lót**: lân 🌾')).toBe('Bón lót: lân')
  })
})

describe('stripCitations', () => {
  it('bỏ mã tài liệu thô nhưng giữ nguồn đọc được', () => {
    expect(stripCitations('Trồng keo lai [lam-keo-lai-01] vào mùa mưa.')).toBe(
      'Trồng keo lai vào mùa mưa.',
    )
    expect(stripCitations('(Nguồn: [stem-vietgap-lua-08]).')).toBe('.')
    expect(stripCitations('(Nguồn: Khuyến nông Quảng Trị)')).toBe('(Nguồn: Khuyến nông Quảng Trị)')
  })

  it('không để lại hai dấu chấm liền nhau, nhưng giữ dấu ba chấm', () => {
    expect(stripCitations('Đánh giá hằng năm. (Nguồn: [x-01]). Tham vấn chuyên gia.')).toBe(
      'Đánh giá hằng năm. Tham vấn chuyên gia.',
    )
    expect(stripCitations('Còn nữa...')).toBe('Còn nữa...')
  })

  it('không đụng vào ngoặc vuông thông thường', () => {
    expect(stripCitations('Mật độ [2-3] cây')).toBe('Mật độ [2-3] cây')
  })

  it('đọc to không còn mã nguồn', () => {
    expect(speakableText('**Bón lót** [nong-lua-bon-phan-03] trước khi gieo')).toBe(
      'Bón lót trước khi gieo',
    )
  })
})

describe('stripTrailingAdvisory', () => {
  it('bỏ đoạn nhắc tham vấn nằm riêng ở cuối', () => {
    expect(
      stripTrailingAdvisory(
        'Bón lót toàn bộ lân.\n\nXin lưu ý, bà con nên tham vấn chuyên gia để có thêm thông tin chi tiết và chính xác!',
      ),
    ).toBe('Bón lót toàn bộ lân.')
  })

  it('chỉ bỏ câu nhắc ở cuối cùng dòng, giữ phần nội dung phía trước', () => {
    expect(
      stripTrailingAdvisory('Nên trồng đầu mùa mưa. (Nguồn: Kiểm lâm) Hãy tham vấn chuyên gia khi cần nhé!'),
    ).toBe('Nên trồng đầu mùa mưa. (Nguồn: Kiểm lâm)')
  })

  it('bỏ nhiều dòng nhắc liên tiếp ở cuối', () => {
    expect(
      stripTrailingAdvisory('Tưới sáng sớm.\n\nLưu ý: Bạn nên tham vấn chuyên gia.\nNhớ hỏi ý kiến cán bộ khuyến nông nhé!'),
    ).toBe('Tưới sáng sớm.')
  })

  it('không bỏ thông tin liên hệ có số hoặc nhắc nằm giữa bài', () => {
    const withNumber = 'Thấy khói thì liên hệ cán bộ kiểm lâm theo số 112 ngay.'
    expect(stripTrailingAdvisory(withNumber)).toBe(withNumber)
    const middle = 'Hãy tham vấn chuyên gia về liều lượng.\nSau đó bón lót.'
    expect(stripTrailingAdvisory(middle)).toBe(middle)
  })

  it('không bao giờ làm câu trả lời rỗng', () => {
    const only = 'Hãy tham vấn chuyên gia trước khi áp dụng.'
    expect(stripTrailingAdvisory(only)).toBe(only)
  })
})
