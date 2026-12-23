import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import Button from '../components/ui/Button'
import { LiveDot } from '../components/ui/Feedback'
import { SectionHeader } from '../components/ui/Misc'
import SmartSearch from '../components/SmartSearch'
import CarCard from '../components/cars/CarCard'
import AuctionCard, { WatchButton } from '../components/auctions/AuctionCard'
import { CountdownBlocks, CountdownText } from '../components/auctions/Countdown'
import { useHeroTone } from '../components/layout/HeroTone'
import { useAuctions } from '../hooks/useAuctions'
import { useNow } from '../hooks/useNow'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { applyVehicleQuery } from '../services/api'
import { auctionStatus, currentBid } from '../services/auctionStore'
import { vehicles } from '../data/vehicles'
import { BRANDS, TESTIMONIALS } from '../data/content'
import { img } from '../data/images'
import { formatMileage, formatPrice } from '../lib/format'
import { cn } from '../lib/cn'

const HERO_LOTS = ['lot-1043', 'lot-1042', 'lot-1046', 'lot-1045']
const FEATURED_LOTS = ['lot-1044', 'lot-1050', 'lot-1047']
const SLIDE_MS = 8000
const pad = (n) => String(n).padStart(2, '0')

/* ---------------- Hero: full-screen, colour follows the car ---------------- */
function Hero() {
  const auctions = useAuctions()
  const now = useNow()
  const slides = HERO_LOTS.map((id) => auctions.find((a) => a.id === id)).filter((a) => a && auctionStatus(a, now) !== 'ended')
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const n = slides.length
  const a = slides[i % Math.max(n, 1)]
  useHeroTone(a?.tone)

  useEffect(() => {
    if (paused || n < 2) return
    const t = setTimeout(() => setI((x) => (x + 1) % n), SLIDE_MS)
    return () => clearTimeout(t)
  }, [i, paused, n])

  if (!a) return null
  const status = auctionStatus(a, now)
  const t = a.tone

  return (
    <section
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      style={{ backgroundColor: t.bg, color: t.fg }}
      className="relative overflow-hidden transition-colors duration-[1400ms] ease-out"
      aria-roledescription="carousel" aria-label="Featured auctions"
    >
      <div className="container-x flex min-h-[100svh] flex-col pt-[104px] pb-6">
        <div className="flex items-center justify-between text-[11px] font-medium uppercase tracking-[0.16em]" style={{ color: t.muted }}>
          <span>Featured lot · No. {a.lot}</span>
          <span className="flex items-center gap-2">{status === 'live' ? <><LiveDot /> Bidding open</> : 'Preview — opens soon'}</span>
        </div>

        <div className="grid flex-1 items-center gap-8 py-8 lg:grid-cols-12 lg:gap-6">
          <div key={a.id + 't'} className="relative z-10 animate-fade-up lg:col-span-5">
            <p className="font-display text-[26px] italic leading-none" style={{ color: t.muted }}>{a.year} {a.make}</p>
            <h1 className="display mt-3 text-[clamp(64px,10.5vw,176px)]">{a.model}</h1>
            <p className="mt-2 font-display text-[34px] italic leading-none">{a.trim}</p>
            <p className="mt-8 max-w-sm text-[15px] leading-relaxed" style={{ color: t.muted }}>
              {formatMileage(a.mileage)} · {a.engine} · {a.horsepower} hp. Offered from {a.location.split(',')[0]} with full history and a 200-point inspection.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button to={`/auctions/${a.id}`} variant="inverse" size="lg" style={{ color: t.bg === '#d9cfc0' ? undefined : t.deep }}>{status === 'live' ? 'Place a bid' : 'Preview lot'}</Button>
              <Button to="/auctions" variant="glass" size="lg">All auctions</Button>
            </div>
          </div>
          <div className="relative lg:col-span-7 lg:-mr-10">
            <div key={a.id} className="relative aspect-[4/3] animate-fade-in overflow-hidden lg:aspect-auto lg:h-[64vh]">
              <img src={a.hero} alt={a.title} className="size-full animate-ken object-cover" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-y-5 border-t pt-5 md:grid-cols-12" style={{ borderColor: t.muted }}>
          <div className="md:col-span-3">
            <p className="label" style={{ color: t.muted }}>{status === 'live' ? 'Current bid' : 'Starting bid'}</p>
            <p className="mt-1 font-display text-[40px] leading-none tabular">{formatPrice(currentBid(a))}</p>
          </div>
          <div className="md:col-span-3">
            <p className="label" style={{ color: t.muted }}>{status === 'live' ? 'Closes in' : 'Opens in'}</p>
            <CountdownText target={status === 'live' ? a.endsAt : a.startsAt} className="mt-1 block font-display text-[40px] leading-none" />
          </div>
          <div className="hidden md:col-span-2 md:block">
            <p className="label" style={{ color: t.muted }}>Bids · Watching</p>
            <p className="mt-1 font-display text-[40px] leading-none tabular">{a.bids.length}<span style={{ color: t.muted }}> / </span>{a.watchers}</p>
          </div>
          <div className="col-span-2 flex items-end justify-between gap-6 md:col-span-4 md:justify-end">
            <div className="flex flex-1 gap-2 md:max-w-48">
              {slides.map((s, k) => (
                <button key={s.id} onClick={() => setI(k)} aria-label={`Show ${s.title}`} aria-current={k === i} className="relative h-6 flex-1">
                  <span className="absolute inset-x-0 top-1/2 h-px opacity-30" style={{ backgroundColor: t.fg }} />
                  {k === i && <span key={`${i}${paused}`} className="absolute inset-x-0 top-1/2 h-px origin-left animate-progress" style={{ backgroundColor: t.fg, animationDuration: `${SLIDE_MS}ms`, animationPlayState: paused ? 'paused' : 'running' }} />}
                  {k < i && <span className="absolute inset-x-0 top-1/2 h-px" style={{ backgroundColor: t.fg }} />}
                </button>
              ))}
            </div>
            <span className="text-[12px] tabular" style={{ color: t.muted }}>{pad(i + 1)} / {pad(n)}</span>
            <div className="flex gap-1">
              <button onClick={() => setI((i - 1 + n) % n)} aria-label="Previous lot" className="grid size-10 place-items-center rounded-full border border-current/30 hover:bg-current/10"><ArrowLeft className="size-4" strokeWidth={1.5} /></button>
              <button onClick={() => setI((i + 1) % n)} aria-label="Next lot" className="grid size-10 place-items-center rounded-full border border-current/30 hover:bg-current/10"><ArrowRight className="size-4" strokeWidth={1.5} /></button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- Smart search ---------------- */
function SearchBand() {
  return (
    <section className="container-x pt-24 pb-6">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-3"><p className="label">Smart search</p></div>
        <div className="lg:col-span-9">
          <h2 className="display mb-10 text-[44px] sm:text-[64px]">Describe it. <span className="italic text-muted">We'll find it.</span></h2>
          <SmartSearch />
        </div>
      </div>
    </section>
  )
}

/* ---------------- Featured lots: one tone band per car ---------------- */
function FeaturedLots() {
  const auctions = useAuctions()
  const now = useNow()
  const lots = FEATURED_LOTS.map((id) => auctions.find((a) => a.id === id)).filter((a) => a && auctionStatus(a, now) === 'live')
  if (!lots.length) return null
  return (
    <section className="mt-24">
      <div className="container-x"><SectionHeader index="01" eyebrow="Featured lots" title="This week in the auction room" action={<Button to="/auctions" variant="link">View all lots</Button>} /></div>
      {lots.map((a, k) => (
        <article key={a.id} style={{ backgroundColor: a.tone.bg, color: a.tone.fg }}>
          <div className="container-x grid grid-cols-1 gap-10 py-14 lg:grid-cols-12 lg:items-center lg:py-20">
            <Link to={`/auctions/${a.id}`} className={cn('group relative block overflow-hidden lg:col-span-7', k % 2 && 'lg:order-2')}>
              <img src={a.hero} alt={a.title} loading="lazy" className="aspect-[4/3] w-full object-cover transition duration-[1200ms] group-hover:scale-[1.03]" style={{ backgroundColor: a.tone.deep }} />
              <WatchButton id={a.id} className="absolute top-4 right-4" />
            </Link>
            <div className={cn('lg:col-span-5', k % 2 ? 'lg:order-1 lg:pr-8' : 'lg:pl-8')}>
              <p className="label" style={{ color: a.tone.muted }}>No. {pad(k + 1)} — Lot {a.lot}</p>
              <h3 className="display mt-4 text-[56px] sm:text-[72px]">{a.make} {a.model}</h3>
              <p className="mt-1 font-display text-[28px] italic" style={{ color: a.tone.muted }}>{a.year} · {a.trim}</p>
              <dl className="mt-8 grid grid-cols-2 text-[14px]">
                {[['Mileage', formatMileage(a.mileage)], ['Power', `${a.horsepower} hp`], ['Engine', a.engine], ['Location', a.location]].map(([k2, v]) => (
                  <div key={k2} className="border-t py-3 pr-3" style={{ borderColor: a.tone.muted }}>
                    <dt className="text-[10.5px] uppercase tracking-[0.16em]" style={{ color: a.tone.muted }}>{k2}</dt>
                    <dd className="mt-1">{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-8 flex items-end justify-between gap-6 border-t pt-5" style={{ borderColor: a.tone.muted }}>
                <div>
                  <p className="text-[10.5px] uppercase tracking-[0.16em]" style={{ color: a.tone.muted }}>Current bid · {a.bids.length} bids</p>
                  <p className="mt-1 font-display text-[44px] leading-none tabular">{formatPrice(currentBid(a))}</p>
                </div>
                <div className="text-right">
                  <p className="text-[10.5px] uppercase tracking-[0.16em]" style={{ color: a.tone.muted }}>Closes in</p>
                  <CountdownText target={a.endsAt} className="mt-1 block font-display text-[30px] leading-none" />
                </div>
              </div>
              <div className="mt-8 flex gap-3">
                <Button to={`/auctions/${a.id}`} variant="inverse" style={{ color: a.tone.name === 'bone' ? undefined : a.tone.deep }}>Bid on this lot</Button>
                <Button to={`/auctions/${a.id}`} variant="glass">Read the report</Button>
              </div>
            </div>
          </div>
        </article>
      ))}
    </section>
  )
}

/* ---------------- Closing soon ---------------- */
function ClosingSoon() {
  const auctions = useAuctions()
  const now = useNow()
  const list = useMemo(() => auctions.filter((a) => auctionStatus(a, now) === 'live' && !HERO_LOTS.includes(a.id) && !FEATURED_LOTS.includes(a.id)).sort((x, y) => x.endsAt - y.endsAt).slice(0, 3), [auctions]) // eslint-disable-line react-hooks/exhaustive-deps
  if (!list.length) return null
  return (
    <section className="container-x mt-28">
      <SectionHeader index="02" eyebrow={<span className="inline-flex items-center gap-2"><LiveDot className="text-live" /> Closing soon</span>} title="Final hours" action={<Button to="/auctions?status=ending" variant="link">Ending soonest</Button>} />
      <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">{list.map((a) => <AuctionCard key={a.id} auction={a} />)}</div>
    </section>
  )
}

/* ---------------- Collections: editorial hover list ---------------- */
const COLLECTIONS = [
  { title: 'Grand tourers', note: 'Six-figure coupés built to cross continents', query: { body: ['Coupe'], minPrice: 150000 }, to: '/cars?body=Coupe&minPrice=150000' },
  { title: 'Three pedals', note: 'Manual gearboxes, for drivers who still shift', query: { transmission: ['Manual'] }, to: '/cars?transmission=Manual' },
  { title: 'Electric', note: 'Instant torque, silent arrival', query: { fuel: ['Electric', 'Hybrid'] }, to: '/cars?fuel=Electric,Hybrid' },
  { title: 'Family & utility', note: 'SUVs and wagons with real space', query: { body: ['SUV', 'Wagon'] }, to: '/cars?body=SUV,Wagon' },
  { title: 'Reduced this week', note: 'Sellers who moved on price', query: { deals: true }, to: '/cars?deals=1' },
]

function Collections() {
  const data = useMemo(() => COLLECTIONS.map((c) => {
    const list = applyVehicleQuery(vehicles, { ...c.query, sort: 'price-desc' })
    return { ...c, count: list.length, cover: list[0] }
  }), [])
  const [active, setActive] = useState(0)
  const cur = data[active]
  return (
    <section className="container-x mt-28">
      <SectionHeader index="03" eyebrow="Collections" title="Curated by our specialists" />
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <ul className="lg:col-span-7">
          {data.map((c, k) => (
            <li key={c.title} onMouseEnter={() => setActive(k)} onFocus={() => setActive(k)}>
              <Link to={c.to} className="group grid grid-cols-[40px_1fr_auto] items-baseline gap-4 border-b border-line py-6 first:border-t">
                <span className="text-[12px] text-muted tabular">{pad(k + 1)}</span>
                <span>
                  <span className={cn('block font-display text-[40px] leading-none transition sm:text-[56px]', active === k ? 'italic text-ink' : 'text-ink/55')}>{c.title}</span>
                  <span className="mt-2 block text-[13px] text-muted">{c.note}</span>
                </span>
                <span className="flex items-center gap-2 text-[12px] text-muted tabular">{c.count} cars <ArrowUpRight className="size-4 transition group-hover:text-ink" strokeWidth={1.25} /></span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="hidden lg:col-span-5 lg:block">
          <div className="sticky top-28">
            <div className="relative aspect-[4/5] overflow-hidden transition-colors duration-700" style={{ backgroundColor: cur.cover?.tone.bg }}>
              {data.map((c, k) => c.cover && <img key={c.title} src={img(c.cover.hero.match(/photo-([^?]+)/)[1], 1000)} alt="" className={cn('absolute inset-0 size-full object-cover transition-opacity duration-700', k === active ? 'opacity-100' : 'opacity-0')} />)}
            </div>
            {cur.cover && <p className="mt-3 text-[12px] text-muted">Pictured: {cur.cover.year} {cur.cover.make} {cur.cover.model} {cur.cover.trim} — {formatPrice(cur.cover.price)}</p>}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- Brands: typographic index ---------------- */
function Brands() {
  const counts = useMemo(() => Object.fromEntries(BRANDS.map((b) => [b.name, vehicles.filter((v) => v.make === b.name).length])), [])
  return (
    <section className="container-x mt-28">
      <SectionHeader index="04" eyebrow="Marques" title="Browse by maker" action={<Button to="/cars" variant="link">Full collection</Button>} />
      <div className="grid grid-cols-2 border-t border-l border-line sm:grid-cols-3 lg:grid-cols-4">
        {BRANDS.map((b) => (
          <Link key={b.name} to={`/cars?make=${encodeURIComponent(b.name)}`} className="group flex min-h-36 flex-col justify-between border-r border-b border-line p-5 transition-colors duration-500 hover:bg-ink hover:text-paper sm:p-6">
            <span className="flex justify-between text-[11px] uppercase tracking-[0.16em] text-muted group-hover:text-paper/50"><span>{b.country}</span><span className="tabular">{pad(counts[b.name])}</span></span>
            <span className="font-display text-[30px] leading-none sm:text-[38px]">{b.name}</span>
          </Link>
        ))}
      </div>
    </section>
  )
}

/* ---------------- Recently added ---------------- */
function Recent() {
  const rail = useRef(null)
  const latest = useMemo(() => [...vehicles].sort((a, b) => new Date(b.listedAt) - new Date(a.listedAt)).slice(0, 10), [])
  const scroll = (d) => rail.current?.scrollBy({ left: d * rail.current.clientWidth * 0.75, behavior: 'smooth' })
  return (
    <section className="mt-28">
      <div className="container-x">
        <SectionHeader index="05" eyebrow="Recently added" title="New to the collection" action={
          <div className="flex gap-2">
            <button onClick={() => scroll(-1)} aria-label="Scroll left" className="grid size-11 place-items-center rounded-full border border-ink/25 hover:bg-ink hover:text-paper"><ArrowLeft className="size-4" strokeWidth={1.5} /></button>
            <button onClick={() => scroll(1)} aria-label="Scroll right" className="grid size-11 place-items-center rounded-full border border-ink/25 hover:bg-ink hover:text-paper"><ArrowRight className="size-4" strokeWidth={1.5} /></button>
          </div>
        } />
      </div>
      <div ref={rail} className="no-scrollbar flex snap-x gap-6 overflow-x-auto scroll-px-5 px-5 md:scroll-px-10 md:px-10 xl:px-[max(2.5rem,calc((100vw-1440px)/2+2.5rem))]">
        {latest.map((c) => <CarCard key={c.id} car={c} className="w-[300px] shrink-0 snap-start sm:w-[360px]" />)}
      </div>
    </section>
  )
}

/* ---------------- Sell band ---------------- */
function SellBand() {
  return (
    <section className="mt-28 bg-accent text-paper">
      <div className="container-x grid grid-cols-1 gap-12 py-20 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6">
          <p className="label text-paper/60">Consign with Motora</p>
          <h2 className="display mt-5 text-[60px] sm:text-[88px]">Sell it <span className="italic">properly.</span></h2>
          <ol className="mt-10 max-w-md">
            {[['Value', 'A specialist prices your car against real results, not guesses.'], ['Present', 'Professional photography and a published inspection report.'], ['Close', 'Escrowed payment, paperwork and enclosed collection handled for you.']].map(([t, d], k) => (
              <li key={t} className="grid grid-cols-[48px_1fr] gap-2 border-t border-paper/25 py-4">
                <span className="text-[12px] text-paper/60 tabular">{pad(k + 1)}</span>
                <span><span className="font-display text-2xl">{t}</span><span className="mt-1 block text-[14px] text-paper/70">{d}</span></span>
              </li>
            ))}
          </ol>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/sell" variant="inverse" size="lg" className="text-accent-deep">List your car</Button>
            <Button to="/contact?topic=auction" variant="glass" size="lg">Consign to auction</Button>
          </div>
        </div>
        <div className="lg:col-span-6">
          <img src={img('1507136566006-cfc505b114fc', 1400)} alt="Red Jaguar F-Type parked in front of a townhouse" loading="lazy" className="aspect-[4/5] w-full bg-accent-deep object-cover sm:aspect-[4/3] lg:aspect-[4/5]" />
        </div>
      </div>
    </section>
  )
}

/* ---------------- Testimonial ---------------- */
function Voices() {
  const [i, setI] = useState(0)
  const t = TESTIMONIALS[i]
  return (
    <section className="container-x mt-28">
      <SectionHeader index="06" eyebrow="Buyers & sellers" title="In their words" />
      <figure className="mx-auto max-w-4xl text-center">
        <blockquote key={i} className="display animate-fade-up text-[36px] leading-[1.1] sm:text-[52px]">“{t.quote}”</blockquote>
        <figcaption className="mt-10 flex flex-wrap justify-center gap-8">
          {TESTIMONIALS.map((x, k) => (
            <button key={x.name} onClick={() => setI(k)} aria-pressed={k === i} className={cn('border-t pt-3 text-left transition', k === i ? 'border-ink text-ink' : 'border-line text-muted hover:text-ink')}>
              <span className="block text-[14px]">{x.name}</span>
              <span className="text-[12px] text-muted">{x.role}</span>
            </button>
          ))}
        </figcaption>
      </figure>
    </section>
  )
}

export default function Home() {
  useDocumentTitle('')
  return (
    <>
      <Hero />
      <SearchBand />
      <FeaturedLots />
      <ClosingSoon />
      <Collections />
      <Brands />
      <Recent />
      <SellBand />
      <Voices />
    </>
  )
}
