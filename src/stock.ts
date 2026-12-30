import { InvalidPriceError, InvalidSymbolError, MissingPriceError } from './errors.js'
import type { Money } from './money.js'

const SYMBOL_PATTERN = /^[A-Z][A-Z0-9.]{0,9}$/

/**
 * Normalizes a ticker to uppercase and rejects anything that is not one.
 *
 * Normalizing here, once, keeps symbol comparison exact everywhere else: `meta`, `META` and ` META `
 * must refer to the same holding.
 */
export function normalizeSymbol(symbol: string): string {
  const normalized = symbol.trim().toUpperCase()
  if (!SYMBOL_PATTERN.test(normalized)) {
    throw new InvalidSymbolError(symbol)
  }
  return normalized
}

/**
 * A stock is an instrument: a symbol and the last price the caller observed.
 *
 * It deliberately does not hold a share count. `Position` owns quantity, because the same instrument
 * can appear in several portfolios and in a target allocation where a quantity has no meaning.
 * See ADR-0003.
 */
export class Stock {
  readonly symbol: string
  private lastPrice: Money | undefined

  constructor(symbol: string, price?: Money) {
    this.symbol = normalizeSymbol(symbol)
    if (price !== undefined) {
      this.currentPrice(price)
    }
  }

  /**
   * The assignment's "Current Price" method.
   *
   * Called with an argument it receives the latest available price and remembers it; called without
   * one it returns the last known price. Failing loudly when no price exists is intentional: valuing
   * an unpriced position as zero would silently understate the portfolio.
   */
  currentPrice(price?: Money): Money {
    if (price !== undefined) {
      if (price.cents <= 0) {
        throw new InvalidPriceError(this.symbol, price.cents)
      }
      this.lastPrice = price
    }
    if (this.lastPrice === undefined) {
      throw new MissingPriceError(this.symbol)
    }
    return this.lastPrice
  }

  hasPrice(): boolean {
    return this.lastPrice !== undefined
  }
}
