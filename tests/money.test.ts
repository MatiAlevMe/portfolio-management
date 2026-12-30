import { describe, expect, it } from 'vitest'
import { InvalidAmountError, Money } from '../src/index.js'

describe('Money', () => {
  it('stores integer cents and rejects fractions of a cent', () => {
    expect(Money.fromCents(1_050).cents).toBe(1_050)
    expect(() => Money.fromCents(10.5)).toThrow(InvalidAmountError)
  })

  it('parses decimal dollar strings without going through floating point', () => {
    expect(Money.fromDollars('500').cents).toBe(50_000)
    expect(Money.fromDollars('500.5').cents).toBe(50_050)
    expect(Money.fromDollars('500.50').cents).toBe(50_050)
    expect(Money.fromDollars('-12.34').cents).toBe(-1_234)
  })

  it('rejects malformed amounts', () => {
    expect(() => Money.fromDollars('12,34')).toThrow(InvalidAmountError)
    expect(() => Money.fromDollars('1.234')).toThrow(InvalidAmountError)
    expect(() => Money.fromDollars('abc')).toThrow(InvalidAmountError)
  })

  it('adds and subtracts amounts exactly', () => {
    const left = Money.fromCents(10)
    const right = Money.fromCents(20)
    expect(left.add(right).cents).toBe(30)
    expect(left.subtract(right).cents).toBe(-10)
  })

  it('multiplies only by integer factors, which is what shares are', () => {
    expect(Money.fromCents(250).times(4).cents).toBe(1_000)
    expect(() => Money.fromCents(250).times(1.5)).toThrow(InvalidAmountError)
  })

  it('formats with thousands separators, two decimals and a sign', () => {
    expect(Money.fromCents(0).format()).toBe('$0.00')
    expect(Money.fromCents(123_456_789).format()).toBe('$1,234,567.89')
    expect(Money.fromCents(-123_456).format()).toBe('-$1,234.56')
    expect(Money.fromCents(5).format()).toBe('$0.05')
  })

  it('compares values instead of object identity', () => {
    expect(Money.fromCents(100).equals(Money.fromCents(100))).toBe(true)
    expect(Money.fromCents(100).equals(Money.fromCents(101))).toBe(false)
  })
})
