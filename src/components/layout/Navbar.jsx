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

export default function Navbar() {
  const { user, logout } = useAuth()
  const { favorites } = useStore()
  const toast = useToast()
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const tone = useHeroToneState()
  const [mobile, setMobile] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [search, setSearch] = useState(false)

  useEffect(() => { setMobile(false); setSearch(false) }, [pathname])
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  useEffect(() => { document.body.style.overflow = mobile || search ? 'hidden' : '' }, [mobile, search])

  const onLogout = () => { logout(); toast('You have been signed out', 'info'); navigate('/') }
  const overlay = tone && !scrolled
  const style = overlay ? { color: tone.fg } : undefined
  const linkCls = ({ isActive }) => cn('relative flex items-center gap-1.5 py-1 text-[13px] transition-opacity after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-current after:transition-transform', isActive ? 'after:scale-x-100' : 'opacity-80 after:scale-x-0 hover:opacity-100 hover:after:scale-x-100')

  return (
    <>
      <header style={style} className={cn('fixed inset-x-0 top-0 z-50 transition-[background-color,color,border-color] duration-500', overlay ? 'border-b border-current/15 bg-transparent' : 'border-b border-line bg-canvas/92 text-ink backdrop-blur-md')}>
        <div className="container-x grid h-[72px] grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 sm:gap-4">
          <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
            {NAV.map((n) => (
              <NavLink key={n.to} to={n.to} className={linkCls}>
                {n.label}
                {n.live && <LiveDot className="text-live" />}
              </NavLink>
            ))}
          </nav>
          <button onClick={() => setMobile(true)} aria-label="Open menu" className="-ml-2 grid size-10 place-items-center lg:hidden"><Menu className="size-5" strokeWidth={1.5} /></button>

          <Logo />

          <div className="flex min-w-0 items-center justify-end gap-0 sm:gap-3">
            <button onClick={() => setSearch(true)} aria-label="Search" className="grid size-10 place-items-center opacity-85 hover:opacity-100"><Search className="size-[18px]" strokeWidth={1.5} /></button>
            <Link to="/favorites" aria-label={`Favorites (${favorites.length})`} className="relative grid size-10 place-items-center opacity-85 hover:opacity-100">
              <Heart className="size-[18px]" strokeWidth={1.5} />
              {favorites.length > 0 && <span className="absolute top-1 right-0.5 grid min-w-4 place-items-center rounded-full bg-accent px-1 text-[9.5px] font-semibold text-paper tabular">{favorites.length}</span>}
            </Link>
            {user ? <UserMenu user={user} onLogout={onLogout} /> : (
              <Link to="/login" className="hidden border border-current/30 px-4 py-2 text-[11px] font-semibold tracking-[0.14em] uppercase transition hover:bg-current/10 sm:block">Sign in</Link>
            )}
          </div>
        </div>
      </header>

      {search && (
        <div className="fixed inset-0 z-[70] animate-[fade-in_0.25s_ease_both] bg-espresso/97 text-paper" role="dialog" aria-modal="true" aria-label="Search">
          <div className="container-x flex h-[72px] items-center justify-between">
            <span className="label text-paper/50">Smart search</span>
            <button onClick={() => setSearch(false)} aria-label="Close search" className="grid size-10 place-items-center"><X className="size-6" strokeWidth={1.25} /></button>
          </div>
          <div className="container-x pt-[12vh]">
            <p className="display mb-8 text-[44px] text-paper/90 sm:text-[64px]">Describe the car you want.</p>
            <SmartSearch autoFocus dark onDone={() => setSearch(false)} />
          </div>
        </div>
      )}

      {mobile && (
        <div className="fixed inset-0 z-[70] flex animate-[fade-in_0.25s_ease_both] flex-col bg-canvas text-ink lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="container-x flex h-[72px] items-center justify-between border-b border-line">
            <Logo />
            <button onClick={() => setMobile(false)} aria-label="Close menu" className="grid size-10 place-items-center"><X className="size-6" strokeWidth={1.25} /></button>
          </div>
          <nav className="container-x flex flex-col pt-6">
            {[...NAV, { to: '/contact', label: 'Contact' }, { to: '/favorites', label: 'Saved' }].map((n, i) => (
              <NavLink key={n.to} to={n.to} className={({ isActive }) => cn('flex items-baseline justify-between border-b border-line py-4 font-display text-[44px] leading-none', isActive && 'italic')}>
                {n.label}
                <span className="font-sans text-[11px] text-muted tabular">{String(i + 1).padStart(2, '0')}</span>
              </NavLink>
            ))}
          </nav>
          <div className="container-x mt-auto grid grid-cols-2 gap-2 pb-8">
            {user ? (
              <>
                <Link to="/dashboard" className="border border-ink py-3.5 text-center text-[11.5px] font-semibold tracking-[0.14em] uppercase">Dashboard</Link>
                <button onClick={onLogout} className="border border-line py-3.5 text-[11.5px] font-semibold tracking-[0.14em] text-live uppercase">Sign out</button>
              </>
            ) : (
              <>
                <Link to="/login" className="border border-ink py-3.5 text-center text-[11.5px] font-semibold tracking-[0.14em] uppercase">Sign in</Link>
                <Link to="/register" className="bg-ink py-3.5 text-center text-[11.5px] font-semibold tracking-[0.14em] text-paper uppercase">Join</Link>
              </>
            )}
          </div>
        </div>
      )}
    </>
  )
}
