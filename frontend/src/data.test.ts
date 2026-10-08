import { describe, expect, it } from 'vitest'
import { CROPS_DATA } from './data/cropsData'
import { KNOWLEDGE_ARTICLES, KNOWLEDGE_CATEGORIES } from './data/knowledgeData'
import { PESTS_DATA, PEST_SYMPTOMS_MAP } from './data/pestsData'
import { DISTRICTS_WEATHER, FIVE_DAY_FORECAST, TOP_3_FARMING_TASKS } from './data/weatherData'

describe('Dữ liệu Nông Nghiệp Quảng Trị', () => {
  it('thư viện cây trồng có đủ dữ liệu cây chủ lực', () => {
    expect(CROPS_DATA.length).toBeGreaterThanOrEqual(6)
    const cropIds = CROPS_DATA.map((c) => c.id)
    expect(cropIds).toContain('lua-huu-co')
    expect(cropIds).toContain('ho-tieu-vinh-linh')
    expect(cropIds).toContain('ca-phe-khe-sanh')
  })

  it('dữ liệu sâu bệnh có các triệu chứng bản đồ lọc và biện pháp sinh học', () => {
    expect(PESTS_DATA.length).toBeGreaterThanOrEqual(5)
    expect(PEST_SYMPTOMS_MAP.length).toBeGreaterThanOrEqual(6)
    for (const pest of PESTS_DATA) {
      expect(pest.bioRemedies.length).toBeGreaterThan(0)
      expect(pest.suggestedPrompt).toBeTruthy()
    }
  })

  it('dữ liệu thời tiết có đủ các huyện thị Quảng Trị', () => {
    expect(DISTRICTS_WEATHER['dong-ha']).toBeDefined()
    expect(DISTRICTS_WEATHER['huong-hoa']).toBeDefined()
    expect(DISTRICTS_WEATHER['vinh-linh']).toBeDefined()
    expect(FIVE_DAY_FORECAST.length).toBe(7)
    expect(TOP_3_FARMING_TASKS.length).toBe(3)
  })

  it('kho kiến thức có đủ 6 chuyên đề', () => {
    expect(KNOWLEDGE_CATEGORIES.length).toBe(7) // 'all' + 6 chuyên đề
    expect(KNOWLEDGE_ARTICLES.length).toBeGreaterThanOrEqual(6)
    for (const art of KNOWLEDGE_ARTICLES) {
      expect(art.contentSteps.length).toBeGreaterThan(0)
    }
  })
})
