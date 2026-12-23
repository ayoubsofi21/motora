import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, SearchX, X } from 'lucide-react'
import Button from '../components/ui/Button'
import { EmptyState, LiveDot } from '../components/ui/Feedback'
import { Breadcrumbs, Tabs } from '../components/ui/Misc'
import { useHeroTone } from '../components/layout/HeroTone'
import { TONES } from '../data/tones'
import AuctionCard, { AuctionCardSkeleton } from '../components/auctions/AuctionCard'
import { useAuctions } from '../hooks/useAuctions'
import { useNow } from '../hooks/useNow'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { auctionStatus, currentBid } from '../services/auctionStore'
import { formatPrice } from '../lib/format'

const SORTS = [
  { value: 'ending', label: 'Ending soonest' },
  { value: 'bids', label: 'Most bids' },
  { value: 'price-desc', label: 'Highest bid' },
  { value: 'price-asc', label: 'Lowest bid' },
]

export default function Auctions() {
  useDocumentTitle('Live auctions')
  useHeroTone(TONES.espresso)
  const auctions = useAuctions()
  const now = useNow()
  const [params, setParams] = useSearchParams()
  const tab = params.get('status') || 'live'
  const sort = params.get('sort') || 'ending'
  const [q, setQ] = useState(params.get('q') || '')
  const [ready, setReady] = useState(false)

  useEffect(() => { const t = setTimeout(() => setReady(true), 450); return () => clearTimeout(t) }, [])

  const setParam = (k, v) => {
    const p = new URLSearchParams(window.location.search) // live URL, safe inside timeouts
    v ? p.set(k, v) : p.delete(k)
    setParams(p, { replace: true })
  }
  useEffect(() => {
    if (q.trim() === (params.get('q') || '')) return
    const t = setTimeout(() => setParam('q', q.trim()), 300)
    return () => clearTimeout(t)
  }, [q]) // eslint-disable-line react-hooks/exhaustive-deps

  const groups = useMemo(() => {
    const g = { live: [], ending: [], upcoming: [], ended: [] }
    auctions.forEach((a) => {
      const s = auctionStatus(a, now)
      g[s].push(a)
      if (s === 'live' && a.endsAt - now < 3_600_000) g.ending.push(a)
    })
    return g
  }, [auctions, now])

  const list = useMemo(() => {
    const term = (params.get('q') || '').toLowerCase()
    const items = groups[tab] || []
    const filtered = term ? items.filter((a) => `${a.title} ${a.location} ${a.lot}`.toLowerCase().includes(term)) : items
    const by = {
      ending: (a, b) => (tab === 'upcoming' ? a.startsAt - b.startsAt : tab === 'ended' ? b.endsAt - a.endsAt : a.endsAt - b.endsAt),
      bids: (a, b) => b.bids.length - a.bids.length,
      'price-desc': (a, b) => currentBid(b) - currentBid(a),
      'price-asc': (a, b) => currentBid(a) - currentBid(b),
    }
    return [...filtered].sort(by[sort])
    // `now` deliberately excluded so cards don't reshuffle every second
  }, [groups, tab, sort, params]) // eslint-disable-line react-hooks/exhaustive-deps

  const liveTotal = groups.live.reduce((s, a) => s + currentBid(a), 0)
  const bidsToday = auctions.reduce((s, a) => s + a.bids.filter((b) => now - b.at < 86_400_000).length, 0)

  return (
    <div>
      <section style={{ backgroundColor: TONES.espresso.bg, color: TONES.espresso.fg }}>
        <div className="container-x pt-[120px] pb-12">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Auctions' }]} />
          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.16em] text-live"><LiveDot /> {groups.live.length} lots open for bidding</p>
              <h1 className="display mt-5 text-[76px] sm:text-[120px]">The auction <span className="italic" style={{ color: TONES.espresso.muted }}>room</span></h1>
              <p className="mt-6 max-w-lg text-[15px] leading-relaxed" style={{ color: TONES.espresso.muted }}>Curated lots from collectors and specialist dealers. Every car is inspected, every bid is public, and late bids extend the clock — no sniping.</p>
            </div>
            <dl className="grid grid-cols-3 lg:col-span-5">
              {[[groups.live.length, 'Open lots'], [bidsToday, 'Bids, 24h'], [groups.ending.length, 'Closing < 1h']].map(([v, l], i) => (
                <div key={l} className={i ? 'border-l border-line-dark pl-5' : ''}>
                  <dd className="font-display text-[56px] leading-none tabular">{v}</dd>
                  <dt className="mt-2 text-[10.5px] uppercase tracking-[0.16em]" style={{ color: TONES.espresso.muted }}>{l}</dt>
                </div>
              ))}
              <p className="col-span-3 mt-6 border-t border-line-dark pt-4 text-[13px]" style={{ color: TONES.espresso.muted }}>{formatPrice(liveTotal)} currently bid across open lots.</p>
            </dl>
          </div>
        </div>
      </section>

      <div className="container-x mt-12">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <Tabs className="lg:border-b-0" value={tab} onChange={(v) => setParam('status', v === 'live' ? '' : v)} options={[
            { value: 'live', label: 'Open', count: groups.live.length },
            { value: 'ending', label: 'Closing soon', count: groups.ending.length },
            { value: 'upcoming', label: 'Preview', count: groups.upcoming.length },
            { value: 'ended', label: 'Results', count: groups.ended.length },
          ]} />
          <div className="flex items-center gap-6">
            <div className="relative flex-1 border-b border-ink/30 focus-within:border-ink lg:w-64">
              <Search className="pointer-events-none absolute top-1/2 left-0 size-4 -translate-y-1/2 text-muted" strokeWidth={1.5} />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search lots" aria-label="Search auctions" className="h-11 w-full bg-transparent pr-8 pl-7 text-[15px] outline-none placeholder:text-subtle" />
              {q && <button onClick={() => setQ('')} aria-label="Clear search" className="absolute top-1/2 right-0 -translate-y-1/2 p-1 text-muted hover:text-ink"><X className="size-4" /></button>}
            </div>
            <label className="flex items-center gap-2 text-[13px] text-muted">
              Sort
              <select aria-label="Sort auctions" value={sort} onChange={(e) => setParam('sort', e.target.value === 'ending' ? '' : e.target.value)} className="h-11 cursor-pointer bg-transparent text-[14px] text-ink outline-none">
                {SORTS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </label>
          </div>
        </div>
        <div className="border-b border-ink/80" />

        <div className="mt-12">
          {!ready ? (
            <div className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">{Array.from({ length: 6 }, (_, i) => <AuctionCardSkeleton key={i} />)}</div>
          ) : list.length === 0 ? (
            <EmptyState
              icon={SearchX}
              title={params.get('q') ? `No lots match “${params.get('q')}”` : tab === 'ending' ? 'Nothing closes in the next hour' : 'No lots here right now'}
              description={params.get('q') ? 'Try another make or model, or check the other tabs.' : 'New consignments arrive every week. Browse the open lots or check back soon.'}
              action={params.get('q') ? <Button variant="outline" onClick={() => setQ('')}>Clear search</Button> : tab !== 'live' && <Button onClick={() => setParam('status', '')}>See open lots</Button>}
            />
          ) : (
            <div className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">{list.map((a) => <AuctionCard key={a.id} auction={a} className="animate-fade-up" />)}</div>
          )}
        </div>
      </div>
    </div>
  )
}
