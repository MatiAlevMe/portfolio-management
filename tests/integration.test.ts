import { describe, expect, it } from 'vitest'
import { Money, Portfolio, Stock } from '../src/index.js'

/**
 * End-to-end scenarios through the public API. They answer the question a reviewer actually asks:
 * "given a portfolio and a target, what does the module say to do?"
 */
describe('portfolio rebalancing end to end', () => {
  it('produces the 40/60 recommendation from the assignment', () => {
    const meta = new Stock('META', Money.fromDollars('500.00'))
    const aapl = new Stock('AAPL', Money.fromDollars('250.00'))

    const portfolio = new Portfolio()
      .addStock(meta, 10)
      .addStock(aapl, 20)
      .allocate(meta, 4_000)
      .allocate(aapl, 6_000)

    const result = portfolio.rebalance()

    expect(result.totalValue.format()).toBe('$10,000.00')
    expect(result.residual.format()).toBe('$0.00')
    expect(result.trades.map((trade) => `${trade.symbol} ${trade.action} ${trade.shares}`)).toEqual(
      ['AAPL BUY 4', 'META SELL 2'],
    )
  })

  it('handles a three-symbol portfolio with a target that is not held yet', () => {
    const meta = new Stock('META', Money.fromDollars('500.00'))
    const aapl = new Stock('AAPL', Money.fromDollars('250.00'))
    const nvda = new Stock('NVDA', Money.fromDollars('100.00'))

    const portfolio = new Portfolio()
      .addStock(meta, 10)
      .addStock(aapl, 20)
      .allocate(meta, 3_000)
      .allocate(aapl, 5_000)
      .allocate(nvda, 2_000)

    const result = portfolio.rebalance()
    const nvdaTrade = result.trades.find((trade) => trade.symbol === 'NVDA')

    expect(result.totalValue.format()).toBe('$10,000.00')
    expect(nvdaTrade?.sharesHeld).toBe(0)
    expect(nvdaTrade?.action).toBe('BUY')
    expect(nvdaTrade?.shares).toBe(20)
    expect(result.residual.cents).toBeGreaterThanOrEqual(0)
  })
})
