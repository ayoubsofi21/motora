import { useState } from 'react'
import { useNow } from '../../hooks/useNow'
import { formatPrice, timeAgo } from '../../lib/format'
import { cn } from '../../lib/cn'

export default function BidHistory({ bids, userId }) {
  useNow() // keep relative times fresh
  const [all, setAll] = useState(false)
  if (!bids.length) return <p className="border-y border-line py-8 text-center text-sm text-muted">No bids yet — be the first when bidding opens.</p>
  const shown = all ? bids : bids.slice(0, 6)
  return (
    <div>
      <ul className="divide-y divide-line">
        {shown.map((b, i) => {
          const mine = userId && b.userId === userId
          return (
            <li key={b.id} className={cn('flex items-center gap-3 py-3', i === 0 && 'animate-fade-up')}>
              <span className={cn('grid size-9 shrink-0 place-items-center rounded-full font-display text-[15px] capitalize', mine ? 'bg-accent text-paper' : 'bg-sunken text-ink-2')}>{b.bidder.replace(/[^a-z0-9]/gi, '').slice(0, 2)}</span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{mine ? 'You' : b.bidder} {i === 0 && <span className="ml-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-accent">Leading</span>}</p>
                <p className="text-[12px] text-muted">{timeAgo(b.at)}</p>
              </div>
              <span className={cn('tabular', i === 0 ? 'font-display text-2xl text-ink' : 'text-muted')}>{formatPrice(b.amount)}</span>
            </li>
          )
        })}
      </ul>
      {bids.length > 6 && (
        <button onClick={() => setAll((x) => !x)} className="mt-4 text-[11.5px] font-semibold uppercase tracking-[0.14em] text-ink link-u">
          {all ? 'Show less' : `Show all ${bids.length} bids`}
        </button>
      )}
    </div>
  )
}
