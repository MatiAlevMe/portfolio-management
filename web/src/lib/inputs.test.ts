import { describe, expect, it } from 'vitest'
import { parsePercent, parsePrice, parseShares } from './inputs'

describe('parsePercent', () => {
  it('converts a whole percentage to basis points', () => {
    expect(parsePercent('40')).toEqual({ ok: true, value: 4000 })
  })

  it('keeps two decimals exact without floating point', () => {
    expect(parsePercent('40.05')).toEqual({ ok: true, value: 4005 })
    expect(parsePercent('0.01')).toEqual({ ok: true, value: 1 })
  })

  it('rejects a weight above 100 percent', () => {
    expect(parsePercent('100.01')).toMatchObject({ ok: false })
  })

  it('rejects more than two decimals', () => {
    expect(parsePercent('40.005')).toMatchObject({ ok: false })
  })

  it('rejects empty and negative input', () => {
    expect(parsePercent('')).toMatchObject({ ok: false })
    expect(parsePercent('-5')).toMatchObject({ ok: false })
  })
})

describe('parsePrice', () => {
  it('parses a decimal price into integer cents', () => {
    const result = parsePrice('250.5')
    expect(result.ok && result.value.cents).toBe(25050)
  })

  it('accepts thousands separators', () => {
    const result = parsePrice('1,250.00')
    expect(result.ok && result.value.cents).toBe(125000)
  })

  it('rejects zero and negative prices', () => {
    expect(parsePrice('0.00')).toMatchObject({ ok: false })
    expect(parsePrice('-1')).toMatchObject({ ok: false })
  })

  it('rejects text that is not a price', () => {
    expect(parsePrice('2.5.0')).toMatchObject({ ok: false })
  })

  it('rejects a price that cents cannot represent exactly', () => {
    expect(parsePrice('99999999999999999999')).toMatchObject({ ok: false })
  })
})

describe('parseShares', () => {
  it('accepts a whole number', () => {
    expect(parseShares('20')).toEqual({ ok: true, value: 20 })
  })

  it('rejects fractions', () => {
    expect(parseShares('2.5')).toMatchObject({ ok: false })
  })
})
