/**
 * Typed domain errors.
 *
 * The module never throws a bare `Error` for a business rule: callers need to tell "the portfolio is
 * invalid" apart from "the program is broken". Each class here maps to one rule in
 * `docs/domains/portfolio/structure.md`.
 */

export class DomainError extends Error {
  constructor(message: string) {
    super(message)
    this.name = new.target.name
  }
}

/** A symbol is empty or contains characters that are not part of a ticker. */
export class InvalidSymbolError extends DomainError {
  constructor(symbol: string) {
    super(`Invalid stock symbol: "${symbol}". Expected 1-10 characters: A-Z, digits or dots.`)
  }
}

/** A price is not a positive whole number of cents. */
export class InvalidPriceError extends DomainError {
  constructor(symbol: string, cents: number) {
    super(`Invalid price for ${symbol}: ${cents} cents. Prices must be positive integers.`)
  }
}

/** A valuation needs a price that was never provided. */
export class MissingPriceError extends DomainError {
  constructor(symbol: string) {
    super(
      `No price available for ${symbol}. Call currentPrice(price) before valuing the portfolio.`,
    )
  }
}

/** A share count is negative or fractional. */
export class InvalidSharesError extends DomainError {
  constructor(shares: number) {
    super(`Invalid share count: ${shares}. Shares must be a non-negative integer.`)
  }
}

/** The same symbol was registered twice. */
export class DuplicateSymbolError extends DomainError {
  constructor(symbol: string, collection: 'positions' | 'allocations') {
    super(`${symbol} is already present in the portfolio ${collection}.`)
  }
}

/** A target weight is negative, fractional or above 100%. */
export class InvalidAllocationError extends DomainError {
  constructor(symbol: string, weightBps: number) {
    super(
      `Invalid allocation for ${symbol}: ${weightBps} basis points. Expected an integer in [0, 10000].`,
    )
  }
}

/** Target weights do not add up to 100%. */
export class AllocationSumError extends DomainError {
  constructor(actualBps: number) {
    super(
      `Target allocations add up to ${actualBps} basis points instead of 10000 (100%). ` +
        'Adjust the weights so the portfolio has a complete target.',
    )
  }
}

/** A calculation that needs portfolio value was asked to run on a portfolio worth nothing. */
export class EmptyPortfolioError extends DomainError {
  constructor() {
    super('The portfolio has no value: every position is empty or unpriced.')
  }
}

/** An amount is not an integer number of cents. */
export class InvalidAmountError extends DomainError {
  constructor(cents: number) {
    super(`Invalid amount: ${cents}. Money is stored as an integer number of cents.`)
  }
}
