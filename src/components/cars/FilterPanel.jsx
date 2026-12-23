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

export default function FilterPanel({ filters, onChange, onReset, compactHeader }) {
  const set = (patch) => onChange({ ...filters, ...patch })
  const toggle = (key, val) => set({ [key]: filters[key].includes(val) ? filters[key].filter((x) => x !== val) : [...filters[key], val] })
  const active = countActive(filters)

  return (
    <div>
      <div className="mb-5 flex items-center justify-between">
        <h3 className={compactHeader ? 'text-[13px] text-muted' : 'font-display text-[30px] leading-none'}>{compactHeader ? `${active} active` : 'Refine'} {!compactHeader && active > 0 && <sup className="font-sans text-[11px] text-accent tabular">{active}</sup>}</h3>
        <button onClick={onReset} disabled={!active} className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted hover:text-ink disabled:opacity-40">
          <RotateCcw className="size-3.5" /> Reset
        </button>
      </div>

      <Group title="Brand & model">
        <div className="space-y-2.5">
          <Select aria-label="Brand" value={filters.make} onChange={(e) => set({ make: e.target.value, model: '' })} placeholder="All brands" options={MAKES} />
          <Select aria-label="Model" value={filters.model} onChange={(e) => set({ model: e.target.value })} placeholder={filters.make ? 'All models' : 'Select a brand first'} options={modelsFor(filters.make)} disabled={!filters.make} />
        </div>
      </Group>

      <Group title="Paint">
        <div className="flex flex-wrap gap-2">
          {Object.values(TONES).map((t) => (
            <button key={t.name} type="button" onClick={() => set({ color: filters.color === t.name ? '' : t.name })} aria-pressed={filters.color === t.name} aria-label={`${COLOR_LABEL[t.name]} paint`} title={COLOR_LABEL[t.name]}
              className={cn('size-8 rounded-full ring-offset-2 ring-offset-paper transition', filters.color === t.name ? 'ring-[1.5px] ring-ink' : 'hover:ring-1 hover:ring-ink/30')} style={{ backgroundColor: t.bg }} />
          ))}
        </div>
      </Group>

      <Group title="Price">
        <DualRange
          min={PRICE_BOUNDS[0]} max={PRICE_BOUNDS[1]} step={5000}
          value={[+filters.minPrice || PRICE_BOUNDS[0], +filters.maxPrice || PRICE_BOUNDS[1]]}
          format={compactPrice}
          onChange={([lo, hi]) => set({ minPrice: lo > PRICE_BOUNDS[0] ? lo : '', maxPrice: hi < PRICE_BOUNDS[1] ? hi : '' })}
        />
        <div className="mt-3"><Chip active={filters.deals} onClick={() => set({ deals: !filters.deals })}>Price drops only</Chip></div>
      </Group>

      <Group title="Year">
        <div className="grid grid-cols-2 gap-2.5">
          <Select aria-label="Year from" value={filters.minYear} onChange={(e) => set({ minYear: e.target.value })} placeholder="From" options={YEARS.filter((y) => !filters.maxYear || y <= +filters.maxYear)} />
          <Select aria-label="Year to" value={filters.maxYear} onChange={(e) => set({ maxYear: e.target.value })} placeholder="To" options={YEARS.filter((y) => !filters.minYear || y >= +filters.minYear)} />
        </div>
      </Group>

      <Group title="Mileage">
        <Select aria-label="Maximum mileage" value={filters.maxMileage} onChange={(e) => set({ maxMileage: e.target.value })} placeholder="Any mileage" options={MILEAGES.map((m) => ({ value: m, label: `Under ${formatNumber(m)} mi` }))} />
      </Group>

      {[
        ['Fuel type', 'fuel', FUELS],
        ['Transmission', 'transmission', TRANSMISSIONS],
        ['Condition', 'condition', CONDITIONS],
        ['Body style', 'body', BODIES],
      ].map(([title, key, opts]) => (
        <Group key={key} title={title}>
          <div className="flex flex-wrap gap-2">
            {opts.map((o) => <Chip key={o} active={filters[key].includes(o)} onClick={() => toggle(key, o)}>{o}</Chip>)}
          </div>
        </Group>
      ))}
    </div>
  )
}
