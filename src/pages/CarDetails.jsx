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

