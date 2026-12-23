import { useEffect, useRef } from 'react'
import { useParams } from 'react-router-dom'
import { Check, Gavel } from 'lucide-react'
import Button from '../components/ui/Button'
import { EmptyState } from '../components/ui/Feedback'
import { Breadcrumbs, SectionHeader } from '../components/ui/Misc'
import Gallery from '../components/cars/Gallery'
import BidPanel from '../components/auctions/BidPanel'
import BidHistory from '../components/auctions/BidHistory'
import AuctionCard, { StatusBadge } from '../components/auctions/AuctionCard'
import { CountdownBlocks } from '../components/auctions/Countdown'
import { useHeroTone } from '../components/layout/HeroTone'
import { useAuction, useAuctions } from '../hooks/useAuctions'
import { useNow } from '../hooks/useNow'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { auctionStatus, currentBid, simulateRivalBid } from '../services/auctionStore'
import { formatMileage, formatPrice } from '../lib/format'

// Other participants bid at random intervals so the room feels alive.
function useRivalBidding(auction, user, toast) {
  const ref = useRef(auction)
  ref.current = auction
  useEffect(() => {
    if (!auction) return
    let timer
    const schedule = () => {
      const userTop = user && ref.current.bids[0]?.userId === user.id
      timer = setTimeout(() => {
        const cur = ref.current
        if (auctionStatus(cur) === 'live' && Math.random() < (userTop ? 0.65 : 0.4)) {
          const wasTop = user && cur.bids[0]?.userId === user.id
          const bid = simulateRivalBid(cur.id)
          if (bid && wasTop) toast(`You've been outbid — ${bid.bidder} bid ${formatPrice(bid.amount)}`, 'error')
        }
        schedule()
      }, (userTop ? 9000 : 16000) + Math.random() * 12000)
    }
    schedule()
    return () => clearTimeout(timer)
  }, [auction?.id, user, toast]) // eslint-disable-line react-hooks/exhaustive-deps
}

function Section({ title, children, aside }) {
  return (
    <section className="grid gap-6 border-t border-ink/80 pt-6 pb-16 md:grid-cols-4">
      <div><h2 className="label pt-1 text-ink-2">{title}</h2>{aside}</div>
      <div className="md:col-span-3">{children}</div>
    </section>
  )
}

