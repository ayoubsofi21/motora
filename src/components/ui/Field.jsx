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

