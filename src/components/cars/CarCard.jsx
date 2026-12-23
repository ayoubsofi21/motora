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

