import type { Money, Trade } from '@portfolio/domain'

/** Display helpers. They format; they never compute portfolio values. */

/** Basis points as a percentage with two decimals, using integer arithmetic only. */
export function formatBps(bps: number): string {
  const sign = bps < 0 ? '-' : ''
  const absolute = Math.abs(bps)
  return `${sign}${Math.trunc(absolute / 100)}.${String(absolute % 100).padStart(2, '0')}%`
}

export function signedMoney(money: Money): string {
  return money.isNegative() ? money.format() : `+${money.format()}`
}

export function describeTrade(trade: Trade): string {
  if (trade.action === 'HOLD') {
    return `HOLD (${trade.reason.replaceAll('-', ' ')})`
  }
  return `${trade.action} ${trade.shares} ${trade.shares === 1 ? 'share' : 'shares'}`
}
