import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { CircleCheck } from 'lucide-react'
import Button from '../components/ui/Button'
import { Input, Select, Textarea } from '../components/ui/Field'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { submitContact } from '../services/api'
import { rules, validate } from '../lib/validation'
import { img, SCENES } from '../data/images'

const TOPICS = [
  { value: 'buying', label: 'Buying a car' },
  { value: 'selling', label: 'Selling my car' },
  { value: 'auction', label: 'Consigning to auction' },
  { value: 'dealer', label: 'Dealer partnerships' },
  { value: 'support', label: 'Account & support' },
  { value: 'careers', label: 'Careers' },
]

export default function Contact() {
  useDocumentTitle('Contact')
  const { user } = useAuth()
  const toast = useToast()
  const [params] = useSearchParams()
  const initialTopic = TOPICS.some((t) => t.value === params.get('topic')) ? params.get('topic') : ''
  const blank = { name: user?.name || '', email: user?.email || '', phone: user?.phone || '', topic: initialTopic, message: '' }
  const [v, setV] = useState(blank)
  const [errors, setErrors] = useState({})
  const [busy, setBusy] = useState(false)
  const [ticket, setTicket] = useState(null)
  const set = (k) => (e) => { setV({ ...v, [k]: e.target.value }); setErrors({ ...errors, [k]: '' }) }

  const submit = async (e) => {
    e.preventDefault()
    const errs = validate(v, { name: [rules.required('Name')], email: [rules.required('Email'), rules.email()], phone: [rules.phone()], topic: [rules.required('Topic')], message: [rules.required('Message'), rules.minLength(20, 'Message')] })
    setErrors(errs)
    if (Object.keys(errs).length) return
    setBusy(true)
    const res = await submitContact(v)
    setBusy(false)
    setTicket(res.ticket)
    toast('Message sent — we’ll be in touch soon')
  }

  return (
    <div className="container-x pt-10">
      <p className="label">Contact</p>
      <h1 className="display mt-6 max-w-4xl text-[60px] sm:text-[104px]">Talk to a <span className="italic text-muted">car person.</span></h1>
      <div className="mt-16 grid gap-14 border-t border-ink/80 pt-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="max-w-sm text-[15px] leading-relaxed text-muted">Questions about a listing, consigning a collector car or partnering with us? Real specialists answer — not bots.</p>
          <dl className="mt-10">
            {[['Telephone', '1-800-555-0199', 'tel:+18005550199'], ['Email', 'hello@motora.example', 'mailto:hello@motora.example'], ['Showroom', '500 Howard Street, San Francisco'], ['Hours', 'Monday – Saturday, 8am – 8pm PT']].map(([l, val, href]) => (
              <div key={l} className="border-t border-line py-4">
                <dt className="label">{l}</dt>
                <dd className="mt-1 font-display text-[24px] leading-tight">{href ? <a href={href} className="hover:italic">{val}</a> : val}</dd>
              </div>
            ))}
          </dl>
          <img src={img(SCENES.contact, 1000)} alt="" className="mt-6 hidden aspect-[4/3] w-full bg-sunken object-cover lg:block" loading="lazy" />
        </div>

        <div className="lg:col-span-7 lg:col-start-6">
          {ticket ? (
            <div className="py-16">
              <CircleCheck className="size-8 text-accent" strokeWidth={1.25} />
              <h2 className="display mt-6 text-[56px]">Thank you, {v.name.split(' ')[0]}.</h2>
              <p className="mt-4 max-w-md text-[15px] text-muted">Your request <span className="text-ink">{ticket}</span> is with our team. Expect a reply at {v.email} within one business hour.</p>
              <Button variant="outline" className="mt-10" onClick={() => { setTicket(null); setV(blank) }}>Send another message</Button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="space-y-6">
              <h2 className="font-display text-[40px] leading-none">Write to us</h2>
              <div className="grid gap-6 sm:grid-cols-2">
                <Input label="Full name" value={v.name} onChange={set('name')} error={errors.name} autoComplete="name" />
                <Input label="Email" type="email" value={v.email} onChange={set('email')} error={errors.email} autoComplete="email" />
                <Input label="Phone" optional value={v.phone} onChange={set('phone')} error={errors.phone} autoComplete="tel" />
                <Select label="Topic" placeholder="Choose a topic" options={TOPICS} value={v.topic} onChange={set('topic')} error={errors.topic} />
              </div>
              <Textarea label="Message" value={v.message} onChange={set('message')} error={errors.message} placeholder="How can we help?" hint={`${v.message.length} characters`} className="[&_textarea]:min-h-48" />
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
                <p className="text-[12.5px] text-muted">We use your details only to answer this request.</p>
                <Button type="submit" size="lg" loading={busy}>Send message</Button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
