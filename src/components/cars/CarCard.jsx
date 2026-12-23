import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import FavoriteButton from './FavoriteButton'
import { Badge, Skeleton } from '../ui/Feedback'
import { formatPrice, shortMileage } from '../../lib/format'
import { cn } from '../../lib/cn'

export function CarBadge({ car }) {
  if (car.originalPrice) return <Badge tone="accent">−{Math.round((1 - car.price / car.originalPrice) * 100)}% reduced</Badge>
  if (car.condition === 'New') return <Badge tone="dark">New</Badge>
  if (car.condition === 'Certified') return <Badge tone="paper">Certified</Badge>
  return null
}

// Editorial listing: photograph on the car's own tone, hairline caption beneath — no card container.
export default function CarCard({ car, layout = 'grid', className }) {
  if (layout === 'list') return <CarRow car={car} className={className} />
  const title = `${car.make} ${car.model}`
  return (
    <Link to={`/cars/${car.id}`} className={cn('group block', className)}>
      <div className="relative aspect-[4/3] overflow-hidden" style={{ backgroundColor: car.tone?.bg }}>
        <img src={car.image} alt={`${car.year} ${title}`} loading="lazy" className="size-full object-cover transition duration-[900ms] ease-out group-hover:scale-[1.035]" />
        <div className="absolute top-3 left-3"><CarBadge car={car} /></div>
        <FavoriteButton id={car.id} label={title} className="absolute top-3 right-3 opacity-90" />
      </div>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="label">{car.year} · {car.trim}</p>
          <h3 className="mt-1.5 truncate text-[27px] leading-none">{title}</h3>
        </div>
        <ArrowUpRight className="mt-1 size-5 shrink-0 text-muted transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" strokeWidth={1.25} />
      </div>
      <div className="mt-4 flex items-end justify-between gap-3 border-t border-line pt-3">
        <p className="text-[13px] text-muted">{shortMileage(car.mileage)} · {car.fuel} · {car.transmission === 'Automatic' ? 'Auto' : 'Manual'}</p>
        <p className="text-right">
          {car.originalPrice && <span className="mr-2 text-[12px] text-subtle line-through tabular">{formatPrice(car.originalPrice)}</span>}
          <span className="text-[17px] font-medium tabular">{formatPrice(car.price)}</span>
        </p>
      </div>
    </Link>
  )
}

function CarRow({ car, className }) {
  const title = `${car.make} ${car.model}`
  return (
    <Link to={`/cars/${car.id}`} className={cn('group grid gap-5 border-t border-line py-5 sm:grid-cols-[260px_1fr_auto] sm:items-center', className)}>
      <div className="relative aspect-[16/10] overflow-hidden" style={{ backgroundColor: car.tone?.bg }}>
        <img src={car.image} alt={`${car.year} ${title}`} loading="lazy" className="size-full object-cover transition duration-700 group-hover:scale-[1.04]" />
        <div className="absolute top-2.5 left-2.5"><CarBadge car={car} /></div>
      </div>
      <div className="min-w-0">
        <p className="label">{car.year} · {car.condition} · {car.location}</p>
        <h3 className="mt-1.5 text-[34px] leading-none">{title} <span className="text-muted italic">{car.trim}</span></h3>
        <p className="mt-3 text-[13px] text-muted">{[shortMileage(car.mileage), car.fuel, car.transmission, car.body, car.horsepower && `${car.horsepower} hp`].filter(Boolean).join('  ·  ')}</p>
      </div>
      <div className="flex items-center justify-between gap-6 sm:flex-col sm:items-end">
        <p className="text-right">
          {car.originalPrice && <span className="block text-[12px] text-subtle line-through tabular">{formatPrice(car.originalPrice)}</span>}
          <span className="text-2xl font-medium tabular">{formatPrice(car.price)}</span>
        </p>
        <FavoriteButton id={car.id} label={title} withText />
      </div>
    </Link>
  )
}

export function CarCardSkeleton({ layout = 'grid' }) {
  if (layout === 'list')
    return (
      <div className="grid gap-5 border-t border-line py-5 sm:grid-cols-[260px_1fr]">
        <Skeleton className="aspect-[16/10]" />
        <div className="space-y-3"><Skeleton className="h-3 w-40" /><Skeleton className="h-8 w-2/3" /><Skeleton className="h-3 w-1/2" /></div>
      </div>
    )
  return (
    <div>
      <Skeleton className="aspect-[4/3]" />
      <Skeleton className="mt-4 h-3 w-1/3" />
      <Skeleton className="mt-2 h-7 w-2/3" />
      <Skeleton className="mt-4 h-4 w-full" />
    </div>
  )
}
