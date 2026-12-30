import { Money, type Trade } from '@portfolio/domain'
import { describeTrade, formatBps, signedMoney } from '../lib/format'
import type { Evaluation } from '../lib/model'

interface RebalancePanelProps {
  readonly evaluation: Evaluation
}

/** Summary, residual and the trade table: the same fields the CLI prints. */
export function RebalancePanel({ evaluation }: RebalancePanelProps) {
  if (!evaluation.ok) {
    return (
      <section
        role="alert"
        aria-labelledby="rebalance-heading"
        className="mt-6 rounded-xl border border-amber-300 bg-amber-50 p-5 text-sm text-amber-900"
      >
        <h2 id="rebalance-heading" className="text-xs font-semibold uppercase tracking-widest">
          Rebalance unavailable
        </h2>
        <p className="mt-2" data-testid="rebalance-error">
          {evaluation.message}
        </p>
      </section>
    )
  }

  const { result } = evaluation
  const sales = sumByAction(result.trades, 'SELL')
  const purchases = sumByAction(result.trades, 'BUY')

  return (
    <section
      aria-labelledby="rebalance-heading"
      className="mt-6 rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2
          id="rebalance-heading"
          className="text-xs font-semibold uppercase tracking-widest text-slate-500"
        >
          Rebalance
        </h2>
        <span
          className="rounded-full bg-slate-100 px-3 py-1 font-mono text-xs text-slate-700"
          data-testid="status"
        >
          {result.status}
        </span>
      </div>

      <dl className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
        <SummaryItem label="Total value" testId="total-value" value={result.totalValue.format()} />
        <SummaryItem label="Sales" testId="sales" value={sales.format()} />
        <SummaryItem label="Purchases" testId="purchases" value={purchases.format()} />
        <SummaryItem label="Residual" testId="residual" value={result.residual.format()} />
      </dl>

      <div className="mt-6 overflow-x-auto">
        <table className="w-full min-w-[46rem] text-sm">
          <caption className="sr-only">Recommended trades</caption>
          <thead>
            <tr className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-500">
              <th scope="col" className="py-2 text-left font-medium">
                Symbol
              </th>
              <th scope="col" className="py-2 text-right font-medium">
                Held
              </th>
              <th scope="col" className="py-2 text-right font-medium">
                Price
              </th>
              <th scope="col" className="py-2 text-right font-medium">
                Value
              </th>
              <th scope="col" className="py-2 text-right font-medium">
                Current
              </th>
              <th scope="col" className="py-2 text-right font-medium">
                Target
              </th>
              <th scope="col" className="py-2 text-right font-medium">
                Delta
              </th>
              <th scope="col" className="py-2 pl-4 text-left font-medium">
                Action
              </th>
            </tr>
          </thead>
          <tbody>
            {result.trades.map((trade) => (
              <TradeRow key={trade.symbol} trade={trade} />
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-xs text-slate-500">
        Purchases are funded by sales; the residual is cash the whole-share constraint leaves
        uninvested.
      </p>
    </section>
  )
}

interface SummaryItemProps {
  readonly label: string
  readonly testId: string
  readonly value: string
}

function SummaryItem({ label, testId, value }: SummaryItemProps) {
  return (
    <div>
      <dt className="text-xs uppercase tracking-wide text-slate-500">{label}</dt>
      <dd className="mt-1 font-mono text-lg tabular-nums text-slate-900" data-testid={testId}>
        {value}
      </dd>
    </div>
  )
}

function TradeRow({ trade }: { readonly trade: Trade }) {
  return (
    <tr className="border-b border-slate-100 last:border-0">
      <th scope="row" className="py-3 text-left font-mono font-semibold text-slate-900">
        {trade.symbol}
      </th>
      <td className="py-3 text-right font-mono tabular-nums text-slate-600">{trade.sharesHeld}</td>
      <td className="py-3 text-right font-mono tabular-nums text-slate-600">
        {trade.pricePerShare.format()}
      </td>
      <td className="py-3 text-right font-mono tabular-nums text-slate-600">
        {trade.currentValue.format()}
      </td>
      <td className="py-3 text-right font-mono tabular-nums text-slate-600">
        {formatBps(trade.currentWeightBps)}
      </td>
      <td className="py-3 text-right font-mono tabular-nums text-slate-600">
        {formatBps(trade.targetWeightBps)}
      </td>
      <td className="py-3 text-right font-mono tabular-nums text-slate-600">
        {signedMoney(trade.delta)}
      </td>
      <td className="py-3 pl-4">
        <span className={`font-medium ${actionTone(trade.action)}`}>{describeTrade(trade)}</span>
      </td>
    </tr>
  )
}

function actionTone(action: Trade['action']): string {
  if (action === 'BUY') {
    return 'text-emerald-700'
  }
  if (action === 'SELL') {
    return 'text-rose-700'
  }
  return 'text-slate-500'
}

function sumByAction(trades: readonly Trade[], action: Trade['action']): Money {
  return trades
    .filter((trade) => trade.action === action)
    .reduce((total, trade) => total.add(trade.value), Money.zero())
}
