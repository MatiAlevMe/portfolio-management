import { describe, expect, it } from 'vitest'
import {
  InvalidPriceError,
  InvalidSymbolError,
  MissingPriceError,
  Money,
  Stock,
} from '../src/index.js'

describe('Stock', () => {
  it('normalizes the symbol so comparisons stay exact', () => {
    const stock = new Stock('  meta ')
    expect(stock.symbol).toBe('META')
  })

  it('rejects symbols that are not tickers', () => {
    expect(() => new Stock('')).toThrow(InvalidSymbolError)
    expect(() => new Stock('3M')).toThrow(InvalidSymbolError)
    expect(() => new Stock('META!')).toThrow(InvalidSymbolError)
  })

  it('accepts a price in the constructor and reports it as the current price', () => {
    const stock = new Stock('AAPL', Money.fromCents(25_000))
    expect(stock.hasPrice()).toBe(true)
    expect(stock.currentPrice().cents).toBe(25_000)
  })

  it('updates the price when currentPrice receives a new one', () => {
    const stock = new Stock('AAPL')
    stock.currentPrice(Money.fromCents(25_000))
    stock.currentPrice(Money.fromCents(26_000))
    expect(stock.currentPrice().cents).toBe(26_000)
  })

  it('fails loudly when a valuation needs a price that was never provided', () => {
    const stock = new Stock('AAPL')
    expect(stock.hasPrice()).toBe(false)
    expect(() => stock.currentPrice()).toThrow(MissingPriceError)
  })

  it('rejects zero and negative prices', () => {
    const stock = new Stock('AAPL')
    expect(() => stock.currentPrice(Money.fromCents(0))).toThrow(InvalidPriceError)
    expect(() => stock.currentPrice(Money.fromCents(-100))).toThrow(InvalidPriceError)
  })
})
