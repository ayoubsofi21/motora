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

