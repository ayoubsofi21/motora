import { Link } from 'react-router-dom'
import { cn } from '../../lib/cn'

export default function Logo({ className, size = 'md' }) {
  return (
    <Link to="/" aria-label="Motora home" className={cn('inline-flex items-baseline gap-1.5 leading-none', className)}>
      <span className={cn('font-display tracking-[-0.02em]', size === 'xl' ? 'text-[22vw] leading-[0.8] lg:text-[19vw]' : 'text-[30px]')}>Motora</span>
      {size !== 'xl' && <span className="hidden text-[9px] font-semibold tracking-[0.2em] uppercase opacity-60 sm:inline">Est. 2019</span>}
    </Link>
  )
}
