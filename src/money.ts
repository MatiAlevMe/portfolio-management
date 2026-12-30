import { InvalidAmountError } from './errors.js'

/**
 * Money as an immutable integer number of cents of a single currency.
 *
 * Why integer cents: adding dollars as floating point accumulates error, and a rebalancing delta that
 * is off by a cent is a bug. Cents keep every operation exact. See ADR-0001.
 */
export type Currency = 'USD'

const DOLLAR_PATTERN = /^(-)?(\d+)(?:\.(\d{1,2}))?$/

export class Money {
  readonly cents: number
  readonly currency: Currency

  private constructor(cents: number, currency: Currency) {
    this.cents = cents
    this.currency = currency
  }

  static fromCents(cents: number, currency: Currency = 'USD'): Money {
    if (!Number.isInteger(cents)) {
      throw new InvalidAmountError(cents)
    }
    return new Money(cents, currency)
  }

  /**
   * Parses a decimal string such as "500", "500.5" or "500.50".
   *
   * Strings are accepted on purpose: `500.10` as a JavaScript number is already an approximation
   * before the constructor sees it.
   */
  static fromDollars(amount: string, currency: Currency = 'USD'): Money {
    const match = DOLLAR_PATTERN.exec(amount.trim())
    if (match === null) {
      throw new InvalidAmountError(Number.NaN)
    }
    const [, sign, whole, fraction] = match
    const cents = Number(whole) * 100 + Number((fraction ?? '').padEnd(2, '0'))
    return Money.fromCents(sign === '-' ? -cents : cents, currency)
  }

  static zero(currency: Currency = 'USD'): Money {
    return new Money(0, currency)
  }

  add(other: Money): Money {
    this.assertSameCurrency(other)
    return new Money(this.cents + other.cents, this.currency)
  }

  subtract(other: Money): Money {
    this.assertSameCurrency(other)
    return new Money(this.cents - other.cents, this.currency)
  }

  /** Multiplies by an integer factor, which is the only meaningful case for shares. */
  times(factor: number): Money {
    if (!Number.isInteger(factor)) {
      throw new InvalidAmountError(factor)
    }
    return new Money(this.cents * factor, this.currency)
  }

  equals(other: Money): boolean {
    return this.currency === other.currency && this.cents === other.cents
  }

  isZero(): boolean {
    return this.cents === 0
  }

  isNegative(): boolean {
    return this.cents < 0
  }

  /** Absolute value, used to size a trade without losing its sign in the result. */
  absolute(): Money {
    return new Money(Math.abs(this.cents), this.currency)
  }

  /**
   * Formats the amount by hand instead of using `Intl`: the output must be identical on every machine
   * and every CI runner, and thousands separators are part of the demo output contract.
   */
  format(): string {
    const sign = this.cents < 0 ? '-' : ''
    const absolute = Math.abs(this.cents)
    const whole = Math.trunc(absolute / 100)
    const fraction = String(absolute % 100).padStart(2, '0')
    const grouped = whole.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',')
    const symbol = this.currency === 'USD' ? '$' : ''
    return `${sign}${symbol}${grouped}.${fraction}`
  }

  toString(): string {
    return this.format()
  }

  private assertSameCurrency(other: Money): void {
    if (this.currency !== other.currency) {
      throw new DomainCurrencyError(this.currency, other.currency)
    }
  }
}

/** Kept private to the module: mixing currencies is a programming error, not a user mistake. */
class DomainCurrencyError extends Error {
  constructor(left: Currency, right: Currency) {
    super(`Cannot combine ${left} and ${right}: the module works with a single currency.`)
    this.name = 'DomainCurrencyError'
  }
}
