import { describe, expect, it } from 'vitest'
import { evaluate, totalWeightBps, type AllocationDraft, type PositionDraft } from './model'

const positions: readonly PositionDraft[] = [
  { symbol: 'AAPL', shares: '20', price: '250.00' },
  { symbol: 'META', shares: '10', price: '500.00' },
]

const allocations: readonly AllocationDraft[] = [
  { symbol: 'AAPL', weight: '60' },
  { symbol: 'META', weight: '40' },
]

describe('evaluate', () => {
  it('reproduces the CLI numbers for the 40/60 example', () => {
    const evaluation = evaluate(positions, allocations)
    expect(evaluation.ok).toBe(true)
    if (!evaluation.ok) {
      return
    }

    const { result } = evaluation
    expect(result.totalValue.format()).toBe('$10,000.00')
    expect(result.residual.format()).toBe('$0.00')
    expect(result.status).toBe('actions-required')

    const aapl = result.trades.find((trade) => trade.symbol === 'AAPL')
    const meta = result.trades.find((trade) => trade.symbol === 'META')
    expect(aapl).toMatchObject({ action: 'BUY', shares: 4 })
    expect(meta).toMatchObject({ action: 'SELL', shares: 2 })
  })

  it('reports a parse problem instead of throwing', () => {
    const evaluation = evaluate(
      [{ symbol: 'AAPL', shares: 'twenty', price: '250.00' }],
      [{ symbol: 'AAPL', weight: '100' }],
    )
    expect(evaluation).toMatchObject({ ok: false })
  })

  it('reports an incomplete target instead of throwing', () => {
    const evaluation = evaluate(positions, [
      { symbol: 'AAPL', weight: '60' },
      { symbol: 'META', weight: '35' },
    ])
    expect(evaluation).toMatchObject({ ok: false })
    if (!evaluation.ok) {
      expect(evaluation.message).toContain('9500')
    }
  })

  it('reports a duplicate holding instead of throwing during render', () => {
    const evaluation = evaluate(
      [...positions, { symbol: 'AAPL', shares: '1', price: '250.00' }],
      allocations,
    )
    expect(evaluation).toMatchObject({ ok: false })
  })
})

describe('totalWeightBps', () => {
  it('sums the parsed weights', () => {
    expect(totalWeightBps(allocations)).toBe(10_000)
  })

  it('is undefined while a weight is invalid', () => {
    expect(totalWeightBps([{ symbol: 'AAPL', weight: 'oops' }])).toBeUndefined()
  })
})
