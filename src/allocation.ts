import { InvalidAllocationError } from './errors.js'
import type { Stock } from './stock.js'

/** 100% expressed in basis points. One basis point is 0.01%. */
export const TOTAL_WEIGHT_BPS = 10_000

/**
 * A target weight for a stock.
 *
 * The allocation keeps the `Stock`, not just the symbol, because a target that is not held yet still
 * needs a price to size the purchase. When the symbol is also held, the position's price wins, so a
 * stale reference in the allocation can never overrule the live holding.
 *
 * Weights are integer basis points: 0.01% is the smallest representable step, so no floating point
 * comparison is ever needed to validate a portfolio. See ADR-0004.
 */
export class Allocation {
  readonly stock: Stock
  readonly weightBps: number

  constructor(stock: Stock, weightBps: number) {
    if (!Number.isInteger(weightBps) || weightBps < 0 || weightBps > TOTAL_WEIGHT_BPS) {
      throw new InvalidAllocationError(stock.symbol, weightBps)
    }
    this.stock = stock
    this.weightBps = weightBps
  }

  get symbol(): string {
    return this.stock.symbol
  }

  /** Weight as a percentage string, for documentation and output. */
  formatWeight(): string {
    return `${(this.weightBps / 100).toFixed(2)}%`
  }
}
