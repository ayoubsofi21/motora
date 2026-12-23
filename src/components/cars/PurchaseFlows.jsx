import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CircleCheck, CreditCard, Landmark, Truck, Warehouse } from 'lucide-react'
import Modal from '../ui/Modal'
import Button from '../ui/Button'
import { Input, Textarea } from '../ui/Field'
import { useAuth } from '../../context/AuthContext'
import { useStore } from '../../context/StoreContext'
import { useToast } from '../../context/ToastContext'
import { formatPrice, carTitle } from '../../lib/format'
import { rules, validate } from '../../lib/validation'
import { cn } from '../../lib/cn'

const wait = (ms) => new Promise((r) => setTimeout(r, ms))
const DELIVERY_FEE = 1290
const DEPOSIT = 1000

