import { formatBps } from '../lib/format'
import { totalWeightBps, type AllocationDraft } from '../lib/model'

interface AllocationEditorProps {
  readonly allocations: readonly AllocationDraft[]
  readonly onWeightChange: (symbol: string, weight: string) => void
}

const TOTAL_BPS = 10_000

/** Target weights, edited as percentages and validated as integer basis points. */
export function AllocationEditor({ allocations, onWeightChange }: AllocationEditorProps) {
  const total = totalWeightBps(allocations)
  const complete = total === TOTAL_BPS

  return (
    <section
      aria-labelledby="allocation-heading"
      className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
    >
      <h2
        id="allocation-heading"
        className="text-xs font-semibold uppercase tracking-widest text-slate-500"
      >
        Target allocation
      </h2>
      <table className="mt-4 w-full text-sm">
        <caption className="sr-only">Target weights for the same symbols</caption>
        <thead>
          <tr className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-500">
            <th scope="col" className="py-2 text-left font-medium">
              Symbol
            </th>
            <th scope="col" className="py-2 text-right font-medium">
              Weight
            </th>
          </tr>
        </thead>
        <tbody>
          {allocations.map((allocation) => (
            <tr key={allocation.symbol} className="border-b border-slate-100 last:border-0">
              <th scope="row" className="py-3 text-left font-mono font-semibold text-slate-900">
                {allocation.symbol}
              </th>
              <td className="py-3 text-right">
                <label className="sr-only" htmlFor={`weight-${allocation.symbol}`}>
                  Target weight for {allocation.symbol}
                </label>
                <div className="relative inline-flex items-center">
                  <input
                    id={`weight-${allocation.symbol}`}
                    name={`weight-${allocation.symbol}`}
                    inputMode="decimal"
                    autoComplete="off"
                    value={allocation.weight}
                    onChange={(event) => onWeightChange(allocation.symbol, event.target.value)}
                    className="w-24 rounded-md border border-slate-500 py-1 pl-2 pr-6 text-right font-mono tabular-nums focus:border-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-600"
                  />
                  <span aria-hidden="true" className="absolute right-2 text-slate-400">
                    %
                  </span>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p
        className={`mt-3 text-xs ${complete ? 'text-slate-500' : 'text-amber-800'}`}
        data-testid="weight-total"
      >
        {complete ? '' : 'Incomplete · '}Total{' '}
        {total === undefined ? 'unavailable' : formatBps(total)} · must be exactly 100.00%
      </p>
    </section>
  )
}
