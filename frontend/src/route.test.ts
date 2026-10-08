import { describe, expect, it } from 'vitest'
import { parseRoute } from './route'

describe('parseRoute', () => {
  it('xử lý trang chủ / không dùng hash', () => {
    expect(parseRoute('/').path).toBe('/')
    expect(parseRoute('').path).toBe('/')
    expect(parseRoute('///').path).toBe('/')
  })

  it('xử lý các route con chuẩn HTML5', () => {
    expect(parseRoute('/tro-ly-ai').path).toBe('/tro-ly-ai')
    expect(parseRoute('/tro-ly-ai/').path).toBe('/tro-ly-ai')
    expect(parseRoute('/cay-trong').path).toBe('/cay-trong')
    expect(parseRoute('/sau-benh').path).toBe('/sau-benh')
    expect(parseRoute('/thoi-tiet').path).toBe('/thoi-tiet')
    expect(parseRoute('/kien-thuc').path).toBe('/kien-thuc')
    expect(parseRoute('/nhan-dien-anh').path).toBe('/nhan-dien-anh')
    expect(parseRoute('/dang-nhap').path).toBe('/dang-nhap')
  })

  it('trích xuất query params', () => {
    const r = parseRoute('/tro-ly-ai', '?q=benh-vang-la&ref=readdy')
    expect(r.path).toBe('/tro-ly-ai')
    expect(r.query.q).toBe('benh-vang-la')
    expect(r.query.ref).toBe('readdy')
  })

  it('tương thích ngược nếu người dùng dán hash URL cũ', () => {
    const r = parseRoute('/', '', '#/tro-ly-ai?q=test')
    expect(r.path).toBe('/tro-ly-ai')
    expect(r.query.q).toBe('test')
  })
})
