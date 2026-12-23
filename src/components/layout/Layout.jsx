import { useEffect } from 'react'
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import { useAuth } from '../../context/AuthContext'
import { HeroToneProvider } from './HeroTone'

export function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

// Routes whose pages open with a full-bleed hero that runs under the transparent navbar.
const IMMERSIVE = [/^\/$/, /^\/cars\/[^/]+$/, /^\/auctions(\/[^/]+)?$/]

function Main() {
  const { pathname } = useLocation()
  const immersive = IMMERSIVE.some((re) => re.test(pathname))
  return <main id="main" className={immersive ? 'flex-1' : 'flex-1 pt-[72px]'}><Outlet /></main>
}

export default function Layout() {
  return (
    <HeroToneProvider>
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">Skip to content</a>
      <Navbar />
      <Main />
      <Footer />
    </div>
    </HeroToneProvider>
  )
}

