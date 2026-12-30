import { DomainError, Money } from '@portfolio/domain'

/**
 * Text-to-domain adapter.
 *
 * The domain already validates prices, shares and weights, and its error messages are the contract.
 * This module exists for the two things the domain cannot do: read what a person typed into an input
 * (commas as thousands separators, a trailing dot) and return a message instead of throwing, so the
 * page can keep rendering while the field is temporarily wrong.
 *
 * Every function is pure and total: it returns a result, never throws.
 */
export type ParseResult<T> =
  { readonly ok: true; readonly value: T } | { readonly ok: false; readonly message: string }

const PLAIN_DOLLARS = /^\d+(?:\.\d{1,2})?$/
const GROUPED_DOLLARS = /^\d{1,3}(?:,\d{3})+(?:\.\d{1,2})?$/

export function parsePrice(raw: string): ParseResult<Money> {
  const trimmed = raw.trim()
  const normalized = GROUPED_DOLLARS.test(trimmed) ? trimmed.replaceAll(',', '') : trimmed
  if (!PLAIN_DOLLARS.test(normalized)) {
    return { ok: false, message: 'Enter a price with up to two decimals, like 250.00.' }
  }
  try {
    const price = Money.fromDollars(normalized)
    if (price.cents <= 0) {
      return { ok: false, message: 'The price must be greater than zero.' }
    }
    if (!Number.isSafeInteger(price.cents)) {
      return { ok: false, message: 'That price is too large for the calculator.' }
    }
    return { ok: true, value: price }
  } catch (error) {
    return {
      ok: false,
      message: error instanceof DomainError ? error.message : 'The price is not valid.',
    }
  }
}

export function parseShares(raw: string): ParseResult<number> {
  const trimmed = raw.trim()
  if (!/^\d+$/.test(trimmed)) {
    return { ok: false, message: 'Shares must be a whole number.' }
  }
  const shares = Number(trimmed)
  if (!Number.isSafeInteger(shares)) {
    return { ok: false, message: 'That share count is too large.' }
  }
  return { ok: true, value: shares }
}

/**
 * Percent to integer basis points without floating point.
 *
 * `40.5` is split into digits and recomposed as `40 × 100 + 50`, so the value that reaches the domain
 * is exactly 4050. Parsing with `Number` and multiplying by 100 would reintroduce the rounding the
 * domain avoids.
 */
export function parsePercent(raw: string): ParseResult<number> {
  const match = /^(\d{1,3})(?:\.(\d{1,2}))?$/.exec(raw.trim())
  if (match === null) {
    return { ok: false, message: 'Enter a percentage with up to two decimals, like 40.50.' }
  }
  const whole = match[1] ?? '0'
  const fraction = match[2] ?? ''
  const bps = Number(whole) * 100 + Number(fraction.padEnd(2, '0'))
  if (bps > 10_000) {
    return { ok: false, message: 'A weight cannot exceed 100%.' }
  }
  return { ok: true, value: bps }
}
