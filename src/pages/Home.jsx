import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import Button from '../components/ui/Button'
import { LiveDot } from '../components/ui/Feedback'
import { SectionHeader } from '../components/ui/Misc'
import SmartSearch from '../components/SmartSearch'
import CarCard from '../components/cars/CarCard'
import AuctionCard, { WatchButton } from '../components/auctions/AuctionCard'
import { CountdownBlocks, CountdownText } from '../components/auctions/Countdown'
import { useHeroTone } from '../components/layout/HeroTone'
import { useAuctions } from '../hooks/useAuctions'
import { useNow } from '../hooks/useNow'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { applyVehicleQuery } from '../services/api'
import { auctionStatus, currentBid } from '../services/auctionStore'
import { vehicles } from '../data/vehicles'
import { BRANDS, TESTIMONIALS } from '../data/content'
import { img } from '../data/images'
import { formatMileage, formatPrice } from '../lib/format'
import { cn } from '../lib/cn'

const HERO_LOTS = ['lot-1043', 'lot-1042', 'lot-1046', 'lot-1045']
const FEATURED_LOTS = ['lot-1044', 'lot-1050', 'lot-1047']
const SLIDE_MS = 8000
const pad = (n) => String(n).padStart(2, '0')

