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

