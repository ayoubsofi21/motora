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

