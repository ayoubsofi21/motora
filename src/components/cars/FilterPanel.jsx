import { RotateCcw } from 'lucide-react'
import { Chip, Select } from '../ui/Field'
import { BODIES, CONDITIONS, FUELS, MAKES, PRICE_BOUNDS, TRANSMISSIONS, YEAR_BOUNDS, modelsFor } from '../../data/vehicles'
import { compactPrice, formatNumber } from '../../lib/format'
import { TONES } from '../../data/tones'
import { COLOR_LABEL } from '../../lib/smartSearch'
import { cn } from '../../lib/cn'

const YEARS = Array.from({ length: YEAR_BOUNDS[1] - YEAR_BOUNDS[0] + 1 }, (_, i) => YEAR_BOUNDS[1] - i)
const MILEAGES = [5000, 10000, 25000, 50000, 100000]

function Group({ title, children, right }) {
  return (
    <div className="border-t border-line py-5 first:border-t-0 first:pt-0">
      <div className="mb-3 flex items-center justify-between">
        <h4 className="label text-ink-2">{title}</h4>
        {right}
      </div>
      {children}
    </div>
  )
}

function DualRange({ min, max, step, value, onChange, format }) {
  const [lo, hi] = value
  const pct = (v) => ((v - min) / (max - min)) * 100
  return (
    <div>
      <div className="relative h-6">
        <div className="absolute top-1/2 h-px w-full -translate-y-1/2 bg-line" />
        <div className="absolute top-1/2 h-[2px] -translate-y-1/2 bg-ink" style={{ left: `${pct(lo)}%`, right: `${100 - pct(hi)}%` }} />
        <input aria-label="Minimum" type="range" className="range" min={min} max={max} step={step} value={lo} onChange={(e) => onChange([Math.min(+e.target.value, hi - step), hi])} />
        <input aria-label="Maximum" type="range" className="range" min={min} max={max} step={step} value={hi} onChange={(e) => onChange([lo, Math.max(+e.target.value, lo + step)])} />
      </div>
      <div className="mt-2 flex justify-between text-[13px] text-ink-2 tabular">
        <span>{format(lo)}</span>
        <span>{hi >= max ? `${format(max)}+` : format(hi)}</span>
      </div>
    </div>
  )
}

export const EMPTY_FILTERS = { make: '', model: '', color: '', minPrice: '', maxPrice: '', minYear: '', maxYear: '', maxMileage: '', fuel: [], transmission: [], condition: [], body: [], deals: false }

export function countActive(f) {
  return ['make', 'model', 'color', 'minPrice', 'maxPrice', 'minYear', 'maxYear', 'maxMileage'].filter((k) => f[k]).length +
    ['fuel', 'transmission', 'condition', 'body'].reduce((n, k) => n + (f[k]?.length || 0), 0) + (f.deals ? 1 : 0)
}

