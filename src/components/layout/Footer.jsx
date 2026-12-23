import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Logo from './Logo'
import { subscribeNewsletter } from '../../services/api'
import { useToast } from '../../context/ToastContext'
import { rules } from '../../lib/validation'

const COLS = [
  ['Buy', [['The collection', '/cars'], ['Live auctions', '/auctions'], ['Price reductions', '/cars?deals=1'], ['Electric', '/cars?fuel=Electric'], ['Grand tourers', '/cars?body=Coupe&minPrice=150000']]],
  ['Sell', [['List a vehicle', '/sell'], ['Consign to auction', '/contact?topic=auction'], ['Seller dashboard', '/dashboard/listings'], ['Dealer partners', '/contact?topic=dealer']]],
  ['Motora', [['About', '/about'], ['Specialists', '/about#team'], ['Contact', '/contact'], ['Help', '/contact?topic=support']]],
]

