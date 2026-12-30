import { InvalidSharesError } from './errors.js'
import type { Money } from './money.js'
import type { Stock } from './stock.js'

/**
 * A holding: a stock and the shares owned.
 *
 * Immutable on purpose. Changing a holding produces a new position, which keeps the rebalancing input
 * a snapshot and makes a calculation reproducible.
 */
export class Position {
  readonly stock: Stock
  readonly shares: number

  constructor(stock: Stock, shares: number) {
    if (!Number.isInteger(shares) || shares < 0) {
      throw new InvalidSharesError(shares)
    }
    this.stock = stock
    this.shares = shares
  }

  get symbol(): string {
    return this.stock.symbol
  }

  /** Market value, not price: the price is per share, the value is for the whole position. */
  marketValue(): Money {
    return this.stock.currentPrice().times(this.shares)
  }
}
