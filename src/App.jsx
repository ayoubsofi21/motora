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
