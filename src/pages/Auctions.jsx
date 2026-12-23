import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, SearchX, X } from 'lucide-react'
import Button from '../components/ui/Button'
import { EmptyState, LiveDot } from '../components/ui/Feedback'
import { Breadcrumbs, Tabs } from '../components/ui/Misc'
import { useHeroTone } from '../components/layout/HeroTone'
import { TONES } from '../data/tones'
import AuctionCard, { AuctionCardSkeleton } from '../components/auctions/AuctionCard'
import { useAuctions } from '../hooks/useAuctions'
import { useNow } from '../hooks/useNow'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { auctionStatus, currentBid } from '../services/auctionStore'
import { formatPrice } from '../lib/format'

const SORTS = [
  { value: 'ending', label: 'Ending soonest' },
  { value: 'bids', label: 'Most bids' },
  { value: 'price-desc', label: 'Highest bid' },
  { value: 'price-asc', label: 'Lowest bid' },
]

