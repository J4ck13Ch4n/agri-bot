import { describe, expect, it } from 'vitest'
import { parseHashRoute } from './route'

describe('parseHashRoute', () => {
  it('chuẩn hóa các trường hợp trang chủ về #/', () => {
    expect(parseHashRoute('').path).toBe('#/')
    expect(parseHashRoute('#').path).toBe('#/')
    expect(parseHashRoute('#/').path).toBe('#/')
    expect(parseHashRoute('#//').path).toBe('#/')
  })

  it('xử lý trang con và bỏ trailing slash', () => {
    expect(parseHashRoute('#/tro-ly-ai').path).toBe('#/tro-ly-ai')
    expect(parseHashRoute('#/tro-ly-ai/').path).toBe('#/tro-ly-ai')
    expect(parseHashRoute('#/cay-trong').path).toBe('#/cay-trong')
  })

  it('trích xuất query params', () => {
    const r = parseHashRoute('#/tro-ly-ai?q=hoi-sau-benh&mode=fast')
    expect(r.path).toBe('#/tro-ly-ai')
    expect(r.query.q).toBe('hoi-sau-benh')
    expect(r.query.mode).toBe('fast')
  })
})
