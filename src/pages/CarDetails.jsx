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

