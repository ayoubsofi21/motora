import { useNow, splitDuration } from '../../hooks/useNow'
import { cn } from '../../lib/cn'

const pad = (n) => String(Math.max(0, n)).padStart(2, '0')

export function useRemaining(target) {
  const now = useNow()
  return splitDuration(target - now)
}

export function CountdownText({ target, className }) {
  const { d, h, m, s, total } = useRemaining(target)
  if (total <= 0) return <span className={className}>Closed</span>
  return <span className={cn('tabular', className)}>{d > 0 && `${d}d `}{pad(h)}:{pad(m)}:{pad(s)}</span>
}

// Large serif numerals divided by hairlines; inherits colour from its context.
export function CountdownBlocks({ target, className, size = 'md' }) {
  const { d, h, m, s, total } = useRemaining(target)
  const urgent = total > 0 && total < 3_600_000
  const units = [...(d > 0 ? [['Days', d]] : []), ['Hours', h], ['Minutes', m], ['Seconds', s]]
  return (
    <div className={cn('grid', className)} style={{ gridTemplateColumns: `repeat(${units.length}, minmax(0, 1fr))` }}>
      {units.map(([label, v], i) => (
        <div key={label} className={cn('pr-3', i > 0 && 'border-l border-current/20 pl-4')}>
          <span className={cn('block font-display leading-none tabular', size === 'lg' ? 'text-[64px] sm:text-[76px]' : 'text-[44px]', urgent && 'text-live')}>{pad(v)}</span>
          <span className="mt-1 block text-[10.5px] font-medium uppercase tracking-[0.16em] opacity-60">{label}</span>
        </div>
      ))}
    </div>
  )
}
