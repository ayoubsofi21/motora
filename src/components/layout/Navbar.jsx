import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { Heart, LogOut, Menu, Search, X } from 'lucide-react'
import Logo from './Logo'
import SmartSearch from '../SmartSearch'
import { Avatar, LiveDot } from '../ui/Feedback'
import { useHeroToneState } from './HeroTone'
import { useAuth } from '../../context/AuthContext'
import { useStore } from '../../context/StoreContext'
import { useToast } from '../../context/ToastContext'
import { cn } from '../../lib/cn'

export const NAV = [
  { to: '/cars', label: 'Buy' },
  { to: '/auctions', label: 'Auctions', live: true },
  { to: '/sell', label: 'Sell' },
  { to: '/about', label: 'About' },
]

export const initials = (name = '') => name.split(' ').map((p) => p[0]).join('').slice(0, 2).toUpperCase()

function UserMenu({ user, onLogout }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const { pathname } = useLocation()
  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    const close = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false)
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [])
  const item = 'block px-5 py-2.5 text-[14px] hover:bg-sunken/70'
  return (
    <div ref={ref} className="relative">
      <button onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-haspopup="menu" aria-label="Account menu" className="flex items-center gap-2.5">
        <Avatar initials={initials(user.name)} size="sm" />
        <span className="hidden text-[13px] lg:block">{user.name.split(' ')[0]}</span>
      </button>
      {open && (
        <div role="menu" className="absolute top-full right-0 mt-4 w-60 animate-fade-up bg-paper py-2 text-ink shadow-2xl">
          <div className="border-b border-line px-5 pt-2 pb-3">
            <p className="font-display text-xl leading-none">{user.name}</p>
            <p className="mt-1 truncate text-[12px] text-muted">{user.email}</p>
          </div>
          <div className="py-2">
            <Link to="/dashboard" className={item} role="menuitem">Dashboard</Link>
            <Link to="/dashboard/bids" className={item} role="menuitem">My bids</Link>
            <Link to="/dashboard/listings" className={item} role="menuitem">My listings</Link>
            <Link to="/dashboard/profile" className={item} role="menuitem">Settings</Link>
          </div>
          <button onClick={onLogout} className="flex w-full items-center gap-2 border-t border-line px-5 pt-3 pb-2 text-[14px] text-live" role="menuitem"><LogOut className="size-3.5" /> Sign out</button>
        </div>
      )}
    </div>
  )
}

