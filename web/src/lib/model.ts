import { DomainError, Portfolio, Stock, type RebalanceResult } from '@portfolio/domain'
import { parsePercent, parsePrice, parseShares } from './inputs'

/** What the inputs hold: text exactly as typed, so a half-typed value does not crash the page. */
export interface PositionDraft {
  readonly symbol: string
  readonly shares: string
  readonly price: string
}

export interface AllocationDraft {
  readonly symbol: string
  readonly weight: string
}

export type Evaluation =
  | { readonly ok: true; readonly result: RebalanceResult }
  | { readonly ok: false; readonly message: string }

/**
 * Builds the domain portfolio from the drafts and asks it to rebalance.
 *
 * This is the only place where the UI touches domain types. It parses every field first so the error
 * message points at the input the person can fix, then delegates to `Portfolio.rebalance()`; the
 * algorithm is never reimplemented here.
 */
export function evaluate(
  positions: readonly PositionDraft[],
  allocations: readonly AllocationDraft[],
): Evaluation {
  try {
    const portfolio = new Portfolio()
    const stocks = new Map<string, Stock>()

    for (const draft of positions) {
      const price = parsePrice(draft.price)
      if (!price.ok) {
        return { ok: false, message: `${draft.symbol} price: ${price.message}` }
      }
      const shares = parseShares(draft.shares)
      if (!shares.ok) {
        return { ok: false, message: `${draft.symbol} shares: ${shares.message}` }
      }
      const stock = stocks.get(draft.symbol) ?? new Stock(draft.symbol, price.value)
      stocks.set(draft.symbol, stock)
      portfolio.addStock(stock, shares.value)
    }

    for (const draft of allocations) {
      const weight = parsePercent(draft.weight)
      if (!weight.ok) {
        return { ok: false, message: `${draft.symbol} weight: ${weight.message}` }
      }
      // Reuse the held stock so one price serves both sides; a symbol that is only a target still
      // needs a price, and the domain reports that as a missing-price error.
      const stock = stocks.get(draft.symbol) ?? new Stock(draft.symbol)
      stocks.set(draft.symbol, stock)
      portfolio.allocate(stock, weight.value)
    }

    return { ok: true, result: portfolio.rebalance() }
  } catch (error) {
    // Domain constructors validate too. The whole build stays inside the guard so a duplicate or a
    // malformed symbol becomes a message instead of an exception thrown during render.
    if (error instanceof DomainError) {
      return { ok: false, message: error.message }
    }
    throw error
  }
}

/** Sum of the parsed weights, or `undefined` while any field is invalid. */
export function totalWeightBps(allocations: readonly AllocationDraft[]): number | undefined {
  let total = 0
  for (const draft of allocations) {
    const weight = parsePercent(draft.weight)
    if (!weight.ok) {
      return undefined
    }
    total += weight.value
  }
  return total
}
