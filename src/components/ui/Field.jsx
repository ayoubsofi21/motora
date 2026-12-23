import { forwardRef, useId, useState } from 'react'
import { ChevronDown, Eye, EyeOff } from 'lucide-react'
import { cn } from '../../lib/cn'

const base = 'w-full rounded-[2px] border bg-paper/70 px-4 text-[15px] text-ink placeholder:text-subtle transition-colors outline-none focus:border-ink focus:bg-paper disabled:bg-sunken/60 disabled:text-muted'

function Wrap({ id, label, error, hint, children, className, optional }) {
  return (
    <div className={cn('space-y-2', className)}>
      {label && (
        <label htmlFor={id} className="flex items-center justify-between text-[11px] font-medium uppercase tracking-[0.14em] text-ink-2">
          {label}
          {optional && <span className="normal-case tracking-normal text-subtle">Optional</span>}
        </label>
      )}
      {children}
      {error ? <p id={`${id}-err`} className="text-[12.5px] text-live">{error}</p> : hint ? <p className="text-[12.5px] text-muted">{hint}</p> : null}
    </div>
  )
}

export const Input = forwardRef(function Input({ label, error, hint, icon: Icon, className, inputClassName, optional, type = 'text', ...props }, ref) {
  const id = useId()
  const [show, setShow] = useState(false)
  const isPw = type === 'password'
  return (
    <Wrap id={id} label={label} error={error} hint={hint} className={className} optional={optional}>
      <div className="relative">
        {Icon && <Icon className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-subtle" strokeWidth={1.5} />}
        <input
          ref={ref} id={id} type={isPw && show ? 'text' : type} aria-invalid={!!error} aria-describedby={error ? `${id}-err` : undefined}
          className={cn(base, 'h-12', Icon && 'pl-11', isPw && 'pr-12', error ? 'border-live' : 'border-line', inputClassName)}
          {...props}
        />
        {isPw && (
          <button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? 'Hide password' : 'Show password'} className="absolute top-1/2 right-3 -translate-y-1/2 p-1.5 text-muted hover:text-ink">
            {show ? <EyeOff className="size-4" strokeWidth={1.5} /> : <Eye className="size-4" strokeWidth={1.5} />}
          </button>
        )}
      </div>
    </Wrap>
  )
})

export function Select({ label, error, hint, options, placeholder, className, optional, ...props }) {
  const id = useId()
  return (
    <Wrap id={id} label={label} error={error} hint={hint} className={className} optional={optional}>
      <div className="relative">
        <select id={id} aria-invalid={!!error} className={cn(base, 'h-12 appearance-none pr-10', error ? 'border-live' : 'border-line', !props.value && 'text-subtle')} {...props}>
          {placeholder !== undefined && <option value="">{placeholder}</option>}
          {options.map((o) => {
            const opt = typeof o === 'object' ? o : { value: o, label: o }
            return <option key={opt.value} value={opt.value} className="text-ink">{opt.label}</option>
          })}
        </select>
        <ChevronDown className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-muted" strokeWidth={1.5} />
      </div>
    </Wrap>
  )
}

export function Textarea({ label, error, hint, className, optional, ...props }) {
  const id = useId()
  return (
    <Wrap id={id} label={label} error={error} hint={hint} className={className} optional={optional}>
      <textarea id={id} aria-invalid={!!error} className={cn(base, 'min-h-32 resize-y py-3 leading-relaxed', error ? 'border-live' : 'border-line')} {...props} />
    </Wrap>
  )
}

export function Checkbox({ label, checked, onChange, className, description }) {
  return (
    <label className={cn('flex cursor-pointer items-start gap-3 select-none', className)}>
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="peer sr-only" />
      <span className="mt-0.5 grid size-[18px] shrink-0 place-items-center rounded-[2px] border border-ink/40 bg-paper transition-colors peer-checked:border-ink peer-checked:bg-ink peer-focus-visible:ring-2 peer-focus-visible:ring-ink/30">
        <svg viewBox="0 0 12 12" className={cn('size-3 text-paper transition-opacity', checked ? 'opacity-100' : 'opacity-0')}><path d="M2 6.5 4.8 9 10 3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </span>
      <span className="text-sm text-ink-2">
        {label}
        {description && <span className="block text-[12.5px] text-muted">{description}</span>}
      </span>
    </label>
  )
}

export function Chip({ active, children, onClick, className }) {
  return (
    <button
      type="button" onClick={onClick} aria-pressed={active}
      className={cn('inline-flex h-9 items-center gap-1.5 rounded-[2px] border px-3.5 text-[13px] transition-colors', active ? 'border-ink bg-ink text-paper' : 'border-line text-ink-2 hover:border-ink/50', className)}
    >
      {children}
    </button>
  )
}
