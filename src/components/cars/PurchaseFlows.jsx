import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CircleCheck, CreditCard, Landmark, Truck, Warehouse } from 'lucide-react'
import Modal from '../ui/Modal'
import Button from '../ui/Button'
import { Input, Textarea } from '../ui/Field'
import { useAuth } from '../../context/AuthContext'
import { useStore } from '../../context/StoreContext'
import { useToast } from '../../context/ToastContext'
import { formatPrice, carTitle } from '../../lib/format'
import { rules, validate } from '../../lib/validation'
import { cn } from '../../lib/cn'

const wait = (ms) => new Promise((r) => setTimeout(r, ms))
const DELIVERY_FEE = 1290
const DEPOSIT = 1000

function Option({ active, onClick, icon: Icon, title, desc, right }) {
  return (
    <button type="button" onClick={onClick} aria-pressed={active} className={cn('flex w-full items-center gap-4 border p-4 text-left transition', active ? 'border-ink bg-canvas/60' : 'border-line hover:border-ink/40')}>
      <span className={cn('grid size-10 shrink-0 place-items-center rounded-full border', active ? 'border-ink bg-ink text-paper' : 'border-line')}><Icon className="size-[17px]" strokeWidth={1.5} /></span>
      <span className="flex-1"><span className="block text-[15px]">{title}</span><span className="block text-[12.5px] text-muted">{desc}</span></span>
      {right && <span className="text-sm tabular">{right}</span>}
    </button>
  )
}

export function BuyModal({ car, open, onClose }) {
  const { user } = useAuth()
  const { addOrder } = useStore()
  const toast = useToast()
  const [step, setStep] = useState(0)
  const [delivery, setDelivery] = useState('delivery')
  const [payment, setPayment] = useState('finance')
  const [address, setAddress] = useState(user?.location || '')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [order, setOrder] = useState(null)

  const close = () => { onClose(); setTimeout(() => { setStep(0); setOrder(null); setError('') }, 250) }
  const total = car.price + (delivery === 'delivery' ? DELIVERY_FEE : 0)

  const next = async () => {
    if (step === 0 && delivery === 'delivery' && address.trim().length < 5) return setError('Enter a delivery address or city')
    setError('')
    if (step < 1) return setStep(step + 1)
    setBusy(true)
    await wait(1100)
    const o = { id: `ORD-${Math.floor(100000 + Math.random() * 900000)}`, vehicleId: car.id, title: carTitle(car), image: car.thumbs?.[0] || car.image, type: 'Purchase', amount: total, deposit: DEPOSIT, delivery: delivery === 'delivery' ? `Home delivery · ${address}` : `Pickup · ${car.location}`, payment: payment === 'finance' ? 'Financing' : payment === 'wire' ? 'Bank transfer' : 'Card deposit', status: 'Processing', createdAt: new Date().toISOString() }
    addOrder(o)
    setOrder(o)
    setBusy(false)
    toast('Reservation confirmed — check your dashboard for next steps')
  }

  return (
    <Modal open={open} onClose={close} title={order ? null : 'Reserve this car'} size="md">
      {!user ? (
        <div className="text-center">
          <p className="text-muted">Create a free account or sign in to reserve {carTitle(car)} with a refundable deposit.</p>
          <div className="mt-6 grid grid-cols-2 gap-3">
            <Button to="/register" variant="outline" state={{ from: `/cars/${car.id}` }}>Create account</Button>
            <Button to="/login" state={{ from: `/cars/${car.id}` }}>Sign in</Button>
          </div>
        </div>
      ) : order ? (
        <div className="text-center">
          <CircleCheck className="mx-auto size-8 text-accent" strokeWidth={1.25} />
          <h3 className="display mt-5 text-[48px]">You're reserved.</h3>
          <p className="mt-2 text-sm text-muted">Order {order.id} · {order.title}</p>
          <p className="mx-auto mt-4 max-w-sm text-sm text-ink-2">A Motora advisor will call you within 2 business hours to finalize {order.payment.toLowerCase()} and schedule {delivery === 'delivery' ? 'delivery' : 'pickup'}.</p>
          <div className="mt-7 grid grid-cols-2 gap-3">
            <Button variant="outline" onClick={close}>Keep browsing</Button>
            <Button to="/dashboard/orders">View order</Button>
          </div>
        </div>
      ) : (
        <div>
          <div className="mb-6 flex items-center gap-4 border-y border-line py-3">
            <img src={car.thumbs?.[0] || car.image} alt="" className="h-14 w-20 object-cover" />
            <div className="min-w-0 flex-1"><p className="truncate font-display text-[21px] leading-none">{carTitle(car)}</p><p className="text-[12.5px] text-muted">{car.trim} · {car.location}</p></div>
            <p className="tabular">{formatPrice(car.price)}</p>
          </div>
          <div className="mb-6 flex gap-2">{['Delivery', 'Payment'].map((s, i) => <span key={s} className={cn('flex-1 border-t pt-2 text-[11px] uppercase tracking-[0.14em]', i <= step ? 'border-ink text-ink' : 'border-line text-subtle')}>{String(i + 1).padStart(2, '0')} {s}</span>)}</div>
          {step === 0 ? (
            <div className="space-y-3">
              <p className="font-display text-[24px] leading-none">How would you like to receive it?</p>
              <Option active={delivery === 'delivery'} onClick={() => setDelivery('delivery')} icon={Truck} title="Enclosed home delivery" desc="5–9 business days, fully insured" right={formatPrice(DELIVERY_FEE)} />
              <Option active={delivery === 'pickup'} onClick={() => setDelivery('pickup')} icon={Warehouse} title={`Pick up in ${car.location}`} desc="Ready within 3 business days" right="Free" />
              {delivery === 'delivery' && <Input label="Delivery address" value={address} onChange={(e) => { setAddress(e.target.value); setError('') }} placeholder="Street, city, ZIP" error={error} />}
            </div>
          ) : (
            <div className="space-y-3">
              <p className="font-display text-[24px] leading-none">How will you pay?</p>
              <Option active={payment === 'finance'} onClick={() => setPayment('finance')} icon={Landmark} title="Finance with Motora partners" desc="Pre-qualify with no impact on your credit score" />
              <Option active={payment === 'wire'} onClick={() => setPayment('wire')} icon={Landmark} title="Bank transfer" desc="Wire the balance before delivery" />
              <Option active={payment === 'card'} onClick={() => setPayment('card')} icon={CreditCard} title="Card deposit now" desc="Balance due at handover" />
              <dl className="mt-5 space-y-2 border-y border-line py-4 text-sm">
                <div className="flex justify-between"><dt className="text-muted">Vehicle</dt><dd className="tabular">{formatPrice(car.price)}</dd></div>
                <div className="flex justify-between"><dt className="text-muted">{delivery === 'delivery' ? 'Delivery' : 'Pickup'}</dt><dd className="tabular">{delivery === 'delivery' ? formatPrice(DELIVERY_FEE) : 'Free'}</dd></div>
                <div className="flex justify-between border-t border-line pt-2 font-display text-[22px]"><dt>Total</dt><dd className="tabular">{formatPrice(total)}</dd></div>
                <div className="flex justify-between text-[12.5px] text-muted"><dt>Refundable deposit due today</dt><dd className="tabular">{formatPrice(DEPOSIT)}</dd></div>
              </dl>
            </div>
          )}
          <div className="mt-7 flex gap-3">
            {step > 0 && <Button variant="outline" onClick={() => setStep(step - 1)} disabled={busy}>Back</Button>}
            <Button className="flex-1" onClick={next} loading={busy}>{step === 0 ? 'Continue to payment' : `Reserve for ${formatPrice(DEPOSIT)}`}</Button>
          </div>
        </div>
      )}
    </Modal>
  )
}

export function OfferModal({ car, open, onClose }) {
  const { user } = useAuth()
  const { addOrder } = useStore()
  const toast = useToast()
  const [amount, setAmount] = useState('')
  const [note, setNote] = useState('')
  const [errors, setErrors] = useState({})
  const [busy, setBusy] = useState(false)
  const floor = Math.round(car.price * 0.8)

  const submit = async (e) => {
    e.preventDefault()
    const errs = validate({ amount }, { amount: [rules.required('Offer amount'), rules.number('Offer', { min: floor, max: car.price })] })
    setErrors(errs)
    if (Object.keys(errs).length) return
    setBusy(true)
    await wait(900)
    addOrder({ id: `OFR-${Math.floor(100000 + Math.random() * 900000)}`, vehicleId: car.id, title: carTitle(car), image: car.thumbs?.[0] || car.image, type: 'Offer', amount: +amount, note, delivery: '—', payment: '—', status: 'Pending', createdAt: new Date().toISOString() })
    setBusy(false)
    toast(`Offer of ${formatPrice(+amount)} sent to the seller`)
    setAmount(''); setNote('')
    onClose()
  }

  return (
    <Modal open={open} onClose={onClose} title="Make an offer" size="sm">
      {!user ? (
        <div className="text-center">
          <p className="text-muted">Sign in to send an offer to the seller.</p>
          <Button to="/login" state={{ from: `/cars/${car.id}` }} className="mt-6 w-full">Sign in</Button>
        </div>
      ) : (
        <form onSubmit={submit} noValidate className="space-y-4">
          <p className="text-sm text-muted">Asking price <span className="font-semibold text-ink">{formatPrice(car.price)}</span>. Offers below {formatPrice(floor)} are automatically declined.</p>
          <Input label="Your offer (USD)" inputMode="numeric" value={amount} onChange={(e) => setAmount(e.target.value.replace(/[^\d]/g, ''))} placeholder={String(Math.round(car.price * 0.95))} error={errors.amount} />
          <div className="flex gap-2">
            {[0.9, 0.95, 0.97].map((p) => (
              <button key={p} type="button" onClick={() => setAmount(String(Math.round((car.price * p) / 100) * 100))} className="flex-1 border border-line py-2 text-[12.5px] tabular hover:border-ink">{formatPrice(Math.round((car.price * p) / 100) * 100)}</button>
            ))}
          </div>
          <Textarea label="Message to seller" optional value={note} onChange={(e) => setNote(e.target.value)} placeholder="I can close this week with financing pre-approved…" />
          <Button type="submit" className="w-full" size="lg" loading={busy}>Send offer</Button>
        </form>
      )}
    </Modal>
  )
}

export function ContactSellerModal({ car, seller, open, onClose }) {
  const { user } = useAuth()
  const toast = useToast()
  const [v, setV] = useState({ name: user?.name || '', email: user?.email || '', phone: user?.phone || '', message: `Hi, I'm interested in the ${carTitle(car)}. Is it still available?` })
  const [errors, setErrors] = useState({})
  const [busy, setBusy] = useState(false)
  const set = (k) => (e) => { setV({ ...v, [k]: e.target.value }); setErrors({ ...errors, [k]: '' }) }

  const submit = async (e) => {
    e.preventDefault()
    const errs = validate(v, { name: [rules.required('Name')], email: [rules.required('Email'), rules.email()], phone: [rules.phone()], message: [rules.required('Message'), rules.minLength(10, 'Message')] })
    setErrors(errs)
    if (Object.keys(errs).length) return
    setBusy(true)
    await wait(900)
    setBusy(false)
    toast(`Message sent to ${seller.name}. ${seller.responseTime}.`)
    onClose()
  }

  return (
    <Modal open={open} onClose={onClose} title={`Message ${seller.name}`}>
      <form onSubmit={submit} noValidate className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Input label="Full name" value={v.name} onChange={set('name')} error={errors.name} autoComplete="name" />
          <Input label="Email" type="email" value={v.email} onChange={set('email')} error={errors.email} autoComplete="email" />
        </div>
        <Input label="Phone" optional value={v.phone} onChange={set('phone')} error={errors.phone} autoComplete="tel" />
        <Textarea label="Message" value={v.message} onChange={set('message')} error={errors.message} />
        <p className="text-[12.5px] text-muted">By sending, you agree to share your contact details with this seller. <Link to="/about" className="underline">Privacy</Link></p>
        <Button type="submit" className="w-full" size="lg" loading={busy}>Send message</Button>
      </form>
    </Modal>
  )
}
