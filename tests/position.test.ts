import { describe, expect, it } from 'vitest'
import { InvalidSharesError, MissingPriceError, Money, Position, Stock } from '../src/index.js'

describe('Position', () => {
  it('values a holding as shares times price', () => {
    const stock = new Stock('META', Money.fromCents(50_000))
    expect(new Position(stock, 10).marketValue().cents).toBe(500_000)
  })

  it('reports zero value for an empty holding', () => {
    const stock = new Stock('META', Money.fromCents(50_000))
    expect(new Position(stock, 0).marketValue().cents).toBe(0)
  })

  it('rejects negative and fractional share counts', () => {
    const stock = new Stock('META', Money.fromCents(50_000))
    expect(() => new Position(stock, -1)).toThrow(InvalidSharesError)
    expect(() => new Position(stock, 1.5)).toThrow(InvalidSharesError)
  })

  it('cannot be valued without a price, and does not pretend it is zero', () => {
    const stock = new Stock('META')
    expect(() => new Position(stock, 10).marketValue()).toThrow(MissingPriceError)
  })

  it('exposes the symbol of its stock', () => {
    const stock = new Stock('aapl', Money.fromCents(25_000))
    expect(new Position(stock, 1).symbol).toBe('AAPL')
  })
})
