import { useMemo, useState } from 'react'
import { AllocationEditor } from './components/AllocationEditor'
import { PositionsTable } from './components/PositionsTable'
import { RebalancePanel } from './components/RebalancePanel'
import { evaluate, type AllocationDraft, type PositionDraft } from './lib/model'

/**
 * Synthetic seed: the same 40/60 scenario as `npm run demo`, so the page shows the CLI numbers
 * before anyone touches a field.
 */
const initialPositions: readonly PositionDraft[] = [
  { symbol: 'AAPL', shares: '20', price: '250.00' },
  { symbol: 'META', shares: '10', price: '500.00' },
]

const initialAllocations: readonly AllocationDraft[] = [
  { symbol: 'AAPL', weight: '60' },
  { symbol: 'META', weight: '40' },
]

export function App() {
  const [positions, setPositions] = useState(initialPositions)
  const [allocations, setAllocations] = useState(initialAllocations)

  // Everything is derived: no result is stored, so the recommendation can never disagree with the
  // fields on screen.
  const evaluation = useMemo(() => evaluate(positions, allocations), [positions, allocations])

  const updatePrice = (symbol: string, price: string): void => {
    setPositions((current) =>
      current.map((position) => (position.symbol === symbol ? { ...position, price } : position)),
    )
  }

  const updateWeight = (symbol: string, weight: string): void => {
    setAllocations((current) =>
      current.map((allocation) =>
        allocation.symbol === symbol ? { ...allocation, weight } : allocation,
      ),
    )
  }

  return (
    <main className="mx-auto max-w-6xl px-6 py-10">
      <header className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">
          Portfolio management
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">
          Portfolio rebalance
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-slate-600">
          Edit the last available prices and the target allocation. The recommendation comes from
          the same pure function as the CLI and the tests: nothing is fetched, nothing is executed.
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-2">
        <PositionsTable positions={positions} onPriceChange={updatePrice} />
        <AllocationEditor allocations={allocations} onWeightChange={updateWeight} />
      </div>

      <RebalancePanel evaluation={evaluation} />
    </main>
  )
}
