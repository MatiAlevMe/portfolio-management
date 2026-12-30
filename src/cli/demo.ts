import { Money, Portfolio, Stock, type Trade } from '../index.js'

/**
 * Executable demonstration of the module.
 *
 * The scenario is the one in the assignment: a portfolio that holds META and AAPL, and a target of
 * 40% / 60%. The numbers are synthetic and deliberately round, so the output can be checked by hand.
 */
function main(): void {
  const meta = new Stock('META', Money.fromDollars('500.00'))
  const aapl = new Stock('AAPL', Money.fromDollars('250.00'))

  const portfolio = new Portfolio()
    .addStock(meta, 10)
    .addStock(aapl, 20)
    .allocate(meta, 4_000)
    .allocate(aapl, 6_000)

  const result = portfolio.rebalance()

  const rows = result.trades.map((trade) => [
    trade.symbol,
    String(trade.sharesHeld),
    trade.pricePerShare.format(),
    trade.currentValue.format(),
    percent(trade.currentWeightBps),
    percent(trade.targetWeightBps),
    signed(trade.delta.format()),
    describeAction(trade),
  ])

  const headers = ['Symbol', 'Held', 'Price', 'Value', 'Current', 'Target', 'Delta', 'Action']
  const table = [headers, ...rows]
  const widths = headers.map((_, column) =>
    Math.max(...table.map((row) => (row[column] ?? '').length)),
  )

  const line = (row: readonly string[]): string =>
    row
      .map((cell, column) => cell.padEnd(widths[column] ?? 0))
      .join('  ')
      .trimEnd()

  const sales = sumByAction(result.trades, 'SELL')
  const purchases = sumByAction(result.trades, 'BUY')

  console.log('Portfolio rebalance\n')
  console.log(`Total value: ${result.totalValue.format()}\n`)
  console.log(line(headers))
  for (const row of rows) {
    console.log(line(row))
  }
  console.log('')
  console.log(
    `Sales: ${sales.format()} | Purchases: ${purchases.format()} | Residual: ${result.residual.format()}`,
  )
  console.log(`Status: ${result.status}`)
}

function percent(bps: number): string {
  return `${(bps / 100).toFixed(2)}%`
}

function signed(amount: string): string {
  return amount.startsWith('-') ? amount : `+${amount}`
}

function describeAction(trade: Trade): string {
  if (trade.action === 'HOLD') {
    const reason = trade.reason === 'at-target' ? 'at target' : trade.reason.replace(/-/g, ' ')
    return `HOLD (${reason})`
  }
  const noun = trade.shares === 1 ? 'share' : 'shares'
  return `${trade.action} ${trade.shares} ${noun}`
}

function sumByAction(trades: readonly Trade[], action: Trade['action']): Money {
  return trades
    .filter((trade) => trade.action === action)
    .reduce((total, trade) => total.add(trade.value), Money.zero())
}

main()
