import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Check, CircleCheck, Lightbulb, Pencil } from 'lucide-react'
import Button from '../components/ui/Button'
import { Checkbox, Chip, Input, Select, Textarea } from '../components/ui/Field'
import PhotoUploader from '../components/cars/PhotoUploader'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { createListing } from '../services/api'
import { storage } from '../services/storage'
import { BODIES, CONDITIONS, FUELS, MAKES, TRANSMISSIONS, vehicles } from '../data/vehicles'
import { formatMileage, formatPrice } from '../lib/format'
import { rules, validate } from '../lib/validation'
import { cn } from '../lib/cn'

const STEPS = ['Vehicle', 'Details', 'Photos', 'Price', 'Review']
const YEARS = Array.from({ length: 40 }, (_, i) => new Date().getFullYear() + 1 - i)
const FEATURE_OPTIONS = ['Adaptive cruise control', 'Panoramic roof', 'Heated seats', 'Ventilated seats', '360° camera', 'Wireless CarPlay', 'Premium audio', 'Head-up display', 'Sport exhaust', 'Carbon ceramic brakes', 'Tow package', 'Third-row seating', 'Keyless entry', 'Blind-spot monitoring']
const EMPTY = { make: '', model: '', trim: '', year: '', body: '', condition: 'Used', mileage: '', vin: '', fuel: '', transmission: '', drivetrain: '', color: '', engine: '', horsepower: '', acceleration: '', owners: '1', accidentFree: true, features: [], images: [], price: '', location: '', phone: '', description: '' }

const SCHEMAS = [
  {
    make: [rules.required('Make')], model: [rules.required('Model')], year: [rules.required('Year')], body: [rules.required('Body style')], condition: [rules.required('Condition')],
    mileage: [rules.required('Mileage'), rules.number('Mileage', { min: 0, max: 999999 })],
    vin: [(v) => (v && !/^[A-HJ-NPR-Z0-9]{17}$/i.test(v) ? 'A VIN has 17 characters (no I, O or Q)' : '')],
  },
  {
    fuel: [rules.required('Fuel type')], transmission: [rules.required('Transmission')], drivetrain: [rules.required('Drivetrain')], color: [rules.required('Exterior color')],
    horsepower: [rules.number('Horsepower', { min: 40, max: 2000 })], acceleration: [rules.number('0–60 time', { min: 1.5, max: 20 })],
  },
  { images: [(v) => (v.length < 2 ? 'Add at least 2 photos — listings with 6+ photos sell 2× faster' : '')] },
  {
    price: [rules.required('Price'), rules.number('Price', { min: 1000, max: 5000000 })], location: [rules.required('Location')], phone: [rules.phone()],
    description: [rules.required('Description'), rules.minLength(60, 'Description')],
  },
  {},
]

function Stepper({ step, onJump }) {
  return (
    <ol className="no-scrollbar flex gap-2 overflow-x-auto">
      {STEPS.map((s, i) => (
        <li key={s} className="flex-1">
          <button type="button" disabled={i > step} onClick={() => onJump(i)} className="w-full min-w-[84px] text-left disabled:cursor-default">
            <span className={cn('block h-px transition-colors', i <= step ? 'bg-ink' : 'bg-line')} />
            <span className={cn('mt-3 flex items-center gap-1.5 text-[13px]', i === step ? 'font-display text-[20px] italic leading-none text-ink' : i < step ? 'text-ink' : 'text-subtle')}>
              {i < step ? <Check className="size-3.5" /> : <span className="tabular">{i + 1}.</span>} {s}
            </span>
          </button>
        </li>
      ))}
    </ol>
  )
}

