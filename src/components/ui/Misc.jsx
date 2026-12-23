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

