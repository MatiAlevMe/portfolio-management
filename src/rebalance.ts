import { TOTAL_WEIGHT_BPS, type Allocation } from './allocation.js'
import {
  AllocationSumError,
  DuplicateSymbolError,
  InvalidAmountError,
  MissingPriceError,
} from './errors.js'
import { Money } from './money.js'
import type { Position } from './position.js'

export type TradeAction = 'BUY' | 'SELL' | 'HOLD'
export type TradeReason =
  'rebalance' | 'at-target' | 'below-threshold' | 'below-one-share' | 'insufficient-proceeds'
export type RebalanceStatus = 'empty' | 'balanced' | 'actions-required'

export interface RebalanceOptions {
  /** Deltas below this amount are reported as HOLD instead of a trade. Defaults to 0. */
  readonly minTradeValueCents?: number
}

export interface Trade {
  readonly symbol: string
  readonly action: TradeAction
  /** Absolute traded quantity. The direction lives in `action`, never in a negative number. */
  readonly shares: number
  /** Shares held before rebalancing, so the result describes the portfolio without extra lookups. */
  readonly sharesHeld: number
  readonly pricePerShare: Money
  /** Money moved by the trade: `shares × price`. Zero for HOLD. */
  readonly value: Money
  readonly currentValue: Money
  readonly targetValue: Money
  /** Target value minus current value. Positive means buy, negative means sell. */
  readonly delta: Money
  readonly targetWeightBps: number
  readonly currentWeightBps: number
  readonly reason: TradeReason
}

export interface RebalanceResult {
  readonly totalValue: Money
  readonly trades: readonly Trade[]
  /** Money raised by sales minus money spent on purchases. Never negative. */
  readonly residual: Money
  readonly status: RebalanceStatus
}

/**
 * Computes the trades that move a portfolio to its target allocation.
 *
 * The function is pure: it receives immutable positions and allocations and returns a description of
 * the trades. It never mutates input, never touches I/O and never places an order.
 *
 * Why it lives outside `Portfolio`: the aggregate can then delegate without the algorithm depending on
 * it, which keeps the calculation testable with plain data and avoids a circular import.
 *
 * The calculation runs in two passes. The first sizes the sales and raises cash; the second fills the
 * purchases in order of largest underweight until that cash is exhausted. A single pass with flooring
 * is not enough: flooring a buy quantity can spend a larger share of its delta than flooring the
 * matching sale raises, which makes the purchases exceed the proceeds.
 */
export function rebalance(
  positions: readonly Position[],
  allocations: readonly Allocation[],
  options: RebalanceOptions = {},
): RebalanceResult {
  assertUniqueSymbols(positions, 'positions')
  assertUniqueSymbols(allocations, 'allocations')

  const minTradeCents = options.minTradeValueCents ?? 0
  if (!Number.isInteger(minTradeCents) || minTradeCents < 0) {
    throw new InvalidAmountError(minTradeCents)
  }

  const allocatedBps = allocations.reduce((total, allocation) => total + allocation.weightBps, 0)
  if (allocatedBps !== TOTAL_WEIGHT_BPS) {
    throw new AllocationSumError(allocatedBps)
  }

  const positionBySymbol = new Map(positions.map((position) => [position.symbol, position]))
  const allocationBySymbol = new Map(
    allocations.map((allocation) => [allocation.symbol, allocation]),
  )

  // Valuing the portfolio is also the first health check: an unpriced holding throws here instead of
  // being counted as zero.
  const totalCents = positions.reduce((total, position) => total + position.marketValue().cents, 0)

  if (totalCents === 0) {
    return {
      totalValue: Money.zero(),
      trades: [],
      residual: Money.zero(),
      status: 'empty',
    }
  }

  const symbols = [
    ...new Set([...positionBySymbol.keys(), ...allocationBySymbol.keys()]),
  ].toSorted()

  const plans = symbols.map((symbol) =>
    buildPlan({
      symbol,
      position: positionBySymbol.get(symbol),
      allocation: allocationBySymbol.get(symbol),
      totalCents,
      minTradeCents,
    }),
  )

  const executed = new Map<string, Trade>()
  let available = Money.zero()

  for (const plan of plans) {
    if (plan.deltaCents >= 0 || !plan.aboveThreshold) {
      continue
    }
    const shares = Math.floor(Math.abs(plan.deltaCents) / plan.price.cents)
    if (shares === 0) {
      continue
    }
    const value = plan.price.times(shares)
    executed.set(plan.symbol, tradeFrom(plan, 'SELL', shares, value))
    available = available.add(value)
  }

  const purchases = plans
    .filter((plan) => plan.deltaCents > 0 && plan.aboveThreshold)
    .toSorted(
      (left, right) =>
        right.deltaCents - left.deltaCents || left.symbol.localeCompare(right.symbol),
    )

  for (const plan of purchases) {
    const desired = Math.floor(plan.deltaCents / plan.price.cents)
    if (desired === 0) {
      continue
    }
    const affordable = Math.floor(available.cents / plan.price.cents)
    const shares = Math.min(desired, affordable)
    if (shares === 0) {
      continue
    }
    const value = plan.price.times(shares)
    executed.set(plan.symbol, tradeFrom(plan, 'BUY', shares, value))
    available = available.subtract(value)
  }

  const trades = plans.map((plan) => executed.get(plan.symbol) ?? holdFrom(plan, holdReason(plan)))

  return {
    totalValue: Money.fromCents(totalCents),
    trades: sortBySize(trades),
    residual: available,
    status: trades.every((trade) => trade.action === 'HOLD') ? 'balanced' : 'actions-required',
  }
}

interface Plan {
  readonly symbol: string
  readonly sharesHeld: number
  readonly price: Money
  readonly currentCents: number
  readonly targetCents: number
  readonly deltaCents: number
  readonly targetWeightBps: number
  readonly currentWeightBps: number
  readonly aboveThreshold: boolean
}

interface BuildPlanInput {
  readonly symbol: string
  readonly position: Position | undefined
  readonly allocation: Allocation | undefined
  readonly totalCents: number
  readonly minTradeCents: number
}

function buildPlan(input: BuildPlanInput): Plan {
  const { symbol, position, allocation, totalCents, minTradeCents } = input

  const price = priceFor(symbol, position, allocation)
  const currentCents = position === undefined ? 0 : position.marketValue().cents
  const targetWeightBps = allocation?.weightBps ?? 0

  // Integer math stays exact while `totalCents × weightBps` fits in a safe integer, which covers
  // portfolios up to roughly nine billion dollars. Documented in docs/domains/portfolio/rebalancing.md.
  const targetCents = Math.floor((totalCents * targetWeightBps) / TOTAL_WEIGHT_BPS)
  const deltaCents = targetCents - currentCents

  return {
    symbol,
    sharesHeld: position?.shares ?? 0,
    price,
    currentCents,
    targetCents,
    deltaCents,
    targetWeightBps,
    currentWeightBps: Math.round((currentCents * TOTAL_WEIGHT_BPS) / totalCents),
    aboveThreshold: Math.abs(deltaCents) >= minTradeCents,
  }
}

function tradeFrom(plan: Plan, action: 'BUY' | 'SELL', shares: number, value: Money): Trade {
  const base = planToBase(plan)
  return { ...base, action, shares, value, reason: 'rebalance' }
}

function holdFrom(plan: Plan, reason: TradeReason): Trade {
  const base = planToBase(plan)
  return { ...base, action: 'HOLD', shares: 0, value: Money.zero(), reason }
}

function planToBase(plan: Plan): Omit<Trade, 'action' | 'shares' | 'value' | 'reason'> {
  return {
    symbol: plan.symbol,
    sharesHeld: plan.sharesHeld,
    pricePerShare: plan.price,
    currentValue: Money.fromCents(plan.currentCents),
    targetValue: Money.fromCents(plan.targetCents),
    delta: Money.fromCents(plan.deltaCents),
    targetWeightBps: plan.targetWeightBps,
    currentWeightBps: plan.currentWeightBps,
  }
}

function holdReason(plan: Plan): TradeReason {
  if (plan.deltaCents === 0) {
    return 'at-target'
  }
  if (!plan.aboveThreshold) {
    return 'below-threshold'
  }
  if (plan.deltaCents > 0) {
    // A purchase with no trade either costs more than its gap or found no cash left.
    const desired = Math.floor(plan.deltaCents / plan.price.cents)
    return desired === 0 ? 'below-one-share' : 'insufficient-proceeds'
  }
  return 'below-one-share'
}

function priceFor(
  symbol: string,
  position: Position | undefined,
  allocation: Allocation | undefined,
): Money {
  // A held symbol is priced by its position; a target that is not held yet is priced by its allocation.
  if (position !== undefined) {
    return position.stock.currentPrice()
  }
  if (allocation !== undefined) {
    return allocation.stock.currentPrice()
  }
  throw new MissingPriceError(symbol)
}

function sortBySize(trades: readonly Trade[]): Trade[] {
  return trades.toSorted((left, right) => {
    const bySize = Math.abs(right.delta.cents) - Math.abs(left.delta.cents)
    return bySize !== 0 ? bySize : left.symbol.localeCompare(right.symbol)
  })
}

function assertUniqueSymbols(
  items: readonly { readonly symbol: string }[],
  collection: 'positions' | 'allocations',
): void {
  const seen = new Set<string>()
  for (const item of items) {
    if (seen.has(item.symbol)) {
      throw new DuplicateSymbolError(item.symbol, collection)
    }
    seen.add(item.symbol)
  }
}
