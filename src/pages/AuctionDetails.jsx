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

export default function AuctionDetails() {
  const { id } = useParams()
  const a = useAuction(id)
  const all = useAuctions()
  const now = useNow()
  const { user } = useAuth()
  const toast = useToast()
  useDocumentTitle(a ? `Lot ${a.lot} · ${a.title}` : 'Auction')
  useHeroTone(a?.tone)
  useRivalBidding(a, user, toast)

  if (!a)
    return (
      <div className="container-x pt-[120px]">
        <EmptyState icon={Gavel} title="Lot not found" description="This lot may have been withdrawn, or the link is incorrect." action={<Button to="/auctions">Browse open lots</Button>} />
      </div>
    )

  const t = a.tone
  const status = auctionStatus(a, now)
  const more = all.filter((x) => x.id !== a.id && auctionStatus(x, now) === 'live').slice(0, 3)

  return (
    <div>
      <section style={{ color: t.fg, background: `linear-gradient(to bottom, ${t.bg} 0, ${t.bg} calc(100% - 20vw), var(--color-canvas) calc(100% - 20vw))` }}>
        <div className="container-x pt-[104px]">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Breadcrumbs items={[{ label: 'Auctions', to: '/auctions' }, { label: `Lot ${a.lot}` }]} />
            <StatusBadge auction={a} now={now} />
          </div>
          <div className="mt-8 grid gap-10 pb-12 lg:grid-cols-12 lg:items-end">
            <div className="animate-fade-up lg:col-span-7">
              <p className="font-display text-[26px] italic leading-none" style={{ color: t.muted }}>Lot {a.lot} · {a.year} {a.make}</p>
              <h1 className="display mt-3 text-[clamp(56px,8.5vw,136px)]">{a.model}</h1>
              <p className="mt-2 font-display text-[34px] italic leading-none">{a.trim}</p>
            </div>
            <div className="lg:col-span-5">
              <p className="label mb-3" style={{ color: t.muted }}>{status === 'upcoming' ? 'Bidding opens in' : status === 'live' ? 'Closes in' : 'Closed'}</p>
              {status === 'ended' ? (
                <p className="font-display text-[56px] leading-none">{new Date(a.endsAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}</p>
              ) : <CountdownBlocks target={status === 'upcoming' ? a.startsAt : a.endsAt} size="lg" />}
              <div className="mt-6 flex justify-between border-t pt-4 text-[13px]" style={{ borderColor: t.muted }}>
                <span style={{ color: t.muted }}>{status === 'upcoming' ? 'Starting bid' : 'Current bid'}</span>
                <span className="font-display text-[28px] leading-none tabular">{formatPrice(currentBid(a))}</span>
              </div>
            </div>
          </div>
          <div className="text-ink"><Gallery images={a.images} thumbs={a.thumbs} alt={a.title} tone={t} /></div>
        </div>
      </section>

      <div className="container-x mt-16 grid gap-12 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-8">
          <div className="mb-12 lg:hidden"><BidPanel auction={a} className="border border-line" /></div>

          <Section title="The lot">
            <p className="font-display text-[24px] leading-[1.35]">{a.description}</p>
            <ul className="mt-8 columns-1 gap-10 text-[15px] sm:columns-2">
              {a.highlights.map((h) => <li key={h} className="flex break-inside-avoid items-center gap-3 border-b border-line py-2.5"><Check className="size-3.5 text-accent" strokeWidth={2} /> {h}</li>)}
            </ul>
          </Section>

          <Section title="Specification">
            <dl className="grid sm:grid-cols-2 sm:gap-x-10">
              {[['Year', a.year], ['Make', a.make], ['Model', `${a.model} ${a.trim}`], ['Mileage', formatMileage(a.mileage)], ['Engine', a.engine], ['Power', `${a.horsepower} hp`], ['Transmission', a.transmission], ['Drivetrain', a.drivetrain], ['Exterior', a.color], ['Location', a.location], ['Starting bid', formatPrice(a.startingBid)], ['Increment', formatPrice(a.increment)]].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 border-b border-line py-3 text-[14px]"><dt className="text-muted">{k}</dt><dd className="text-right">{v}</dd></div>
              ))}
            </dl>
          </Section>

          <Section title="Bid history" aside={<p className="mt-2 text-[13px] text-muted tabular">{a.bids.length} bids · {a.watchers} watching</p>}>
            <BidHistory bids={a.bids} userId={user?.id} />
          </Section>
        </div>

        <aside className="hidden lg:col-span-4 lg:block">
          <div className="sticky top-24"><BidPanel auction={a} /></div>
        </aside>
      </div>

      {more.length > 0 && (
        <section className="container-x mt-12">
          <SectionHeader eyebrow="Keep bidding" title="More open lots" action={<Button to="/auctions" variant="link">All auctions</Button>} />
          <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">{more.map((x) => <AuctionCard key={x.id} auction={x} />)}</div>
        </section>
      )}
    </div>
  )
}
