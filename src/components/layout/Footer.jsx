import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Logo from './Logo'
import { subscribeNewsletter } from '../../services/api'
import { useToast } from '../../context/ToastContext'
import { rules } from '../../lib/validation'

const COLS = [
  ['Buy', [['The collection', '/cars'], ['Live auctions', '/auctions'], ['Price reductions', '/cars?deals=1'], ['Electric', '/cars?fuel=Electric'], ['Grand tourers', '/cars?body=Coupe&minPrice=150000']]],
  ['Sell', [['List a vehicle', '/sell'], ['Consign to auction', '/contact?topic=auction'], ['Seller dashboard', '/dashboard/listings'], ['Dealer partners', '/contact?topic=dealer']]],
  ['Motora', [['About', '/about'], ['Specialists', '/about#team'], ['Contact', '/contact'], ['Help', '/contact?topic=support']]],
]

export default function Footer() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const toast = useToast()

  const submit = async (e) => {
    e.preventDefault()
    const err = rules.required('Email')(email) || rules.email()(email)
    if (err) return setError(err)
    setBusy(true)
    await subscribeNewsletter(email)
    setBusy(false); setEmail(''); setError('')
    toast('Subscribed — the first letter arrives Friday.')
  }

  return (
    <footer className="mt-32 bg-espresso text-paper">
      <div className="container-x grid grid-cols-1 gap-14 pt-20 pb-16 lg:grid-cols-12">
        <form onSubmit={submit} noValidate className="lg:col-span-5">
          <p className="label text-paper/50">The Friday letter</p>
          <p className="display mt-4 max-w-md text-[40px]">New consignments and auction previews, once a week.</p>
          <div className="mt-8 flex items-center gap-3 border-b border-paper/30 pb-2 focus-within:border-paper">
            <label htmlFor="nl" className="sr-only">Email address</label>
            <input id="nl" value={email} onChange={(e) => { setEmail(e.target.value); setError('') }} placeholder="Email address" className="min-w-0 flex-1 bg-transparent py-2 text-[15px] outline-none placeholder:text-paper/40" />
            <button disabled={busy} className="flex items-center gap-2 text-[11.5px] font-semibold uppercase tracking-[0.14em] disabled:opacity-50">{busy ? 'Joining…' : 'Subscribe'} <ArrowRight className="size-4" strokeWidth={1.5} /></button>
          </div>
          {error && <p className="mt-2 text-[12.5px] text-[#e58c7a]">{error}</p>}
        </form>
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-4 lg:col-span-7 lg:pl-10">
          {COLS.map(([title, links]) => (
            <div key={title}>
              <h4 className="label text-paper/45">{title}</h4>
              <ul className="mt-5 space-y-3">
                {links.map(([label, to]) => <li key={label}><Link to={to} className="text-[14px] text-paper/85 transition hover:text-sand">{label}</Link></li>)}
              </ul>
            </div>
          ))}
          <div>
            <h4 className="label text-paper/45">Showroom</h4>
            <address className="mt-5 space-y-3 text-[14px] not-italic text-paper/85">
              <p>500 Howard Street<br />San Francisco, CA</p>
              <p><a href="tel:+18005550199" className="hover:text-sand">1-800-555-0199</a></p>
              <p>Mon–Sat · 8–8 PT</p>
            </address>
          </div>
        </div>
      </div>
      <div className="container-x overflow-hidden border-t border-paper/12 pt-6 text-sand/90">
        <Logo size="xl" />
      </div>
      <div className="container-x flex flex-col gap-3 border-t border-paper/12 py-6 text-[12px] text-paper/45 sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} Motora Inc. Demonstration marketplace — listings and auctions are simulated.</p>
        <div className="flex gap-6"><Link to="/about" className="hover:text-paper">Privacy</Link><Link to="/about" className="hover:text-paper">Terms</Link><span>USD · English</span></div>
      </div>
    </footer>
  )
}
