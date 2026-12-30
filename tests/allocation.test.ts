import { describe, expect, it } from 'vitest'
import { Allocation, InvalidAllocationError, Money, Stock } from '../src/index.js'

const pricedStock = (symbol: string): Stock => new Stock(symbol, Money.fromCents(10_000))

describe('Allocation', () => {
  it('accepts a weight in basis points', () => {
    const allocation = new Allocation(pricedStock('META'), 4_000)
    expect(allocation.weightBps).toBe(4_000)
    expect(allocation.symbol).toBe('META')
  })

  it('accepts zero and one hundred percent', () => {
    expect(new Allocation(pricedStock('META'), 0).weightBps).toBe(0)
    expect(new Allocation(pricedStock('META'), 10_000).weightBps).toBe(10_000)
  })

  it('rejects a weight above one hundred percent', () => {
    expect(() => new Allocation(pricedStock('META'), 10_001)).toThrow(InvalidAllocationError)
  })

  it('rejects a negative weight', () => {
    expect(() => new Allocation(pricedStock('META'), -1)).toThrow(InvalidAllocationError)
  })

  it('rejects fractional basis points', () => {
    expect(() => new Allocation(pricedStock('META'), 1_500.5)).toThrow(InvalidAllocationError)
  })

  it('formats the weight as a percentage for humans', () => {
    expect(new Allocation(pricedStock('META'), 4_000).formatWeight()).toBe('40.00%')
    expect(new Allocation(pricedStock('META'), 5).formatWeight()).toBe('0.05%')
  })

  it('keeps its stock so it can price a target that is not held yet', () => {
    const stock = pricedStock('AAPL')
    expect(new Allocation(stock, 6_000).stock).toBe(stock)
  })
})
