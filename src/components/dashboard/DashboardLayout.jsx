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

export default function DashboardLayout() {
  const { user } = useAuth()
  return (
    <div className="container-x pt-10">
      <div className="flex flex-wrap items-end justify-between gap-6 border-b border-ink/80 pb-6">
        <div className="flex items-center gap-5">
          <Avatar initials={initials(user.name)} size="lg" />
          <div>
            <p className="label">Member since {formatDate(user.memberSince, { month: 'long', year: 'numeric' })}</p>
            <p className="mt-1 font-display text-[40px] leading-none">{user.name}</p>
          </div>
        </div>
        <Button to="/sell" variant="accent"><Plus className="size-3.5" /> List a car</Button>
      </div>
      <div className="grid grid-cols-1 gap-10 pt-10 lg:grid-cols-[220px_1fr] lg:gap-14">
        <aside>
          <nav aria-label="Dashboard" className="no-scrollbar -mx-5 flex gap-6 overflow-x-auto border-b border-line px-5 lg:sticky lg:top-24 lg:mx-0 lg:flex-col lg:gap-0 lg:border-b-0 lg:px-0">
            {LINKS.map(({ to, label, end }, i) => (
              <NavLink key={to} to={to} end={end} className={({ isActive }) => cn('flex shrink-0 items-baseline gap-3 py-3 text-[15px] transition lg:border-b lg:border-line', isActive ? 'text-ink' : 'text-muted hover:text-ink')}>
                {({ isActive }) => (<><span className="hidden text-[11px] tabular lg:inline">{String(i + 1).padStart(2, '0')}</span><span className={cn(isActive && 'font-display text-[22px] italic leading-none')}>{label}</span></>)}
              </NavLink>
            ))}
          </nav>
        </aside>
        <div className="min-w-0"><Outlet /></div>
      </div>
    </div>
  )
}

export function DashHeader({ title, description, action }) {
  return (
    <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="display text-[52px] sm:text-[64px]">{title}</h1>
        {description && <p className="mt-3 text-[15px] text-muted">{description}</p>}
      </div>
      {action}
    </div>
  )
}
