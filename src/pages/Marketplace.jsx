import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { LayoutGrid, List, Search, SearchX, SlidersHorizontal, X } from 'lucide-react'
import Button from '../components/ui/Button'
import { EmptyState, ErrorState } from '../components/ui/Feedback'
import { Breadcrumbs, Pagination } from '../components/ui/Misc'
import CarCard, { CarCardSkeleton } from '../components/cars/CarCard'
import FilterPanel, { EMPTY_FILTERS, countActive } from '../components/cars/FilterPanel'
import { useAsync } from '../hooks/useAsync'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { getVehicles } from '../services/api'
import { compactPrice, formatNumber } from '../lib/format'
import { cn } from '../lib/cn'
import { COLOR_LABEL } from '../lib/smartSearch'

const ARRAY_KEYS = ['fuel', 'transmission', 'condition', 'body']
const SORTS = [
  { value: 'featured', label: 'Featured' },
  { value: 'newest', label: 'Newest listed' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'year-desc', label: 'Year: newest first' },
  { value: 'mileage-asc', label: 'Mileage: lowest first' },
]

function parse(params) {
  const f = { ...EMPTY_FILTERS }
  for (const k of Object.keys(EMPTY_FILTERS)) {
    const v = params.get(k)
    if (v === null) continue
    if (ARRAY_KEYS.includes(k)) f[k] = v.split(',').filter(Boolean)
    else if (k === 'deals') f.deals = v === '1'
    else f[k] = v
  }
  return f
}

function serialize(filters, extra) {
  const p = new URLSearchParams()
  for (const [k, v] of Object.entries({ ...filters, ...extra })) {
    if (Array.isArray(v)) v.length && p.set(k, v.join(','))
    else if (v === true) p.set(k, '1')
    else if (v && v !== 'featured' && !(k === 'page' && +v === 1)) p.set(k, v)
  }
  return p
}

function activeChips(f) {
  const chips = []
  if (f.make) chips.push(['make', f.make])
  if (f.model) chips.push(['model', f.model])
  if (f.color) chips.push(['color', `${COLOR_LABEL[f.color]} paint`])
  if (f.minPrice || f.maxPrice) chips.push(['price', `${f.minPrice ? compactPrice(+f.minPrice) : '$0'} – ${f.maxPrice ? compactPrice(+f.maxPrice) : 'any'}`])
  if (f.minYear || f.maxYear) chips.push(['year', `${f.minYear || 'Any'} – ${f.maxYear || 'Any'}`])
  if (f.maxMileage) chips.push(['maxMileage', `< ${formatNumber(+f.maxMileage)} mi`])
  ARRAY_KEYS.forEach((k) => f[k].forEach((v) => chips.push([k, v, v])))
  if (f.deals) chips.push(['deals', 'Price drops'])
  return chips
}

