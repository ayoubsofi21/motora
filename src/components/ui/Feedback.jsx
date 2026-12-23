import { CircleAlert, RefreshCw } from 'lucide-react'
import Button from './Button'
import { cn } from '../../lib/cn'

export function Skeleton({ className }) {
  return <div className={cn('skeleton', className)} />
}

export function EmptyState({ icon: Icon, title, description, action, className }) {
  return (
    <div className={cn('flex flex-col items-center border-y border-line px-6 py-20 text-center', className)}>
      {Icon && <Icon className="mb-6 size-7 text-muted" strokeWidth={1.25} />}
      <h3 className="text-[34px] leading-tight">{title}</h3>
      {description && <p className="mt-3 max-w-md text-[15px] text-muted">{description}</p>}
      {action && <div className="mt-8">{action}</div>}
    </div>
  )
}

export function ErrorState({ title = 'Something went wrong', error, onRetry, className }) {
  return (
    <div role="alert" className={cn('flex flex-col items-center border-y border-line px-6 py-20 text-center', className)}>
      <CircleAlert className="mb-6 size-7 text-live" strokeWidth={1.25} />
      <h3 className="text-[34px] leading-tight">{title}</h3>
      <p className="mt-3 max-w-md text-[15px] text-muted">{error?.message || 'Please check your connection and try again.'}</p>
      {onRetry && <Button variant="outline" size="sm" className="mt-8" onClick={onRetry}><RefreshCw className="size-3.5" /> Try again</Button>}
    </div>
  )
}

// Small uppercase tags, square-cornered.
export function Badge({ tone = 'neutral', className, children }) {
  const tones = {
    neutral: 'bg-sunken text-ink-2',
    dark: 'bg-ink text-paper',
    paper: 'bg-paper/95 text-ink',
    accent: 'bg-accent text-paper',
    live: 'bg-live text-paper',
    success: 'bg-success/12 text-success',
    warn: 'bg-warn/15 text-warn',
    danger: 'bg-live/12 text-live',
    outline: 'border border-current/40',
  }
  return <span className={cn('inline-flex items-center gap-1.5 rounded-[2px] px-2 py-1 text-[10.5px] font-semibold uppercase tracking-[0.12em]', tones[tone], className)}>{children}</span>
}

export function LiveDot({ className }) {
  return <span className={cn('inline-block size-1.5 animate-pulse-dot rounded-full bg-current', className)} />
}

export function Avatar({ initials, size = 'md', className }) {
  const s = { sm: 'size-8 text-[13px]', md: 'size-11 text-base', lg: 'size-16 text-2xl', xl: 'size-24 text-4xl' }[size]
  return <span className={cn('grid shrink-0 place-items-center rounded-full bg-ink font-display text-sand', s, className)}>{initials}</span>
}
