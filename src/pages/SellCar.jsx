import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Check, CircleCheck, Lightbulb, Pencil } from 'lucide-react'
import Button from '../components/ui/Button'
import { Checkbox, Chip, Input, Select, Textarea } from '../components/ui/Field'
import PhotoUploader from '../components/cars/PhotoUploader'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { createListing } from '../services/api'
import { storage } from '../services/storage'
import { BODIES, CONDITIONS, FUELS, MAKES, TRANSMISSIONS, vehicles } from '../data/vehicles'
import { formatMileage, formatPrice } from '../lib/format'
import { rules, validate } from '../lib/validation'
import { cn } from '../lib/cn'

const STEPS = ['Vehicle', 'Details', 'Photos', 'Price', 'Review']
const YEARS = Array.from({ length: 40 }, (_, i) => new Date().getFullYear() + 1 - i)
const FEATURE_OPTIONS = ['Adaptive cruise control', 'Panoramic roof', 'Heated seats', 'Ventilated seats', '360° camera', 'Wireless CarPlay', 'Premium audio', 'Head-up display', 'Sport exhaust', 'Carbon ceramic brakes', 'Tow package', 'Third-row seating', 'Keyless entry', 'Blind-spot monitoring']
const EMPTY = { make: '', model: '', trim: '', year: '', body: '', condition: 'Used', mileage: '', vin: '', fuel: '', transmission: '', drivetrain: '', color: '', engine: '', horsepower: '', acceleration: '', owners: '1', accidentFree: true, features: [], images: [], price: '', location: '', phone: '', description: '' }

const SCHEMAS = [
  {
    make: [rules.required('Make')], model: [rules.required('Model')], year: [rules.required('Year')], body: [rules.required('Body style')], condition: [rules.required('Condition')],
    mileage: [rules.required('Mileage'), rules.number('Mileage', { min: 0, max: 999999 })],
    vin: [(v) => (v && !/^[A-HJ-NPR-Z0-9]{17}$/i.test(v) ? 'A VIN has 17 characters (no I, O or Q)' : '')],
  },
  {
    fuel: [rules.required('Fuel type')], transmission: [rules.required('Transmission')], drivetrain: [rules.required('Drivetrain')], color: [rules.required('Exterior color')],
    horsepower: [rules.number('Horsepower', { min: 40, max: 2000 })], acceleration: [rules.number('0–60 time', { min: 1.5, max: 20 })],
  },
  { images: [(v) => (v.length < 2 ? 'Add at least 2 photos — listings with 6+ photos sell 2× faster' : '')] },
  {
    price: [rules.required('Price'), rules.number('Price', { min: 1000, max: 5000000 })], location: [rules.required('Location')], phone: [rules.phone()],
    description: [rules.required('Description'), rules.minLength(60, 'Description')],
  },
  {},
]

function Stepper({ step, onJump }) {
  return (
    <ol className="no-scrollbar flex gap-2 overflow-x-auto">
      {STEPS.map((s, i) => (
        <li key={s} className="flex-1">
          <button type="button" disabled={i > step} onClick={() => onJump(i)} className="w-full min-w-[84px] text-left disabled:cursor-default">
            <span className={cn('block h-px transition-colors', i <= step ? 'bg-ink' : 'bg-line')} />
            <span className={cn('mt-3 flex items-center gap-1.5 text-[13px]', i === step ? 'font-display text-[20px] italic leading-none text-ink' : i < step ? 'text-ink' : 'text-subtle')}>
              {i < step ? <Check className="size-3.5" /> : <span className="tabular">{i + 1}.</span>} {s}
            </span>
          </button>
        </li>
      ))}
    </ol>
  )
}

export default function SellCar() {
  useDocumentTitle('Sell your car')
  const { user } = useAuth()
  const toast = useToast()
  const [step, setStep] = useState(0)
  const [v, setV] = useState(() => ({ ...EMPTY, location: user.location || '', phone: user.phone || '', ...storage.get('sellDraft', {}), images: [] }))
  const [errors, setErrors] = useState({})
  const [busy, setBusy] = useState(false)
  const [done, setDone] = useState(null)

  // autosave text fields (photos are too large to keep in a draft)
  useEffect(() => {
    const { images, ...rest } = v
    storage.set('sellDraft', rest)
  }, [v])

  const set = (k, val) => { setV((p) => ({ ...p, [k]: val })); setErrors((e) => ({ ...e, [k]: '' })) }
  const bind = (k) => ({ value: v[k], onChange: (e) => set(k, e.target.value), error: errors[k] })

  const comps = useMemo(() => {
    const byModel = vehicles.filter((x) => x.make === v.make && x.model.toLowerCase() === v.model.trim().toLowerCase())
    return byModel.length ? { list: byModel, label: `${v.make} ${v.model}` } : { list: vehicles.filter((x) => x.make === v.make), label: v.make }
  }, [v.make, v.model])
  const suggested = comps.list.length ? Math.round(comps.list.reduce((s, x) => s + x.price, 0) / comps.list.length / 500) * 500 : null

  const next = () => {
    const errs = validate(v, SCHEMAS[step])
    setErrors(errs)
    if (Object.keys(errs).length) {
      toast('Please fix the highlighted fields', 'error')
      return
    }
    setStep((s) => s + 1)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  const back = () => { setStep((s) => s - 1); window.scrollTo({ top: 0, behavior: 'smooth' }) }

  const publish = async () => {
    for (let i = 0; i < 4; i++) {
      const errs = validate(v, SCHEMAS[i])
      if (Object.keys(errs).length) { setErrors(errs); setStep(i); return }
    }
    setBusy(true)
    try {
      const l = await createListing({ ...v, description: v.description }, user)
      storage.remove('sellDraft')
      setDone(l)
      toast('Your listing is live!')
    } catch (e) {
      toast(e.message, 'error')
    } finally {
      setBusy(false)
    }
  }

  if (done)
    return (
      <div className="container-x pt-10">
        <div className="mx-auto max-w-2xl text-center">
          <CircleCheck className="mx-auto size-8 text-accent" strokeWidth={1.25} />
          <h1 className="display mt-6 text-[56px]">Your {done.make} {done.model} is live.</h1>
          <p className="mt-3 text-muted">Buyers can now find it in the marketplace. We'll notify you about messages and offers.</p>
          <img src={done.image} alt="" className="mt-10 aspect-[16/9] w-full object-cover" />
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <Button to={`/cars/${done.id}`}>View listing</Button>
            <Button to="/dashboard/listings" variant="outline">Manage listings</Button>
          </div>
          <button onClick={() => { setDone(null); setV({ ...EMPTY, location: user.location || '', phone: user.phone || '' }); setStep(0) }} className="mt-6 text-[11.5px] font-semibold uppercase tracking-[0.14em] text-muted hover:text-ink">List another car</button>
        </div>
      </div>
    )

  const ReviewRow = ({ k, val }) => <div className="flex justify-between gap-4 border-b border-line py-2.5 text-sm"><dt className="text-muted">{k}</dt><dd className="text-right font-medium">{val || '—'}</dd></div>

  return (
    <div className="container-x pt-10">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1fr_300px] lg:gap-16">
        <div className="min-w-0">
          <p className="label">Sell with Motora</p>
          <h1 className="display mt-4 text-[64px] sm:text-[96px]">List your car</h1>
          <p className="mt-4 text-[15px] text-muted">About five minutes. Your progress is saved as you go.</p>
          <div className="mt-10"><Stepper step={step} onJump={setStep} /></div>

          <div className="mt-10 border-t border-ink/80 pt-8">
            {step === 0 && (
              <div className="animate-fade-up space-y-5">
                <h2 className="font-display text-[36px] leading-none">Tell us about the vehicle</h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Select label="Make" placeholder="Select make" options={[...MAKES, 'Other']} {...bind('make')} />
                  <Input label="Model" placeholder="e.g. 911, Model 3, RAV4" {...bind('model')} list="model-suggestions" />
                  <datalist id="model-suggestions">{[...new Set(vehicles.filter((x) => x.make === v.make).map((x) => x.model))].map((m) => <option key={m} value={m} />)}</datalist>
                  <Input label="Trim" optional placeholder="e.g. Carrera S" {...bind('trim')} />
                  <Select label="Year" placeholder="Select year" options={YEARS} {...bind('year')} />
                  <Input label="Mileage" inputMode="numeric" placeholder="e.g. 24500" {...bind('mileage')} onChange={(e) => set('mileage', e.target.value.replace(/[^\d]/g, ''))} hint={v.mileage ? formatMileage(+v.mileage) : ''} />
                  <Input label="VIN" optional placeholder="17 characters" maxLength={17} {...bind('vin')} onChange={(e) => set('vin', e.target.value.toUpperCase())} hint="Increases buyer trust — only the last 6 digits are shown" />
                </div>
                <div>
                  <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.14em] text-ink-2">Body style</p>
                  <div className="flex flex-wrap gap-2">{BODIES.map((b) => <Chip key={b} active={v.body === b} onClick={() => set('body', b)}>{b}</Chip>)}</div>
                  {errors.body && <p className="mt-1.5 text-[12.5px] font-medium text-live">{errors.body}</p>}
                </div>
                <div>
                  <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.14em] text-ink-2">Condition</p>
                  <div className="flex flex-wrap gap-2">{CONDITIONS.map((c) => <Chip key={c} active={v.condition === c} onClick={() => set('condition', c)}>{c}</Chip>)}</div>
                </div>
              </div>
            )}

            {step === 1 && (
              <div className="animate-fade-up space-y-5">
                <h2 className="font-display text-[36px] leading-none">Specs & equipment</h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Select label="Fuel type" placeholder="Select fuel" options={FUELS} {...bind('fuel')} />
                  <Select label="Transmission" placeholder="Select transmission" options={TRANSMISSIONS} {...bind('transmission')} />
                  <Select label="Drivetrain" placeholder="Select drivetrain" options={['AWD', 'RWD', 'FWD', '4WD']} {...bind('drivetrain')} />
                  <Input label="Exterior color" placeholder="e.g. Nardo Grey" {...bind('color')} />
                  <Input label="Engine" optional placeholder="e.g. 3.0L Twin-Turbo I6" {...bind('engine')} />
                  <Input label="Horsepower" optional inputMode="numeric" placeholder="e.g. 443" {...bind('horsepower')} />
                  <Input label="0–60 mph (seconds)" optional inputMode="decimal" placeholder="e.g. 3.6" {...bind('acceleration')} />
                  <Select label="Previous owners" options={['1', '2', '3', '4', '5+']} {...bind('owners')} />
                </div>
                <Checkbox checked={v.accidentFree} onChange={(x) => set('accidentFree', x)} label="No accidents or damage history" description="Buyers will see this on your listing; our inspection will verify it" />
                <div>
                  <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.14em] text-ink-2">Features <span className="font-normal text-subtle">· {v.features.length} selected</span></p>
                  <div className="flex flex-wrap gap-2">
                    {FEATURE_OPTIONS.map((f) => <Chip key={f} active={v.features.includes(f)} onClick={() => set('features', v.features.includes(f) ? v.features.filter((x) => x !== f) : [...v.features, f])}>{v.features.includes(f) && <Check className="size-3.5" />}{f}</Chip>)}
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="animate-fade-up">
                <h2 className="font-display text-[36px] leading-none">Add photos</h2>
                <p className="mt-1 mb-5 text-sm text-muted">Shoot in daylight. Include front ¾, rear ¾, both sides, interior, dashboard and odometer.</p>
                <PhotoUploader photos={v.images} onChange={(imgs) => set('images', imgs)} error={errors.images} />
              </div>
            )}

            {step === 3 && (
              <div className="animate-fade-up space-y-5">
                <h2 className="font-display text-[36px] leading-none">Price & description</h2>
                {suggested && (
                  <div className="flex gap-3 border-l-2 border-accent bg-paper px-4 py-3.5 text-sm">
                    <Lightbulb className="size-5 shrink-0 text-accent" strokeWidth={1.5} />
                    <p>Similar {comps.label} listings average <span className="font-semibold">{formatPrice(suggested)}</span> on Motora. <button type="button" onClick={() => set('price', String(suggested))} className="font-semibold underline">Use this price</button></p>
                  </div>
                )}
                <div className="grid gap-4 sm:grid-cols-2">
                  <Input label="Asking price (USD)" inputMode="numeric" placeholder="e.g. 48500" {...bind('price')} onChange={(e) => set('price', e.target.value.replace(/[^\d]/g, ''))} hint={v.price ? formatPrice(+v.price) : ''} />
                  <Input label="Vehicle location" placeholder="City, State" {...bind('location')} />
                  <Input label="Phone for buyers" optional placeholder="+1 (555) 000-0000" {...bind('phone')} className="sm:col-span-2" />
                </div>
                <Textarea label="Description" placeholder="Service history, modifications, why you're selling, anything a buyer should know…" {...bind('description')} hint={`${v.description.length} characters · minimum 60`} />
              </div>
            )}

            {step === 4 && (
              <div className="animate-fade-up">
                <h2 className="font-display text-[36px] leading-none">Review & publish</h2>
                <div className="mt-5 grid gap-6 md:grid-cols-[240px_1fr]">
                  <div>
                    <img src={v.images[0]} alt="Cover" className="aspect-[4/3] w-full object-cover" />
                    <p className="mt-2 text-[12.5px] text-muted">{v.images.length} photos</p>
                  </div>
                  <div>
                    <p className="font-display text-[40px] leading-none">{v.year} {v.make} {v.model} <span className="italic text-muted">{v.trim}</span></p>
                    <p className="mt-3 text-[22px] tabular">{formatPrice(+v.price)}</p>
                    <dl className="mt-4">
                      {[['Mileage', formatMileage(+v.mileage)], ['Body · condition', `${v.body} · ${v.condition}`], ['Powertrain', `${v.fuel} · ${v.transmission} · ${v.drivetrain}`], ['Color', v.color], ['Location', v.location]].map(([k, val]) => <ReviewRow key={k} k={k} val={val} />)}
                    </dl>
                  </div>
                </div>
                <p className="mt-6 line-clamp-3 border-y border-line py-4 font-display text-[19px] italic leading-snug text-ink-2">{v.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {['Vehicle', 'Details', 'Photos', 'Price'].map((s, i) => <Button key={s} size="sm" variant="ghost" onClick={() => setStep(i)}><Pencil className="size-3.5" /> Edit {s.toLowerCase()}</Button>)}
                </div>
              </div>
            )}

            <div className="mt-10 flex items-center justify-between border-t border-line pt-6">
              {step > 0 ? <Button variant="ghost" onClick={back}><ArrowLeft className="size-4" /> Back</Button> : <Link to="/dashboard/listings" className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-muted hover:text-ink">Cancel</Link>}
              {step < STEPS.length - 1 ? <Button onClick={next}>Continue <ArrowRight className="size-4" /></Button> : <Button variant="accent" size="lg" onClick={publish} loading={busy}>Publish listing</Button>}
            </div>
          </div>
        </div>

        <aside className="hidden lg:block">
          <div className="sticky top-24 space-y-10 pt-40">
            <div className="bg-espresso p-7 text-paper">
              <p className="font-display text-[30px] leading-none">Why Motora</p>
              <ul className="mt-6 text-[14px] text-paper/75">
                {['Free to list — 2.5% success fee only when it sells', 'Verified buyers with pre-approved finance', 'Paperwork, escrow and collection handled', 'Move your listing to auction at any time'].map((t) => <li key={t} className="flex gap-3 border-t border-line-dark py-3"><Check className="mt-0.5 size-4 shrink-0 text-sand" strokeWidth={1.5} />{t}</li>)}
              </ul>
            </div>
            <div className="border-t border-ink/80 pt-5 text-sm">
              <p className="font-display text-[24px] leading-none">Rather we did it?</p>
              <p className="mt-2 text-muted">A specialist can photograph and list your car for you.</p>
              <Button to="/contact?topic=selling" variant="link" className="mt-4">Talk to a specialist</Button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}
