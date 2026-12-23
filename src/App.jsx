import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import Layout, { GuestOnly, RequireAuth, ScrollToTop } from './components/layout/Layout'
import DashboardLayout from './components/dashboard/DashboardLayout'
import Home from './pages/Home'

const Marketplace = lazy(() => import('./pages/Marketplace'))
const CarDetails = lazy(() => import('./pages/CarDetails'))
const Auctions = lazy(() => import('./pages/Auctions'))
const AuctionDetails = lazy(() => import('./pages/AuctionDetails'))
const Favorites = lazy(() => import('./pages/Favorites'))
const SellCar = lazy(() => import('./pages/SellCar'))
const About = lazy(() => import('./pages/About'))
const Contact = lazy(() => import('./pages/Contact'))
const NotFound = lazy(() => import('./pages/NotFound'))
const Login = lazy(() => import('./pages/auth/Login'))
const Register = lazy(() => import('./pages/auth/Register'))
const ForgotPassword = lazy(() => import('./pages/auth/ForgotPassword'))
const Overview = lazy(() => import('./pages/dashboard/Overview'))
const Profile = lazy(() => import('./pages/dashboard/Profile'))
const Listings = lazy(() => import('./pages/dashboard/Listings'))
const Orders = lazy(() => import('./pages/dashboard/Orders'))
const Bids = lazy(() => import('./pages/dashboard/Bids'))
const AuctionHistory = lazy(() => import('./pages/dashboard/Bids').then((m) => ({ default: m.AuctionHistory })))
const DashFavorites = lazy(() => import('./pages/dashboard/DashFavorites'))

function PageLoader() {
  return (
    <div className="grid min-h-[60vh] place-items-center" aria-label="Loading">
      <span className="size-8 animate-spin rounded-full border-[3px] border-line border-t-ink" />
    </div>
  )
}

