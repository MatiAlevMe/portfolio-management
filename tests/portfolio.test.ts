import { describe, expect, it } from 'vitest'
import {
  AllocationSumError,
  DuplicateSymbolError,
  EmptyPortfolioError,
  InvalidAllocationError,
  MissingPriceError,
  Money,
  Portfolio,
  Stock,
} from '../src/index.js'

const stock = (symbol: string, cents = 25_000): Stock => new Stock(symbol, Money.fromCents(cents))

describe('Portfolio', () => {
  it('registers holdings and reports their total market value', () => {
    const portfolio = new Portfolio()
      .addStock(stock('META', 50_000), 10)
      .addStock(stock('AAPL'), 20)
    expect(portfolio.totalValue().cents).toBe(1_000_000)
    expect(portfolio.positionList).toHaveLength(2)
  })

  it('refuses to register the same holding twice', () => {
    const portfolio = new Portfolio().addStock(stock('META'), 10)
    expect(() => portfolio.addStock(stock('META'), 5)).toThrow(DuplicateSymbolError)
  })

  it('refuses to register the same allocation twice', () => {
    const portfolio = new Portfolio().allocate(stock('META'), 4_000)
    expect(() => portfolio.allocate(stock('META'), 6_000)).toThrow(DuplicateSymbolError)
  })

  it('validates the weight when an allocation is added', () => {
    const portfolio = new Portfolio()
    expect(() => portfolio.allocate(stock('META'), 10_001)).toThrow(InvalidAllocationError)
  })

  it('accepts a complete target and rejects an incomplete one with the real sum', () => {
    const complete = new Portfolio().allocate(stock('META'), 4_000).allocate(stock('AAPL'), 6_000)
    expect(() => complete.validateAllocations()).not.toThrow()

    const incomplete = new Portfolio().allocate(stock('META'), 4_000).allocate(stock('AAPL'), 5_000)
    expect(() => incomplete.validateAllocations()).toThrow(AllocationSumError)
    expect(() => incomplete.validateAllocations()).toThrow(/9000/)
  })

  it('computes current weights in basis points', () => {
    const portfolio = new Portfolio()
      .addStock(stock('META', 50_000), 10)
      .addStock(stock('AAPL', 25_000), 20)
    const weights = portfolio.currentWeightsBps()
    expect(weights.get('META')).toBe(5_000)
    expect(weights.get('AAPL')).toBe(5_000)
  })

  it('cannot rebalance an empty portfolio', () => {
    expect(() => new Portfolio().rebalance()).toThrow(EmptyPortfolioError)
  })

  it('surfaces a missing price instead of valuing the holding as zero', () => {
    const portfolio = new Portfolio().addStock(new Stock('META'), 10)
    expect(() => portfolio.totalValue()).toThrow(MissingPriceError)
  })
})
