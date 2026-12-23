import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { BadgeCheck, Bell, CircleAlert, Gavel, ShieldCheck, Trophy } from 'lucide-react'
import Button from '../ui/Button'
import Modal from '../ui/Modal'
import { CountdownBlocks } from './Countdown'
import { WatchButton } from './AuctionCard'
import { useNow } from '../../hooks/useNow'
import { useAuth } from '../../context/AuthContext'
import { useStore } from '../../context/StoreContext'
import { useToast } from '../../context/ToastContext'
import { auctionStatus, currentBid, minNextBid, placeBid, reserveMet } from '../../services/auctionStore'
import { formatPrice } from '../../lib/format'
import { cn } from '../../lib/cn'

export const buyerPremium = (amount) => Math.min(Math.round(amount * 0.045), 7500)

