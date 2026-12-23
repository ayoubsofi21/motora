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

