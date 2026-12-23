import { Link } from 'react-router-dom'
import { Gavel, History, Trophy } from 'lucide-react'
import Button from '../../components/ui/Button'
import { Badge, EmptyState } from '../../components/ui/Feedback'
import { DashHeader } from '../../components/dashboard/DashboardLayout'
import { CountdownText } from '../../components/auctions/Countdown'
import { useMyBids } from '../../hooks/useMyBids'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import { formatDate, formatPrice } from '../../lib/format'

function Row({ b, ended }) {
  const a = b.auction
  return (
    <div className="flex flex-col gap-5 border-t border-line py-5 sm:flex-row sm:items-center">
      <Link to={`/auctions/${a.id}`} className="shrink-0"><img src={a.thumbs[0]} alt="" className="h-28 w-full object-cover sm:h-20 sm:w-28" /></Link>
      <div className="min-w-0 flex-1">
        <Link to={`/auctions/${a.id}`} className="font-display text-[24px] leading-none hover:italic">{a.title}</Link>
        <p className="mt-1 text-[13px] text-muted">Lot #{a.lot} · {b.myBids} {b.myBids === 1 ? 'bid' : 'bids'} placed · {ended ? `ended ${formatDate(a.endsAt)}` : <>ends in <CountdownText target={a.endsAt} className="font-semibold text-ink" /></>}</p>
      </div>
      <div className="grid grid-cols-2 gap-6 text-sm sm:text-right">
        <div><p className="text-[12px] text-muted">Your max</p><p className="tabular">{formatPrice(b.myBid)}</p></div>
        <div><p className="text-[12px] text-muted">{ended ? 'Final' : 'Current'}</p><p className="tabular">{formatPrice(b.current)}</p></div>
      </div>
      <div className="flex items-center gap-3 sm:w-40 sm:flex-col sm:items-end">
        {ended ? (
          <Badge tone={b.won ? 'accent' : b.top ? 'warn' : 'neutral'}>{b.won ? <><Trophy className="size-3" /> Won</> : b.top ? 'Reserve not met' : 'Outbid'}</Badge>
        ) : (
          <>
            <Badge tone={b.top ? 'success' : 'danger'}>{b.top ? 'Winning' : 'Outbid'}</Badge>
            {!b.top && <Button to={`/auctions/${a.id}`} size="sm" variant="accent">Raise bid</Button>}
          </>
        )}
      </div>
    </div>
  )
}

export default function Bids() {
  useDocumentTitle('Active bids')
  const bids = useMyBids().filter((b) => b.status === 'live')
  return (
    <div>
      <DashHeader title="Active bids" description="Live auctions you're participating in. Updates in real time." action={<Button to="/auctions" variant="outline" size="sm"><Gavel className="size-3.5" /> Find auctions</Button>} />
      {bids.length === 0 ? (
        <EmptyState icon={Gavel} title="No active bids" description="Place a bid on a live auction and you'll be able to track it here." action={<Button to="/auctions">Browse live auctions</Button>} />
      ) : <div className="border-b border-line">{bids.map((b) => <Row key={b.auction.id} b={b} />)}</div>}
    </div>
  )
}

export function AuctionHistory() {
  useDocumentTitle('Auction history')
  const past = useMyBids().filter((b) => b.status === 'ended')
  const won = past.filter((b) => b.won)
  return (
    <div>
      <DashHeader title="Auction history" description={past.length ? `${past.length} closed ${past.length === 1 ? 'auction' : 'auctions'} · ${won.length} won` : 'Closed auctions you took part in.'} />
      {past.length === 0 ? (
        <EmptyState icon={History} title="No auction history yet" description="Once an auction you've bid on closes, the result will be recorded here." action={<Button to="/auctions?status=ended" variant="outline">See recent results</Button>} />
      ) : <div className="border-b border-line">{past.map((b) => <Row key={b.auction.id} b={b} ended />)}</div>}
    </div>
  )
}
