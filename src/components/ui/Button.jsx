import { Link } from 'react-router-dom'
import { LoaderCircle } from 'lucide-react'
import { cn } from '../../lib/cn'

// Rectangular, uppercase-tracked buttons — closer to an auction house than an app store.
const VARIANTS = {
  primary: 'bg-ink text-paper hover:bg-espresso disabled:bg-ink/40',
  accent: 'bg-accent text-paper hover:bg-accent-deep disabled:bg-accent/40',
  outline: 'border border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-paper disabled:text-subtle disabled:hover:bg-transparent disabled:hover:text-subtle',
  ghost: 'text-ink hover:bg-ink/5 disabled:text-subtle',
  inverse: 'bg-paper text-ink hover:bg-white',
  glass: 'border border-current/35 text-current hover:bg-paper hover:text-ink hover:border-paper',
  danger: 'bg-live text-paper hover:bg-accent-deep disabled:bg-live/40',
  link: 'text-ink underline decoration-ink/30 underline-offset-[6px] hover:decoration-ink !px-0 !h-auto',
}
const SIZES = {
  sm: 'h-9 px-4 text-[11px] gap-2',
  md: 'h-11 px-6 text-[11.5px] gap-2',
  lg: 'h-[52px] px-8 text-[12px] gap-2.5',
  icon: 'size-11 justify-center',
  iconSm: 'size-9 justify-center',
}

export default function Button({ variant = 'primary', size = 'md', to, href, loading, className, children, disabled, type = 'button', ...props }) {
  const classes = cn(
    'inline-flex shrink-0 items-center justify-center rounded-[2px] font-semibold uppercase tracking-[0.14em] whitespace-nowrap transition-colors duration-300 disabled:cursor-not-allowed',
    VARIANTS[variant], SIZES[size], className,
  )
  const content = (
    <>
      {loading && <LoaderCircle className="size-3.5 animate-spin" />}
      {children}
    </>
  )
  if (to) return <Link to={to} className={classes} {...props}>{content}</Link>
  if (href) return <a href={href} className={classes} {...props}>{content}</a>
  return <button type={type} className={classes} disabled={disabled || loading} {...props}>{content}</button>
}
