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

export default function Marketplace() {
  useDocumentTitle('Browse cars')
  const [params, setParams] = useSearchParams()
  const filters = useMemo(() => parse(params), [params])
  const q = params.get('q') || ''
  const sort = params.get('sort') || 'featured'
  const page = +params.get('page') || 1
  const [view, setView] = useState(() => localStorage.getItem('motora:view') || 'grid')
  const [drawer, setDrawer] = useState(false)
  const [search, setSearch] = useState(q)

  useEffect(() => setSearch(q), [q])
  useEffect(() => localStorage.setItem('motora:view', view), [view])
  useEffect(() => { document.body.style.overflow = drawer ? 'hidden' : '' }, [drawer])

  // debounce free-text search into the URL
  useEffect(() => {
    if (search === q) return
    // read the live URL (not a captured copy) so a reset made meanwhile is never undone
    const t = setTimeout(() => {
      const p = new URLSearchParams(window.location.search)
      if ((p.get('q') || '') === search.trim()) return
      search.trim() ? p.set('q', search.trim()) : p.delete('q')
      p.delete('page')
      setParams(p)
    }, 350)
    return () => clearTimeout(t)
  }, [search]) // eslint-disable-line react-hooks/exhaustive-deps

  const key = params.toString()
  const { data, loading, error, reload } = useAsync(() => getVehicles({ ...filters, q, sort, page }), [key])

  const update = (next, extra = {}) => setParams(serialize(next, { q, sort, ...extra }))
  const reset = () => { setSearch(''); setParams(new URLSearchParams(sort !== 'featured' ? { sort } : {})) }
  const removeChip = ([k, , v]) => {
    if (k === 'price') return update({ ...filters, minPrice: '', maxPrice: '' })
    if (k === 'year') return update({ ...filters, minYear: '', maxYear: '' })
    if (k === 'make') return update({ ...filters, make: '', model: '' })
    if (ARRAY_KEYS.includes(k)) return update({ ...filters, [k]: filters[k].filter((x) => x !== v) })
    update({ ...filters, [k]: k === 'deals' ? false : '' })
  }

  const chips = activeChips(filters)
  const nActive = countActive(filters)
  const changePage = (p) => { setParams(serialize(filters, { q, sort, page: p })); window.scrollTo({ top: 0, behavior: 'smooth' }) }

  return (
    <div className="container-x pt-10 pb-10">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'The collection' }]} />
      <div className="mt-6 grid gap-6 border-b border-ink/80 pb-8 lg:grid-cols-12 lg:items-end">
        <h1 className="display text-[72px] sm:text-[112px] lg:col-span-8">The collection<sup aria-live="polite" className="ml-2 align-top font-sans text-[14px] tracking-normal text-muted tabular">{loading ? '—' : error ? '' : data.total}</sup></h1>
        <p className="max-w-sm text-[15px] leading-relaxed text-muted lg:col-span-4 lg:justify-self-end">Every car below has passed a 150-point inspection and title check. Buy at the listed price, or make an offer.</p>
      </div>

      <div className="grid grid-cols-1 gap-10 pt-8 lg:grid-cols-[260px_1fr] lg:gap-14">
        <aside className="hidden lg:block">
          <div className="pb-8">
            <FilterPanel filters={filters} onChange={(f) => update(f)} onReset={reset} />
          </div>
        </aside>

        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <div className="relative min-w-[220px] flex-1 border-b border-ink/30 focus-within:border-ink">
              <Search className="pointer-events-none absolute top-1/2 left-0 size-4 -translate-y-1/2 text-muted" strokeWidth={1.5} />
              <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search make, model, colour, city" aria-label="Search vehicles" className="h-11 w-full bg-transparent pr-8 pl-7 text-[15px] outline-none placeholder:text-subtle" />
              {search && <button onClick={() => setSearch('')} aria-label="Clear search" className="absolute top-1/2 right-0 -translate-y-1/2 p-1 text-muted hover:text-ink"><X className="size-4" /></button>}
            </div>
            <button className="flex h-11 items-center gap-2 text-[11.5px] font-semibold uppercase tracking-[0.14em] lg:hidden" onClick={() => setDrawer(true)}>
              <SlidersHorizontal className="size-4" strokeWidth={1.5} /> Filters {nActive > 0 && <sup className="text-accent">{nActive}</sup>}
            </button>
            <label className="flex items-center gap-2 text-[13px] text-muted">
              Sort
              <select aria-label="Sort by" value={sort} onChange={(e) => setParams(serialize(filters, { q, sort: e.target.value }))} className="h-11 cursor-pointer bg-transparent pr-1 text-[14px] text-ink outline-none">
                {SORTS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </label>
            <div className="hidden items-center gap-1 sm:flex" role="group" aria-label="Layout">
              {[['grid', LayoutGrid], ['list', List]].map(([v, Icon]) => (
                <button key={v} onClick={() => setView(v)} aria-pressed={view === v} aria-label={`${v} view`} className={cn('grid size-9 place-items-center transition', view === v ? 'text-ink' : 'text-subtle hover:text-ink')}><Icon className="size-4" strokeWidth={1.5} /></button>
              ))}
            </div>
          </div>

          {chips.length > 0 && (
            <div className="mt-5 flex flex-wrap items-center gap-2">
              {chips.map((c) => (
                <button key={c.join()} onClick={() => removeChip(c)} className="inline-flex h-8 items-center gap-1.5 border border-ink/25 pr-2 pl-3 text-[12.5px] hover:border-ink">
                  {c[1]} <X className="size-3.5 text-muted" />
                </button>
              ))}
              <button onClick={reset} className="ml-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted hover:text-ink">Clear all</button>
            </div>
          )}

          <div className="mt-10">
            {error ? (
              <ErrorState title="Couldn't load vehicles" error={error} onRetry={reload} />
            ) : loading ? (
              <div className={cn('grid gap-x-6 gap-y-12', view === 'grid' ? 'sm:grid-cols-2 xl:grid-cols-3' : 'gap-y-0')}>
                {Array.from({ length: 6 }, (_, i) => <CarCardSkeleton key={i} layout={view} />)}
              </div>
            ) : data.items.length === 0 ? (
              <EmptyState icon={SearchX} title="Nothing matches — yet" description="Try widening your price range or removing a filter. New cars arrive every week." action={<Button onClick={reset}>Reset all filters</Button>} />
            ) : (
              <>
                <div className={cn('grid', view === 'grid' ? 'gap-x-6 gap-y-14 sm:grid-cols-2 xl:grid-cols-3' : 'border-b border-line')}>
                  {data.items.map((c) => <CarCard key={c.id} car={c} layout={view} className="animate-fade-up" />)}
                </div>
                <Pagination page={data.page} pages={data.pages} onChange={changePage} />
              </>
            )}
          </div>
        </div>
      </div>

      {drawer && (
        <div className="fixed inset-0 z-[80] lg:hidden" role="dialog" aria-modal="true" aria-label="Filters">
          <div className="absolute inset-0 bg-espresso/60" onClick={() => setDrawer(false)} />
          <div className="absolute inset-x-0 bottom-0 flex max-h-[88vh] animate-fade-up flex-col bg-paper">
            <div className="flex items-center justify-between border-b border-line px-6 py-4">
              <span className="font-display text-[30px] leading-none">Refine</span>
              <button onClick={() => setDrawer(false)} aria-label="Close filters" className="p-2"><X className="size-5" strokeWidth={1.5} /></button>
            </div>
            <div className="overflow-y-auto px-6 py-5"><FilterPanel compactHeader filters={filters} onChange={(f) => update(f)} onReset={reset} /></div>
            <div className="border-t border-line p-4">
              <Button className="w-full" size="lg" onClick={() => setDrawer(false)}>{loading ? 'Searching…' : `Show ${data?.total ?? 0} cars`}</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
