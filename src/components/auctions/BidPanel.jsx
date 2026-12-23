import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { BadgeCheck, Bell, CircleAlert, Gavel, ShieldCheck, Trophy } from 'lucide-react'
import Button from '../ui/Button'
import Modal from '../ui/Modal'
import { CountdownBlocks } from './Countdown'
import { WatchButton } from './AuctionCard'
import { useNow } from '../../hooks/useNow'
import { useAuth } from '../../context/AuthContext'
import { useStore } from '../../context/StoreContext'
import { useToast } from '../../context/ToastContext'
import { auctionStatus, currentBid, minNextBid, placeBid, reserveMet } from '../../services/auctionStore'
import { formatPrice } from '../../lib/format'
import { cn } from '../../lib/cn'

export const buyerPremium = (amount) => Math.min(Math.round(amount * 0.045), 7500)

export default function BidPanel({ auction: a, className }) {
  const now = useNow()
  const { user } = useAuth()
  const { isWatching, toggleWatch } = useStore()
  const toast = useToast()
  const navigate = useNavigate()
  const location = useLocation()
  const status = auctionStatus(a, now)
  const min = minNextBid(a)
  const [amount, setAmount] = useState('')
  const [error, setError] = useState('')
  const [confirm, setConfirm] = useState(null)
  const [busy, setBusy] = useState(false)

  const top = a.bids[0]
  // flash the price only when a new bid arrives, not on first render
  const lastTop = useRef(top?.id)
  const [flash, setFlash] = useState(0)
  useEffect(() => {
    if (top?.id !== lastTop.current) { lastTop.current = top?.id; setFlash((n) => n + 1) }
  }, [top?.id])
  const iAmTop = user && top?.userId === user.id
  const iBid = user && a.bids.some((b) => b.userId === user.id)

  const requestBid = (value) => {
    if (!user) {
      toast('Sign in to place a bid', 'info')
      navigate('/login', { state: { from: location.pathname } })
      return
    }
    const n = Math.round(Number(String(value).replace(/[^\d.]/g, '')))
    if (!n) return setError('Enter a bid amount')
    if (n < min) return setError(`Your bid must be at least ${formatPrice(min)}`)
    if (n > currentBid(a) * 3) return setError('That bid looks unusually high — please double-check the amount')
    setError('')
    setConfirm(n)
  }

  const submit = async () => {
    setBusy(true)
    try {
      await placeBid(a.id, confirm, user)
      toast(`Bid of ${formatPrice(confirm)} placed — you're the highest bidder`)
      setAmount('')
      setConfirm(null)
    } catch (e) {
      setError(e.message)
      setConfirm(null)
      toast(e.message, 'error')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className={cn('bg-paper p-6 text-ink sm:p-8', className)}>
      <div className="flex items-center justify-between border-b border-line pb-4">
        <p className="label">{status === 'upcoming' ? 'Bidding opens in' : status === 'live' ? 'Time remaining' : 'Auction closed'}</p>
        <WatchButton id={a.id} label />
      </div>

      {status !== 'ended' ? (
        <CountdownBlocks target={status === 'upcoming' ? a.startsAt : a.endsAt} className="mt-5" />
      ) : (
        <div className="mt-5 text-[15px] text-ink-2">
          Ended {new Date(a.endsAt).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}
        </div>
      )}

      <div className="mt-7 flex items-end justify-between gap-4 border-t border-line pt-5">
        <div>
          <p className="label">{status === 'upcoming' ? 'Starting bid' : status === 'ended' ? (reserveMet(a) ? 'Winning bid' : 'High bid') : 'Current bid'}</p>
          <p key={flash} className={cn('mt-1 rounded-[2px]', flash > 0 && 'animate-flash')}><span className="font-display text-[54px] leading-none tabular">{formatPrice(currentBid(a))}</span></p>
        </div>
        <div className="text-right text-[13px]">
          <p className="text-muted tabular">{a.bids.length} bids</p>
          <p className={cn('mt-1 font-medium', reserveMet(a) ? 'text-success' : 'text-warn')}>{reserveMet(a) ? 'Reserve met' : 'Reserve not met'}</p>
        </div>
      </div>

      {user && status !== 'upcoming' && iBid && (
        <div className={cn('mt-5 flex items-center gap-2.5 border-l-2 px-4 py-2.5 text-[13px]', iAmTop ? 'border-success bg-success/8 text-success' : 'border-live bg-live/8 text-live')}>
          {iAmTop ? (status === 'ended' ? <Trophy className="size-4" /> : <BadgeCheck className="size-4" />) : <CircleAlert className="size-4" />}
          {iAmTop ? (status === 'ended' ? 'You won this auction! Our team will contact you within 24h.' : "You're the highest bidder") : status === 'ended' ? 'You were outbid on this lot' : "You've been outbid — raise your bid to stay in"}
        </div>
      )}

      {status === 'live' && (
        <div className="mt-6 space-y-3">
          <div className="grid grid-cols-3 gap-2">
            {[1, 2, 5].map((k) => {
              const v = min + a.increment * (k - 1)
              return (
                <button key={k} onClick={() => requestBid(v)} className="border border-line py-2.5 text-[13px] font-medium transition hover:border-ink hover:bg-ink hover:text-paper tabular">
                  {formatPrice(v)}
                </button>
              )
            })}
          </div>
          <form onSubmit={(e) => { e.preventDefault(); requestBid(amount) }} className="space-y-2">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <span className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-muted">$</span>
                <input
                  value={amount} inputMode="numeric" aria-label="Your bid" aria-invalid={!!error}
                  onChange={(e) => { setAmount(e.target.value.replace(/[^\d]/g, '')); setError('') }}
                  placeholder={min.toLocaleString()}
                  className={cn('h-[52px] w-full rounded-[2px] border bg-canvas/40 pr-4 pl-8 text-[16px] outline-none tabular focus:border-ink', error ? 'border-live' : 'border-line')}
                />
              </div>
              <Button type="submit" variant="accent" size="lg"><Gavel className="size-4" strokeWidth={1.5} /> Place bid</Button>
            </div>
            {error ? <p className="text-[12.5px] text-live">{error}</p> : <p className="text-[12.5px] text-muted">Minimum bid {formatPrice(min)} · increments of {formatPrice(a.increment)}</p>}
          </form>
        </div>
      )}

      {status === 'upcoming' && (
        <Button className="mt-6 w-full" size="lg" variant={isWatching(a.id) ? 'outline' : 'primary'} onClick={() => { toggleWatch(a.id); toast(isWatching(a.id) ? 'Reminder removed' : "We'll remind you when bidding opens", isWatching(a.id) ? 'info' : 'success') }}>
          <Bell className="size-4" /> {isWatching(a.id) ? 'Reminder set' : 'Remind me when it opens'}
        </Button>
      )}

      <div className="mt-7 flex items-start gap-3 border-t border-line pt-5 text-[12.5px] leading-relaxed text-muted">
        <ShieldCheck className="mt-0.5 size-4 shrink-0 text-ink" strokeWidth={1.5} />
        <p>Payments are held in escrow until you accept delivery. A 4.5% buyer premium (max $7,500) applies to winning bids. Bids in the last 2 minutes extend the auction.</p>
      </div>

      <Modal open={!!confirm} onClose={() => !busy && setConfirm(null)} title="Confirm your bid" size="sm">
        {confirm && (
          <div>
            <p className="text-sm text-muted">{a.title} · Lot #{a.lot}</p>
            <dl className="mt-5 space-y-3 border-y border-line py-5 text-sm">
              <div className="flex justify-between"><dt className="text-muted">Your bid</dt><dd className="font-semibold tabular">{formatPrice(confirm)}</dd></div>
              <div className="flex justify-between"><dt className="text-muted">Buyer premium (4.5%)</dt><dd className="tabular">{formatPrice(buyerPremium(confirm))}</dd></div>
              <div className="flex justify-between border-t border-line pt-3"><dt className="font-semibold">Total if you win</dt><dd className="font-display text-2xl tabular">{formatPrice(confirm + buyerPremium(confirm))}</dd></div>
            </dl>
            <p className="mt-4 text-[12.5px] text-muted">Bids are binding. By confirming you agree to complete the purchase if yours is the winning bid.</p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <Button variant="outline" onClick={() => setConfirm(null)} disabled={busy}>Cancel</Button>
              <Button variant="accent" onClick={submit} loading={busy}>Confirm bid</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
