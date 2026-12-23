import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Star } from 'lucide-react'
import { cn } from '../../lib/cn'

// Editorial section header: index number, eyebrow, large serif title, hairline under.
export function SectionHeader({ index, eyebrow, title, description, action, className, dark }) {
  return (
    <div className={cn('mb-10 grid gap-6 border-t pt-6 md:grid-cols-12 md:items-end', dark ? 'border-line-dark' : 'border-ink/80', className)}>
      <div className="md:col-span-3">
        <p className={cn('label', dark && 'text-current/60')}>{index && <span className="mr-3 tabular">{index}</span>}{eyebrow}</p>
      </div>
      <div className="md:col-span-6">
        <h2 className="display text-[44px] sm:text-[60px]">{title}</h2>
        {description && <p className={cn('mt-4 max-w-lg text-[15px] leading-relaxed', dark ? 'text-current/65' : 'text-muted')}>{description}</p>}
      </div>
      <div className="md:col-span-3 md:justify-self-end">{action}</div>
    </div>
  )
}

// Underlined text tabs instead of pill segmented controls.
export function Tabs({ options, value, onChange, className }) {
  return (
    <div role="tablist" className={cn('no-scrollbar flex max-w-full gap-7 overflow-x-auto border-b border-line', className)}>
      {options.map((o) => (
        <button
          key={o.value} role="tab" aria-selected={value === o.value} onClick={() => onChange(o.value)}
          className={cn('relative -mb-px flex shrink-0 items-baseline gap-1.5 border-b py-3 text-[14px] transition-colors', value === o.value ? 'border-ink text-ink' : 'border-transparent text-muted hover:text-ink')}
        >
          {o.label}
          {o.count !== undefined && <sup className="text-[10px] tabular">{o.count}</sup>}
        </button>
      ))}
    </div>
  )
}
export const Segmented = Tabs

export function Pagination({ page, pages, onChange }) {
  if (pages <= 1) return null
  return (
    <nav aria-label="Pagination" className="mt-14 flex items-center justify-between border-t border-ink/80 pt-5">
      <button className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.14em] disabled:opacity-30" disabled={page === 1} onClick={() => onChange(page - 1)} aria-label="Previous page"><ArrowLeft className="size-4" strokeWidth={1.5} /> Prev</button>
      <div className="flex gap-1">
        {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
          <button key={n} onClick={() => onChange(n)} aria-current={n === page ? 'page' : undefined} className={cn('grid size-9 place-items-center font-display text-xl transition', n === page ? 'text-ink' : 'text-subtle hover:text-ink')}>
            {String(n).padStart(2, '0')}
          </button>
        ))}
      </div>
      <button className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.14em] disabled:opacity-30" disabled={page === pages} onClick={() => onChange(page + 1)} aria-label="Next page">Next <ArrowRight className="size-4" strokeWidth={1.5} /></button>
    </nav>
  )
}

export function Rating({ value, className }) {
  return <span className={cn('inline-flex items-center gap-1 text-[13px]', className)}><Star className="size-3.5 fill-current text-warn" /> {value.toFixed(1)}</span>
}

export function Breadcrumbs({ items, className }) {
  return (
    <nav aria-label="Breadcrumb" className={cn('no-scrollbar flex items-center gap-2 overflow-x-auto text-[11px] font-medium uppercase tracking-[0.14em] whitespace-nowrap text-current/60', className)}>
      {items.map((it, i) => (
        <span key={i} className="flex items-center gap-2">
          {i > 0 && <span aria-hidden>/</span>}
          {it.to ? <Link to={it.to} className="hover:text-current">{it.label}</Link> : <span className="text-current">{it.label}</span>}
        </span>
      ))}
    </nav>
  )
}

// Spec cell: label above value, separated by hairlines in a grid.
export function StatPill({ icon: Icon, label, value, className }) {
  return (
    <div className={cn('border-t border-line py-3', className)}>
      <p className="label flex items-center gap-1.5">{Icon && <Icon className="size-3" strokeWidth={1.5} />}{label}</p>
      <p className="mt-1 truncate text-[15px]">{value}</p>
    </div>
  )
}
