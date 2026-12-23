import { useRef, useState } from 'react'
import { ImagePlus, LoaderCircle, Star, Trash2, ArrowLeft, ArrowRight } from 'lucide-react'
import { compressImage } from '../../lib/image'
import { cn } from '../../lib/cn'

export default function PhotoUploader({ photos, onChange, max = 8, error }) {
  const input = useRef(null)
  const [drag, setDrag] = useState(false)
  const [processing, setProcessing] = useState(0)
  const [uploadError, setUploadError] = useState('')

  const add = async (files) => {
    setUploadError('')
    const list = [...files].slice(0, max - photos.length)
    if (files.length > list.length) setUploadError(`You can upload up to ${max} photos.`)
    setProcessing(list.length)
    const out = []
    for (const f of list) {
      try { out.push(await compressImage(f)) } catch (e) { setUploadError(e.message) }
      setProcessing((n) => n - 1)
    }
    onChange([...photos, ...out])
  }

  const move = (i, d) => {
    const next = [...photos]
    ;[next[i], next[i + d]] = [next[i + d], next[i]]
    onChange(next)
  }

  return (
    <div>
      <div
        onDragOver={(e) => { e.preventDefault(); setDrag(true) }}
        onDragLeave={() => setDrag(false)}
        onDrop={(e) => { e.preventDefault(); setDrag(false); add(e.dataTransfer.files) }}
        onClick={() => photos.length < max && input.current.click()}
        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && input.current.click()}
        role="button" tabIndex={0} aria-label="Upload photos"
        className={cn('flex cursor-pointer flex-col items-center border border-dashed px-6 py-14 text-center transition', drag ? 'border-ink bg-paper' : error ? 'border-live/60 bg-live/5' : 'border-ink/30 hover:border-ink hover:bg-paper/50', photos.length >= max && 'cursor-not-allowed opacity-50')}
      >
        <div className="grid size-14 place-items-center rounded-full border border-ink/25">
          {processing > 0 ? <LoaderCircle className="size-5 animate-spin" strokeWidth={1.5} /> : <ImagePlus className="size-5" strokeWidth={1.5} />}
        </div>
        <p className="mt-5 font-display text-[26px] leading-none">{processing > 0 ? `Processing ${processing} photo${processing > 1 ? 's' : ''}…` : 'Drag photos here or click to browse'}</p>
        <p className="mt-1 text-[13px] text-muted">JPG, PNG or WebP · up to {max} photos · the first photo is your cover</p>
        <input ref={input} type="file" accept="image/*" multiple hidden onChange={(e) => { add(e.target.files); e.target.value = '' }} />
      </div>
      {(uploadError || error) && <p className="mt-2 text-[12.5px] font-medium text-live">{uploadError || error}</p>}
      {photos.length > 0 && (
        <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {photos.map((src, i) => (
            <li key={src.slice(-40) + i} className="group relative aspect-[4/3] overflow-hidden bg-sunken">
              <img src={src} alt={`Upload ${i + 1}`} className="size-full object-cover" />
              {i === 0 && <span className="absolute top-2 left-2 inline-flex items-center gap-1 rounded-full bg-accent text-paper px-2 py-0.5 text-[11px] font-semibold"><Star className="size-3 fill-current" /> Cover</span>}
              <div className="absolute inset-x-2 bottom-2 flex justify-between gap-1 opacity-100 transition sm:opacity-0 sm:group-hover:opacity-100">
                <div className="flex gap-1">
                  {i > 0 && <button type="button" onClick={() => move(i, -1)} aria-label="Move left" className="grid size-8 place-items-center rounded-full bg-paper/90 hover:bg-paper"><ArrowLeft className="size-3.5" /></button>}
                  {i < photos.length - 1 && <button type="button" onClick={() => move(i, 1)} aria-label="Move right" className="grid size-8 place-items-center rounded-full bg-paper/90 hover:bg-paper"><ArrowRight className="size-3.5" /></button>}
                </div>
                <button type="button" onClick={() => onChange(photos.filter((_, k) => k !== i))} aria-label="Remove photo" className="grid size-8 place-items-center rounded-full bg-paper/90 text-live hover:bg-paper"><Trash2 className="size-3.5" /></button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
