import { useCallback, useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react'
import { createPortal } from 'react-dom'
import { cn } from '../../lib/cn'

export default function Gallery({ images, thumbs = images, alt, overlay, tone }) {
  const [index, setIndex] = useState(0)
  const [full, setFull] = useState(false)
  const n = images.length
  const go = useCallback((d) => setIndex((i) => (i + d + n) % n), [n])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
      if (e.key === 'Escape') setFull(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [go])

  useEffect(() => {
    if (!full) return
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [full])

  const arrow = 'absolute top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-paper/90 text-ink backdrop-blur transition hover:bg-paper'

  return (
    <div>
      <div className="group relative aspect-[16/10] overflow-hidden bg-sunken" style={tone ? { backgroundColor: tone.bg } : undefined}>
        {images.map((src, i) => (
          <img key={src + i} src={src} alt={`${alt} — photo ${i + 1}`} className={cn('absolute inset-0 size-full object-cover transition-opacity duration-500', i === index ? 'opacity-100' : 'opacity-0')} loading={i === 0 ? 'eager' : 'lazy'} />
        ))}
        {overlay}
        {n > 1 && (
          <>
            <button onClick={() => go(-1)} aria-label="Previous photo" className={cn(arrow, 'left-4 sm:opacity-0 sm:group-hover:opacity-100')}><ChevronLeft className="size-5" /></button>
            <button onClick={() => go(1)} aria-label="Next photo" className={cn(arrow, 'right-4 sm:opacity-0 sm:group-hover:opacity-100')}><ChevronRight className="size-5" /></button>
          </>
        )}
        <div className="absolute right-4 bottom-4 flex items-center gap-2">
          <span className="bg-espresso/70 px-3 py-1.5 text-[11px] font-medium tracking-[0.14em] text-paper backdrop-blur tabular">{String(index + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}</span>
          <button onClick={() => setFull(true)} aria-label="View fullscreen" className="grid size-8 place-items-center bg-espresso/70 text-paper backdrop-blur hover:bg-espresso"><Expand className="size-4" /></button>
        </div>
      </div>
      {n > 1 && (
        <div className="no-scrollbar mt-2 flex gap-2 overflow-x-auto">
          {thumbs.map((src, i) => (
            <button key={src + i} onClick={() => setIndex(i)} aria-label={`Show photo ${i + 1}`} className={cn('relative h-[68px] w-[108px] shrink-0 overflow-hidden transition after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:transition', i === index ? 'after:bg-current' : 'opacity-50 hover:opacity-100')}>
              <img src={src} alt="" className="size-full object-cover" loading="lazy" />
            </button>
          ))}
        </div>
      )}
      {full && createPortal(
        <div className="fixed inset-0 z-[95] flex flex-col bg-espresso/97 p-4" role="dialog" aria-modal="true" aria-label="Photo viewer">
          <div className="flex items-center justify-between text-paper">
            <span className="text-sm text-paper/70 tabular">{index + 1} / {n} · {alt}</span>
            <button onClick={() => setFull(false)} aria-label="Close viewer" className="rounded-full p-2 hover:bg-paper/10"><X className="size-6" /></button>
          </div>
          <div className="relative flex flex-1 items-center justify-center">
            <img src={images[index]} alt={alt} className="max-h-[80vh] max-w-full object-contain" />
            <button onClick={() => go(-1)} aria-label="Previous photo" className={cn(arrow, 'left-2')}><ChevronLeft className="size-5" /></button>
            <button onClick={() => go(1)} aria-label="Next photo" className={cn(arrow, 'right-2')}><ChevronRight className="size-5" /></button>
          </div>
        </div>,
        document.body,
      )}
    </div>
  )
}
