/**
 * Public entry point.
 *
 * Everything a consumer needs is exported here; internal helpers stay internal. Adding an export is a
 * contract change, so it is documented in the README and, when it affects behaviour, in an ADR.
 */
export { Allocation, TOTAL_WEIGHT_BPS } from './allocation.js'
export {
  AllocationSumError,
  DomainError,
  DuplicateSymbolError,
  EmptyPortfolioError,
  InvalidAllocationError,
  InvalidAmountError,
  InvalidPriceError,
  InvalidSharesError,
  InvalidSymbolError,
  MissingPriceError,
} from './errors.js'
export { Money, type Currency } from './money.js'
export { Portfolio } from './portfolio.js'
export { Position } from './position.js'
export {
  rebalance,
  type RebalanceOptions,
  type RebalanceResult,
  type RebalanceStatus,
  type Trade,
  type TradeAction,
  type TradeReason,
} from './rebalance.js'
export { normalizeSymbol, Stock } from './stock.js'
