import { Heart } from 'lucide-react'
import { useStore } from '../../context/StoreContext'
import { useToast } from '../../context/ToastContext'
import { cn } from '../../lib/cn'

export default function FavoriteButton({ id, label, className, withText }) {
  const { isFavorite, toggleFavorite } = useStore()
  const toast = useToast()
  const active = isFavorite(id)

  const onClick = (e) => {
    e.preventDefault()
    e.stopPropagation()
    toggleFavorite(id)
    toast(active ? `Removed ${label || 'vehicle'} from your garage` : `Saved ${label || 'vehicle'} to your garage`, active ? 'info' : 'success')
  }

  if (withText)
    return (
      <button onClick={onClick} aria-pressed={active} className={cn('inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.14em] transition-colors', active ? 'text-accent' : 'hover:text-accent', className)}>
        <Heart className={cn('size-4', active && 'fill-current')} strokeWidth={1.5} /> {active ? 'Saved' : 'Save'}
      </button>
    )

  return (
    <button
      onClick={onClick} aria-pressed={active} aria-label={active ? 'Remove from favorites' : 'Add to favorites'}
      className={cn('grid size-10 place-items-center rounded-full bg-paper/90 backdrop-blur transition hover:bg-paper', active ? 'text-accent' : 'text-ink', className)}
    >
      <Heart className={cn('size-[17px]', active && 'fill-current')} strokeWidth={1.5} />
    </button>
  )
}
