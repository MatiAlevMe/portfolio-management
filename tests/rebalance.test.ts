import { describe, expect, it } from 'vitest'
import {
  Allocation,
  AllocationSumError,
  DuplicateSymbolError,
  InvalidAmountError,
  MissingPriceError,
  Money,
  Position,
  rebalance,
  Stock,
} from '../src/index.js'

const stock = (symbol: string, cents: number): Stock => new Stock(symbol, Money.fromCents(cents))
const position = (symbol: string, shares: number, cents: number): Position =>
  new Position(stock(symbol, cents), shares)
const allocation = (symbol: string, weightBps: number, cents = 25_000): Allocation =>
  new Allocation(stock(symbol, cents), weightBps)

describe('rebalance', () => {
  it('sells the excess and buys the deficit for a 40/60 target', () => {
    const result = rebalance(
      [position('META', 10, 50_000), position('AAPL', 20, 25_000)],
      [allocation('META', 4_000, 50_000), allocation('AAPL', 6_000)],
    )

    expect(result.totalValue.cents).toBe(1_000_000)
    expect(result.residual.cents).toBe(0)
    expect(result.status).toBe('actions-required')
    expect(result.trades).toMatchObject([
      { symbol: 'AAPL', action: 'BUY', shares: 4, targetValue: { cents: 600_000 } },
      { symbol: 'META', action: 'SELL', shares: 2, targetValue: { cents: 400_000 } },
    ])
  })

  it('returns only HOLD when the portfolio is already at its target', () => {
    const result = rebalance(
      [position('META', 4, 50_000), position('AAPL', 12, 25_000)],
      [allocation('META', 4_000, 50_000), allocation('AAPL', 6_000)],
    )

    expect(result.status).toBe('balanced')
    expect(result.trades.every((trade) => trade.action === 'HOLD')).toBe(true)
    expect(result.trades.every((trade) => trade.reason === 'at-target')).toBe(true)
    expect(result.residual.cents).toBe(0)
  })

  it('sells a holding in full when the allocation does not mention it', () => {
    const result = rebalance(
      [position('META', 10, 50_000), position('AAPL', 20, 25_000)],
      [allocation('AAPL', 10_000)],
    )

    const meta = result.trades.find((trade) => trade.symbol === 'META')
    expect(meta?.action).toBe('SELL')
    expect(meta?.shares).toBe(10)
    expect(meta?.targetValue.cents).toBe(0)
  })

  it('buys an allocation that is not held yet, using the allocation price', () => {
    const result = rebalance(
      [position('META', 10, 50_000)],
      [allocation('META', 4_000, 50_000), allocation('AAPL', 6_000, 25_000)],
    )

    const aapl = result.trades.find((trade) => trade.symbol === 'AAPL')
    expect(aapl?.action).toBe('BUY')
    expect(aapl?.sharesHeld).toBe(0)
    expect(aapl?.shares).toBe(12)
  })

  it('reports HOLD when one share costs more than the gap', () => {
    const result = rebalance(
      [position('META', 1, 100_000), position('AAPL', 1, 99_900)],
      [allocation('META', 5_000, 100_000), allocation('AAPL', 5_000, 99_900)],
    )

    expect(result.trades.every((trade) => trade.action === 'HOLD')).toBe(true)
    expect(result.trades.every((trade) => trade.reason === 'below-one-share')).toBe(true)
    expect(result.residual.cents).toBe(0)
  })

  it('ignores deltas below the configured minimum trade value', () => {
    const result = rebalance(
      [position('META', 10, 50_000), position('AAPL', 20, 25_000)],
      [allocation('META', 4_000, 50_000), allocation('AAPL', 6_000)],
      { minTradeValueCents: 200_000 },
    )

    const meta = result.trades.find((trade) => trade.symbol === 'META')
    expect(meta?.action).toBe('HOLD')
    expect(meta?.reason).toBe('below-threshold')
  })

  it('never spends more than the sales raised when prices do not divide evenly', () => {
    // META is over target by exactly one share, which raises $333.33. AAPL wants four shares but only
    // three are affordable, so the fourth must not be recommended. This is the case a single flooring
    // pass gets wrong.
    const result = rebalance(
      [position('META', 3, 33_333), position('AAPL', 1, 10_000)],
      [allocation('META', 5_000, 33_333), allocation('AAPL', 5_000, 10_000)],
    )

    const meta = result.trades.find((trade) => trade.symbol === 'META')
    const aapl = result.trades.find((trade) => trade.symbol === 'AAPL')

    expect(meta?.shares).toBe(1)
    expect(aapl?.shares).toBe(3)
    expect(aapl?.reason).toBe('rebalance')
    expect(result.residual.cents).toBeGreaterThanOrEqual(0)
    expect(aapl?.value.cents).toBeLessThanOrEqual(meta?.value.cents ?? 0)
  })

  it('reports insufficient proceeds when a sale cannot fund any purchase', () => {
    const result = rebalance(
      [position('META', 10, 50_000), position('AAPL', 20, 25_000)],
      [allocation('META', 4_000, 50_000), allocation('AAPL', 6_000)],
      { minTradeValueCents: 600_000 },
    )

    expect(result.trades.every((trade) => trade.action === 'HOLD')).toBe(true)
    expect(result.residual.cents).toBe(0)
  })

  it('rejects an incomplete target allocation', () => {
    expect(() =>
      rebalance([position('META', 10, 50_000)], [allocation('META', 4_000, 50_000)]),
    ).toThrow(AllocationSumError)
  })

  it('rejects duplicate symbols even when called with plain arrays', () => {
    expect(() =>
      rebalance(
        [position('META', 10, 50_000), position('META', 5, 50_000)],
        [allocation('META', 10_000, 50_000)],
      ),
    ).toThrow(DuplicateSymbolError)
  })

  it('rejects a negative minimum trade value', () => {
    expect(() =>
      rebalance([position('META', 10, 50_000)], [allocation('META', 10_000, 50_000)], {
        minTradeValueCents: -1,
      }),
    ).toThrow(InvalidAmountError)
  })

  it('reports an empty result when the portfolio is worth nothing', () => {
    const result = rebalance([position('META', 0, 50_000)], [allocation('META', 10_000, 50_000)])

    expect(result.status).toBe('empty')
    expect(result.trades).toHaveLength(0)
    expect(result.totalValue.cents).toBe(0)
  })

  it('needs a price for every symbol it has to size', () => {
    const unpriced = new Position(new Stock('META'), 10)
    expect(() => rebalance([unpriced], [allocation('META', 10_000, 50_000)])).toThrow(
      MissingPriceError,
    )
  })

  it('is deterministic', () => {
    const positions = [position('META', 10, 50_000), position('AAPL', 20, 25_000)]
    const allocations = [allocation('META', 4_000, 50_000), allocation('AAPL', 6_000)]

    expect(rebalance(positions, allocations)).toEqual(rebalance(positions, allocations))
  })

  it('never assigns more target value than the portfolio is worth', () => {
    const result = rebalance(
      [position('META', 3, 33_333), position('AAPL', 1, 10_000), position('NVDA', 7, 14_285)],
      [
        allocation('META', 3_333, 33_333),
        allocation('AAPL', 3_333, 10_000),
        allocation('NVDA', 3_334, 14_285),
      ],
    )

    const assigned = result.trades.reduce((total, trade) => total + trade.targetValue.cents, 0)
    expect(assigned).toBeLessThanOrEqual(result.totalValue.cents)
  })

  it('reports current and target weights per trade', () => {
    const result = rebalance(
      [position('META', 10, 50_000), position('AAPL', 20, 25_000)],
      [allocation('META', 4_000, 50_000), allocation('AAPL', 6_000)],
    )

    expect(result.trades).toMatchObject([
      { symbol: 'AAPL', currentWeightBps: 5_000, targetWeightBps: 6_000 },
      { symbol: 'META', currentWeightBps: 5_000, targetWeightBps: 4_000 },
    ])
  })
})
