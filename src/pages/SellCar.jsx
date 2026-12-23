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

