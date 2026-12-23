import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, Search, Sparkles } from 'lucide-react'
import { applyVehicleQuery } from '../services/api'
import { vehicles } from '../data/vehicles'
import { describeFilters, parseQuery, toSearchParams } from '../lib/smartSearch'
import { formatPrice } from '../lib/format'
import { cn } from '../lib/cn'

export const EXAMPLES = ['Red coupe under 300k', 'Electric sedan under 50k', 'Manual Porsche', 'SUV 2022+ low mileage', 'Price drops']

// Natural-language vehicle search with a live interpretation and preview of matches.
export default function SmartSearch({ autoFocus, onDone, dark, className }) {
  const navigate = useNavigate()
  const [text, setText] = useState('')
  const [focus, setFocus] = useState(false)
  const filters = useMemo(() => (text.trim() ? parseQuery(text) : null), [text])
  const matches = useMemo(() => (filters ? applyVehicleQuery(vehicles, filters) : []), [filters])
  const chips = filters ? describeFilters(filters) : []

  const go = (f = filters) => {
    const p = toSearchParams(f || {})
    navigate(`/cars${p.toString() ? `?${p}` : ''}`)
    onDone?.()
  }
  const open = focus && text.trim().length > 0

  return (
    <div className={cn('relative', className)}>
      <form onSubmit={(e) => { e.preventDefault(); go() }} className={cn('flex items-center gap-4 border-b pb-3 transition-colors', dark ? 'border-paper/30 focus-within:border-paper' : 'border-ink/30 focus-within:border-ink')}>
        <Search className="size-6 shrink-0 opacity-60" strokeWidth={1.25} />
        <input
          autoFocus={autoFocus} value={text} onChange={(e) => setText(e.target.value)} onFocus={() => setFocus(true)} onBlur={() => setTimeout(() => setFocus(false), 150)}
          placeholder="Try “manual Porsche under 150k”" aria-label="Search vehicles"
          className="min-w-0 flex-1 bg-transparent font-display text-[30px] leading-tight outline-none placeholder:text-current/35 sm:text-[40px]"
        />
        <button type="submit" aria-label="Show results" className="grid size-12 shrink-0 place-items-center rounded-full border border-current/30 transition hover:bg-current/10"><ArrowRight className="size-5" strokeWidth={1.25} /></button>
      </form>

      {!text && (
        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[13px]">
          <span className="opacity-50">Try:</span>
          {EXAMPLES.map((e) => <button key={e} type="button" onClick={() => setText(e)} className="link-u opacity-80 hover:opacity-100">{e}</button>)}
        </div>
      )}

      {open && (
        <div className="absolute inset-x-0 top-full z-30 mt-3 animate-fade-up bg-paper text-ink shadow-2xl">
          <div className="flex flex-wrap items-center gap-2 border-b border-line px-5 py-3.5">
            <Sparkles className="size-3.5 text-accent" strokeWidth={1.5} />
            <span className="label mr-1">Understood as</span>
            {chips.map((c) => <span key={c} className="bg-sunken px-2 py-1 text-[12px]">{c}</span>)}
          </div>
          {matches.length ? (
            <ul>
              {matches.slice(0, 4).map((v) => (
                <li key={v.id}>
                  <button type="button" onMouseDown={() => { navigate(`/cars/${v.id}`); onDone?.() }} className="flex w-full items-center gap-4 px-5 py-3 text-left hover:bg-sunken/60">
                    <img src={v.thumbs[0]} alt="" className="h-11 w-16 object-cover" />
                    <span className="flex-1"><span className="block font-display text-xl leading-none">{v.make} {v.model}</span><span className="text-[12px] text-muted">{v.year} · {v.trim} · {v.color}</span></span>
                    <span className="text-sm tabular">{formatPrice(v.price)}</span>
                  </button>
                </li>
              ))}
            </ul>
          ) : <p className="px-5 py-5 text-sm text-muted">No exact matches — we'll show the closest results.</p>}
          <button type="button" onMouseDown={() => go()} className="flex w-full items-center justify-between border-t border-line px-5 py-3.5 text-[11.5px] font-semibold uppercase tracking-[0.14em] hover:bg-sunken/60">
            See all {matches.length} results <ArrowRight className="size-4" strokeWidth={1.5} />
          </button>
        </div>
      )}
    </div>
  )
}
