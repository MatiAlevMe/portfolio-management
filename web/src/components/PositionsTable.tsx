import type { PositionDraft } from '../lib/model'

interface PositionsTableProps {
  readonly positions: readonly PositionDraft[]
  readonly onPriceChange: (symbol: string, price: string) => void
}

/** Holdings and their editable last price. Share counts stay read-only: rebalancing does not change them. */
export function PositionsTable({ positions, onPriceChange }: PositionsTableProps) {
  return (
    <section
      aria-labelledby="positions-heading"
      className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
    >
      <h2
        id="positions-heading"
        className="text-xs font-semibold uppercase tracking-widest text-slate-500"
      >
        Holdings
      </h2>
      <table className="mt-4 w-full text-sm">
        <caption className="sr-only">Current holdings and their last available prices</caption>
        <thead>
          <tr className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-500">
            <th scope="col" className="py-2 text-left font-medium">
              Symbol
            </th>
            <th scope="col" className="py-2 text-right font-medium">
              Shares
            </th>
            <th scope="col" className="py-2 pl-4 text-right font-medium">
              Price
            </th>
          </tr>
        </thead>
        <tbody>
          {positions.map((position) => (
            <tr key={position.symbol} className="border-b border-slate-100 last:border-0">
              <th scope="row" className="py-3 text-left font-mono font-semibold text-slate-900">
                {position.symbol}
              </th>
              <td className="py-3 text-right font-mono tabular-nums text-slate-600">
                {position.shares}
              </td>
              <td className="py-3 pl-4 text-right">
                <label className="sr-only" htmlFor={`price-${position.symbol}`}>
                  Price for {position.symbol}
                </label>
                <div className="relative inline-flex items-center">
                  <span aria-hidden="true" className="absolute left-2 text-slate-400">
                    $
                  </span>
                  <input
                    id={`price-${position.symbol}`}
                    name={`price-${position.symbol}`}
                    inputMode="decimal"
                    autoComplete="off"
                    value={position.price}
                    onChange={(event) => onPriceChange(position.symbol, event.target.value)}
                    className="w-28 rounded-md border border-slate-500 py-1 pl-5 pr-2 text-right font-mono tabular-nums focus:border-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-600"
                  />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-3 text-xs text-slate-500">
        The last available quote for each held stock. Nothing is fetched.
      </p>
    </section>
  )
}
