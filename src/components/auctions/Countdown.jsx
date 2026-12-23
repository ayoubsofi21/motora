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

