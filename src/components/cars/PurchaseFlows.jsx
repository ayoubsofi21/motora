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

function Option({ active, onClick, icon: Icon, title, desc, right }) {
  return (
    <button type="button" onClick={onClick} aria-pressed={active} className={cn('flex w-full items-center gap-4 border p-4 text-left transition', active ? 'border-ink bg-canvas/60' : 'border-line hover:border-ink/40')}>
      <span className={cn('grid size-10 shrink-0 place-items-center rounded-full border', active ? 'border-ink bg-ink text-paper' : 'border-line')}><Icon className="size-[17px]" strokeWidth={1.5} /></span>
      <span className="flex-1"><span className="block text-[15px]">{title}</span><span className="block text-[12.5px] text-muted">{desc}</span></span>
      {right && <span className="text-sm tabular">{right}</span>}
    </button>
  )
}

