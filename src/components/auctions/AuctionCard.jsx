import { Link } from 'react-router-dom'
import { Bookmark } from 'lucide-react'
import { CountdownText } from './Countdown'
import { Badge, LiveDot, Skeleton } from '../ui/Feedback'
import { useNow } from '../../hooks/useNow'
import { auctionStatus, currentBid, reserveMet } from '../../services/auctionStore'
import { useStore } from '../../context/StoreContext'
import { useToast } from '../../context/ToastContext'
import { formatMileage, formatPrice } from '../../lib/format'
import { cn } from '../../lib/cn'

export function StatusBadge({ auction, now }) {
  const status = auctionStatus(auction, now)
  if (status === 'live') {
    const soon = auction.endsAt - now < 3_600_000
    return <Badge tone={soon ? 'live' : 'paper'}><LiveDot className={soon ? '' : 'text-live'} /> {soon ? 'Closing soon' : 'Live'}</Badge>
  }
  if (status === 'upcoming') return <Badge tone="dark">Preview</Badge>
  return <Badge tone="neutral">{reserveMet(auction) ? 'Sold' : 'Closed'}</Badge>
}

export function WatchButton({ id, className, label }) {
  const { isWatching, toggleWatch } = useStore()
  const toast = useToast()
  const on = isWatching(id)
  return (
    <button
      onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleWatch(id); toast(on ? 'Removed from your watchlist' : 'Added to your watchlist', on ? 'info' : 'success') }}
      aria-pressed={on} aria-label={on ? 'Stop watching' : 'Watch auction'}
      className={cn(label ? 'inline-flex items-center gap-2 text-[11.5px] font-semibold uppercase tracking-[0.14em] hover:opacity-70' : 'grid size-10 place-items-center rounded-full bg-paper/90 text-ink backdrop-blur hover:bg-paper', on && !label && 'text-accent', className)}
    >
      <Bookmark className={cn('size-[17px]', on && 'fill-current')} strokeWidth={1.5} />
      {label && (on ? 'Watching' : 'Watch')}
    </button>
  )
}

// Auction lot: photo on its tone, then a three-column hairline data row.
export default function AuctionCard({ auction: a, className }) {
  const now = useNow()
  const status = auctionStatus(a, now)
  return (
    <Link to={`/auctions/${a.id}`} className={cn('group block', className)}>
      <div className="relative aspect-[4/3] overflow-hidden" style={{ backgroundColor: a.tone.bg }}>
        <img src={a.image} alt={a.title} loading="lazy" className={cn('size-full object-cover transition duration-[900ms] group-hover:scale-[1.035]', status === 'ended' && 'grayscale-[70%]')} />
        <div className="absolute top-3 left-3"><StatusBadge auction={a} now={now} /></div>
        <WatchButton id={a.id} className="absolute top-3 right-3" />
      </div>
      <p className="label mt-4">Lot {a.lot} · {formatMileage(a.mileage)}</p>
      <h3 className="mt-1.5 line-clamp-1 text-[27px] leading-none">{a.year} {a.make} {a.model}</h3>
      <dl className="mt-4 grid grid-cols-3 border-t border-line pt-3 text-[13px]">
        <div>
          <dt className="text-[10.5px] uppercase tracking-[0.14em] text-muted">{status === 'upcoming' ? 'Opens at' : status === 'ended' ? 'Final' : 'Bid'}</dt>
          <dd className="mt-0.5 font-medium tabular">{formatPrice(currentBid(a))}</dd>
        </div>
        <div className="border-l border-line pl-3">
          <dt className="text-[10.5px] uppercase tracking-[0.14em] text-muted">{status === 'upcoming' ? 'Opens in' : 'Ends'}</dt>
          <dd className={cn('mt-0.5 font-medium', status === 'live' && a.endsAt - now < 3_600_000 && 'text-live')}>
            {status === 'ended' ? new Date(a.endsAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : <CountdownText target={status === 'upcoming' ? a.startsAt : a.endsAt} />}
          </dd>
        </div>
        <div className="border-l border-line pl-3">
          <dt className="text-[10.5px] uppercase tracking-[0.14em] text-muted">Bids</dt>
          <dd className="mt-0.5 font-medium tabular">{a.bids.length}</dd>
        </div>
      </dl>
    </Link>
  )
}

export function AuctionCardSkeleton() {
  return (
    <div>
      <Skeleton className="aspect-[4/3]" />
      <Skeleton className="mt-4 h-3 w-1/3" /><Skeleton className="mt-2 h-7 w-3/4" /><Skeleton className="mt-4 h-9 w-full" />
    </div>
  )
}
