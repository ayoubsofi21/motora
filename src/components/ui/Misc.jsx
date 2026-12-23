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

