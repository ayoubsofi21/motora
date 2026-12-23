import { useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'
import { BadgeCheck, CarFront, Check, MapPin, Phone, Share2, ShieldCheck, TriangleAlert } from 'lucide-react'
import Button from '../components/ui/Button'
import { Avatar, EmptyState, ErrorState, Skeleton } from '../components/ui/Feedback'
import { Breadcrumbs, Rating, SectionHeader, Tabs } from '../components/ui/Misc'
import Gallery from '../components/cars/Gallery'
import FavoriteButton from '../components/cars/FavoriteButton'
import CarCard, { CarBadge } from '../components/cars/CarCard'
import { BuyModal, ContactSellerModal, OfferModal } from '../components/cars/PurchaseFlows'
import { useHeroTone } from '../components/layout/HeroTone'
import { useAsync } from '../hooks/useAsync'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useToast } from '../context/ToastContext'
import { getVehicle } from '../services/api'
import { carTitle, formatDate, formatMileage, formatNumber, formatPrice, timeAgo } from '../lib/format'

const monthly = (price, downPct = 20, term = 60, apr = 6.9) => {
  const principal = price * (1 - downPct / 100)
  const r = apr / 100 / 12
  return r ? (principal * r) / (1 - Math.pow(1 + r, -term)) : principal / term
}

function Section({ title, children, id }) {
  return (
    <section id={id} className="grid gap-6 border-t border-ink/80 pt-6 pb-16 md:grid-cols-4">
      <h2 className="label pt-1 text-ink-2">{title}</h2>
      <div className="md:col-span-3">{children}</div>
    </section>
  )
}

function FinanceCalculator({ price }) {
  const [down, setDown] = useState(20)
  const [term, setTerm] = useState(60)
  const [apr, setApr] = useState(6.9)
  const m = monthly(price, down, term, apr)
  const principal = price * (1 - down / 100)
  return (
    <div className="grid gap-10 md:grid-cols-[1fr_auto]">
      <div className="space-y-7">
        <label className="block">
          <span className="flex justify-between text-[13px]"><span className="text-muted">Down payment</span><span className="tabular">{down}% · {formatPrice((price * down) / 100)}</span></span>
          <input type="range" min="0" max="60" step="5" value={down} onChange={(e) => setDown(+e.target.value)} className="plain mt-3 w-full" />
        </label>
        <div>
          <span className="text-[13px] text-muted">Term</span>
          <Tabs className="mt-1" value={term} onChange={setTerm} options={[36, 48, 60, 72].map((t) => ({ value: t, label: `${t} months` }))} />
        </div>
        <label className="block">
          <span className="flex justify-between text-[13px]"><span className="text-muted">APR</span><span className="tabular">{apr.toFixed(1)}%</span></span>
          <input type="range" min="2.9" max="14.9" step="0.5" value={apr} onChange={(e) => setApr(+e.target.value)} className="plain mt-3 w-full" />
        </label>
      </div>
      <div className="border-l border-line pl-8 md:w-60">
        <p className="label">Estimated monthly</p>
        <p className="mt-2 font-display text-[56px] leading-none tabular">{formatPrice(m)}</p>
        <p className="mt-4 text-[12.5px] leading-relaxed text-muted">Financing {formatPrice(principal)} over {term} months; {formatPrice(m * term - principal)} total interest. Illustrative only.</p>
      </div>
    </div>
  )
}

function DetailsSkeleton() {
  return (
    <div className="container-x pt-[120px]">
      <Skeleton className="h-3 w-52" />
      <Skeleton className="mt-6 h-24 w-2/3" />
      <Skeleton className="mt-10 aspect-[16/8]" />
    </div>
  )
}

export default function CarDetails() {
  const { id } = useParams()
  const toast = useToast()
  const { data, loading, error, reload } = useAsync(() => getVehicle(id), [id])
  const [modal, setModal] = useState(null)
  const [showPhone, setShowPhone] = useState(false)
  useDocumentTitle(data ? carTitle(data.vehicle) : 'Vehicle')
  useHeroTone(data?.vehicle.tone)

  const specs = useMemo(() => {
    if (!data) return []
    const v = data.vehicle
    return [['Year', v.year], ['Make', v.make], ['Model', v.model], ['Trim', v.trim], ['Body', v.body], ['Condition', v.condition], ['Mileage', formatMileage(v.mileage)], ['Exterior', v.color], ['Engine', v.engine], ['Power', v.horsepower ? `${v.horsepower} hp` : '—'], ['0–60 mph', v.acceleration ? `${v.acceleration} s` : '—'], ['Transmission', v.transmission], ['Drivetrain', v.drivetrain], ['Fuel', v.fuel], ['Seats', v.seats], ['Owners', v.owners], ['VIN', v.vin]]
  }, [data])

  const share = async () => {
    const url = window.location.href
    try {
      if (navigator.share) await navigator.share({ title: carTitle(data.vehicle), url })
      else { await navigator.clipboard.writeText(url); toast('Link copied to clipboard') }
    } catch { /* cancelled */ }
  }

  if (loading) return <DetailsSkeleton />
  if (error)
    return (
      <div className="container-x pt-[120px]">
        {error.status === 404 ? (
          <EmptyState icon={CarFront} title="This car has left the collection" description={`${error.message} It may have sold or been withdrawn by the seller.`} action={<Button to="/cars">Browse available cars</Button>} />
        ) : <ErrorState error={error} onRetry={reload} />}
      </div>
    )

  const { vehicle: v, seller, similar } = data
  const t = v.tone
  const title = `${v.make} ${v.model}`

  return (
    <div>
      <section style={{ color: t.fg, background: `linear-gradient(to bottom, ${t.bg} 0, ${t.bg} calc(100% - 22vw), var(--color-canvas) calc(100% - 22vw))` }}>
        <div className="container-x pt-[104px]">
          <Breadcrumbs items={[{ label: 'Collection', to: '/cars' }, { label: v.make, to: `/cars?make=${encodeURIComponent(v.make)}` }, { label: `${v.model} ${v.trim}` }]} />
          <div className="mt-8 grid gap-8 pb-10 lg:grid-cols-12 lg:items-end">
            <div className="animate-fade-up lg:col-span-8">
              <p className="font-display text-[26px] italic leading-none" style={{ color: t.muted }}>{v.year} · {v.condition}</p>
              <h1 className="display mt-3 text-[clamp(56px,8.5vw,136px)]">{title}</h1>
              <p className="mt-2 font-display text-[34px] italic leading-none">{v.trim}</p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              {v.originalPrice && <p className="text-[14px] line-through tabular" style={{ color: t.muted }}>{formatPrice(v.originalPrice)}</p>}
              <p className="font-display text-[60px] leading-none tabular">{formatPrice(v.price)}</p>
              <p className="mt-2 text-[13px]" style={{ color: t.muted }}>or {formatPrice(monthly(v.price))}/mo with 20% down</p>
            </div>
          </div>
          <div className="text-ink">
            <Gallery images={v.images} thumbs={v.thumbs} alt={`${v.year} ${title}`} tone={t} overlay={<div className="absolute top-4 left-4"><CarBadge car={v} /></div>} />
          </div>
        </div>
      </section>

      <div className="container-x mt-16 grid gap-12 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-8">
          <Section title="Overview">
            <div className="space-y-5 font-display text-[24px] leading-[1.35] text-ink">{v.description.slice(0, 1).map((p, i) => <p key={i}>{p}</p>)}</div>
            <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-ink-2">{v.description.slice(1).map((p, i) => <p key={i}>{p}</p>)}</div>
          </Section>

          <Section title="Specification">
            <dl className="grid sm:grid-cols-2 sm:gap-x-10">
              {specs.map(([k, val]) => (
                <div key={k} className="flex justify-between gap-4 border-b border-line py-3 text-[14px]">
                  <dt className="text-muted">{k}</dt><dd className="text-right">{val}</dd>
                </div>
              ))}
            </dl>
          </Section>

          {v.features?.length > 0 && (
            <Section title="Equipment">
              <ul className="columns-1 gap-10 text-[15px] sm:columns-2">
                {v.features.map((f) => <li key={f} className="flex break-inside-avoid items-center gap-3 border-b border-line py-2.5"><Check className="size-3.5 text-accent" strokeWidth={2} /> {f}</li>)}
              </ul>
            </Section>
          )}

          <Section title="History & inspection">
            <ul className="divide-y divide-line border-y border-line">
              {[
                [true, 'Clean title', 'No salvage, flood or lemon records'],
                [v.accidentFree, v.accidentFree ? 'No accidents reported' : 'Minor damage reported', v.accidentFree ? 'Checked against national history databases' : 'Cosmetic repair to rear bumper, 2022'],
                [true, `${v.owners || 'No'} previous owner${v.owners === 1 ? '' : 's'}`, 'Ownership chain verified'],
                [!!v.inspectionPoints, v.inspectionPoints ? `${v.inspectionPoints}-point inspection passed` : 'Inspection pending', v.inspectionPoints ? `Completed ${formatDate(v.listedAt)} — full report on request` : 'Private listing — book an inspection before purchase'],
              ].map(([ok, h, s]) => (
                <li key={h} className="flex gap-4 py-4">
                  {ok ? <ShieldCheck className="mt-0.5 size-5 shrink-0 text-success" strokeWidth={1.5} /> : <TriangleAlert className="mt-0.5 size-5 shrink-0 text-warn" strokeWidth={1.5} />}
                  <div><p className="text-[15px]">{h}</p><p className="text-[13px] text-muted">{s}</p></div>
                </li>
              ))}
            </ul>
          </Section>

          <Section title="Finance">
            <FinanceCalculator price={v.price} />
          </Section>
        </div>

        <aside className="lg:col-span-4">
          <div className="space-y-6 lg:sticky lg:top-24">
            <div className="bg-paper p-7">
              <p className="label">Asking price</p>
              <p className="mt-2 font-display text-[48px] leading-none tabular">{formatPrice(v.price)}</p>
              <dl className="mt-6 grid grid-cols-2 border-t border-line text-[14px]">
                {[['Mileage', formatMileage(v.mileage)], ['Gearbox', v.transmission], ['Fuel', v.fuel], ['Power', v.horsepower ? `${v.horsepower} hp` : '—']].map(([k, val], i) => (
                  <div key={k} className={`border-b border-line py-3 ${i % 2 ? 'pl-4 border-l' : ''}`}><dt className="text-[10.5px] uppercase tracking-[0.14em] text-muted">{k}</dt><dd className="mt-0.5">{val}</dd></div>
                ))}
              </dl>
              <div className="mt-6 space-y-2">
                <Button size="lg" className="w-full" onClick={() => setModal('buy')}>Reserve · $1,000 deposit</Button>
                <div className="grid grid-cols-2 gap-2">
                  <Button variant="outline" onClick={() => setModal('offer')}>Make offer</Button>
                  <Button variant="outline" onClick={() => setModal('contact')}>Message</Button>
                </div>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-line pt-4 text-[12px] text-muted">
                <span>{formatNumber(v.views)} views · listed {timeAgo(v.listedAt)}</span>
                <span className="flex items-center gap-4">
                  <FavoriteButton id={v.id} label={title} withText />
                  <button onClick={share} className="flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-ink hover:text-accent"><Share2 className="size-3.5" strokeWidth={1.5} /> Share</button>
                </span>
              </div>
            </div>

            <div className="border-t border-ink/80 pt-5">
              <p className="label">Offered by</p>
              <div className="mt-4 flex items-center gap-4">
                <Avatar initials={seller.avatar} />
                <div className="min-w-0 flex-1">
                  <p className="flex items-center gap-1.5 font-display text-[24px] leading-none">{seller.name} {seller.verified && <BadgeCheck className="size-4 text-success" strokeWidth={1.75} aria-label="Verified" />}</p>
                  <p className="mt-1 text-[12.5px] text-muted">{seller.type} · since {seller.since}</p>
                </div>
                <Rating value={seller.rating} />
              </div>
              <p className="mt-4 flex items-center gap-2 text-[13px] text-ink-2"><MapPin className="size-3.5 text-muted" strokeWidth={1.5} /> {seller.location} · {seller.responseTime.toLowerCase()}</p>
              <Button variant="link" className="mt-4" onClick={() => setShowPhone(true)} href={showPhone ? `tel:${seller.phone.replace(/[^\d+]/g, '')}` : undefined}>
                <Phone className="size-3.5" strokeWidth={1.5} /> {showPhone ? seller.phone : 'Show phone number'}
              </Button>
            </div>
          </div>
        </aside>
      </div>

      {similar.length > 0 && (
        <section className="container-x mt-12">
          <SectionHeader eyebrow="You may also like" title="Similar cars" action={<Button to={`/cars?body=${v.body}`} variant="link">More {v.body.toLowerCase()}s</Button>} />
          <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">{similar.map((c) => <CarCard key={c.id} car={c} />)}</div>
        </section>
      )}

      <BuyModal car={v} open={modal === 'buy'} onClose={() => setModal(null)} />
      <OfferModal car={v} open={modal === 'offer'} onClose={() => setModal(null)} />
      <ContactSellerModal car={v} seller={seller} open={modal === 'contact'} onClose={() => setModal(null)} />
    </div>
  )
}
