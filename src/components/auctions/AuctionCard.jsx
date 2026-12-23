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

