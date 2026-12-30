import { Allocation, TOTAL_WEIGHT_BPS } from './allocation.js'
import { AllocationSumError, DuplicateSymbolError, EmptyPortfolioError } from './errors.js'
import { Money } from './money.js'
import { Position } from './position.js'
import { rebalance, type RebalanceOptions, type RebalanceResult } from './rebalance.js'
import type { Stock } from './stock.js'

/**
 * The portfolio aggregate: what is held and what the investor wants to hold.
 *
 * It stores positions and allocations in insertion order, which keeps the demo output readable and
 * the trade ordering reproducible before the algorithm sorts by size.
 */
export class Portfolio {
  private readonly positions = new Map<string, Position>()
  private readonly allocations = new Map<string, Allocation>()

  /** Registers a holding. The public signature mirrors the assignment's "collection of Stocks". */
  addStock(stock: Stock, shares: number): this {
    if (this.positions.has(stock.symbol)) {
      throw new DuplicateSymbolError(stock.symbol, 'positions')
    }
    this.positions.set(stock.symbol, new Position(stock, shares))
    return this
  }

  /** Registers a target weight. The stock supplies the reference price when nothing is held. */
  allocate(stock: Stock, weightBps: number): this {
    if (this.allocations.has(stock.symbol)) {
      throw new DuplicateSymbolError(stock.symbol, 'allocations')
    }
    this.allocations.set(stock.symbol, new Allocation(stock, weightBps))
    return this
  }

  get positionList(): readonly Position[] {
    return [...this.positions.values()]
  }

  get allocationList(): readonly Allocation[] {
    return [...this.allocations.values()]
  }

  get isEmpty(): boolean {
    return this.positions.size === 0
  }

  /** Sum of every position's market value. Missing prices surface as `MissingPriceError`. */
  totalValue(): Money {
    return this.positionList.reduce(
      (total, position) => total.add(position.marketValue()),
      Money.zero(),
    )
  }

  /**
   * Current weights in basis points, rounded to the nearest basis point.
   *
   * Rounding is acceptable here because the value is informational: the rebalancing arithmetic uses
   * exact cents, never these weights.
   */
  currentWeightsBps(): Map<string, number> {
    const total = this.totalValue().cents
    const weights = new Map<string, number>()
    if (total === 0) {
      for (const position of this.positionList) {
        weights.set(position.symbol, 0)
      }
      return weights
    }
    for (const position of this.positionList) {
      weights.set(
        position.symbol,
        Math.round((position.marketValue().cents * TOTAL_WEIGHT_BPS) / total),
      )
    }
    return weights
  }

  /** Fails when the target is incomplete or over-allocated. */
  validateAllocations(): void {
    const sum = this.allocationList.reduce((total, allocation) => total + allocation.weightBps, 0)
    if (sum !== TOTAL_WEIGHT_BPS) {
      throw new AllocationSumError(sum)
    }
  }

  /**
   * The assignment's rebalancing method. Delegates to a pure function so the algorithm can be tested
   * and reused without constructing the aggregate.
   */
  rebalance(options: RebalanceOptions = {}): RebalanceResult {
    if (this.isEmpty) {
      throw new EmptyPortfolioError()
    }
    return rebalance(this.positionList, this.allocationList, options)
  }
}
