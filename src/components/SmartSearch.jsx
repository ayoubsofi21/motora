import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, Search, Sparkles } from 'lucide-react'
import { applyVehicleQuery } from '../services/api'
import { vehicles } from '../data/vehicles'
import { describeFilters, parseQuery, toSearchParams } from '../lib/smartSearch'
import { formatPrice } from '../lib/format'
import { cn } from '../lib/cn'

export const EXAMPLES = ['Red coupe under 300k', 'Electric sedan under 50k', 'Manual Porsche', 'SUV 2022+ low mileage', 'Price drops']

