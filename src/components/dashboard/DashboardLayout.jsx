import { NavLink, Outlet } from 'react-router-dom'
import { Plus } from 'lucide-react'
import Button from '../ui/Button'
import { Avatar } from '../ui/Feedback'
import { useAuth } from '../../context/AuthContext'
import { initials } from '../layout/Navbar'
import { formatDate } from '../../lib/format'
import { cn } from '../../lib/cn'

const LINKS = [
  { to: '/dashboard', label: 'Overview', end: true },
  { to: '/dashboard/listings', label: 'My listings' },
  { to: '/dashboard/orders', label: 'Orders & offers' },
  { to: '/dashboard/bids', label: 'Active bids' },
  { to: '/dashboard/history', label: 'Auction history' },
  { to: '/dashboard/favorites', label: 'Saved' },
  { to: '/dashboard/profile', label: 'Settings' },
]

