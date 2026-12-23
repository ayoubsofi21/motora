import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'
import { cn } from '../../lib/cn'

export default function Modal({ open, onClose, title, children, className, size = 'md' }) {
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = prev }
  }, [open, onClose])

  if (!open) return null
  const widths = { sm: 'max-w-md', md: 'max-w-lg', lg: 'max-w-3xl' }
  return createPortal(
    <div className="fixed inset-0 z-[90] flex items-end justify-center sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-label={title || 'Dialog'}>
      <div className="absolute inset-0 animate-fade-in bg-espresso/60 backdrop-blur-[2px]" onClick={onClose} />
      <div className={cn('relative max-h-[92vh] w-full animate-fade-up overflow-y-auto bg-paper p-6 shadow-2xl sm:rounded-[3px] sm:p-9', widths[size], className)}>
        <div className="mb-6 flex items-start justify-between gap-4">
          {title && <h2 className="text-[32px] leading-none">{title}</h2>}
          <button onClick={onClose} aria-label="Close" className="-mt-1 -mr-2 ml-auto p-2 text-muted hover:text-ink"><X className="size-5" strokeWidth={1.5} /></button>
        </div>
        {children}
      </div>
    </div>,
    document.body,
  )
}
