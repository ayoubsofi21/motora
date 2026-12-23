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

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="cars" element={<Marketplace />} />
            <Route path="cars/:id" element={<CarDetails />} />
            <Route path="auctions" element={<Auctions />} />
            <Route path="auctions/:id" element={<AuctionDetails />} />
            <Route path="favorites" element={<Favorites />} />
            <Route path="sell" element={<RequireAuth><SellCar /></RequireAuth>} />
            <Route path="about" element={<About />} />
            <Route path="contact" element={<Contact />} />
            <Route path="dashboard" element={<RequireAuth><DashboardLayout /></RequireAuth>}>
              <Route index element={<Overview />} />
              <Route path="profile" element={<Profile />} />
              <Route path="listings" element={<Listings />} />
              <Route path="orders" element={<Orders />} />
              <Route path="bids" element={<Bids />} />
              <Route path="history" element={<AuctionHistory />} />
              <Route path="favorites" element={<DashFavorites />} />
            </Route>
            <Route path="*" element={<NotFound />} />
          </Route>
          <Route path="login" element={<GuestOnly><Login /></GuestOnly>} />
          <Route path="register" element={<GuestOnly><Register /></GuestOnly>} />
          <Route path="forgot-password" element={<GuestOnly><ForgotPassword /></GuestOnly>} />
        </Routes>
      </Suspense>
    </>
  )
}
