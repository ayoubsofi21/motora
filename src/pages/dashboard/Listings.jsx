import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CarFront, Eye, Pause, Play, Plus, Trash2, BadgeCheck } from 'lucide-react'
import Button from '../../components/ui/Button'
import Modal from '../../components/ui/Modal'
import { Badge, EmptyState } from '../../components/ui/Feedback'
import { DashHeader } from '../../components/dashboard/DashboardLayout'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import { deleteListing, getUserListings, updateListingStatus } from '../../services/api'
import { carTitle, formatDate, formatMileage, formatPrice } from '../../lib/format'

const TONE = { active: 'success', paused: 'warn', sold: 'dark' }

export default function Listings() {
  useDocumentTitle('My listings')
  const { user } = useAuth()
  const toast = useToast()
  const [listings, setListings] = useState(() => getUserListings().filter((l) => l.ownerId === user.id))
  const [busy, setBusy] = useState(null)
  const [deleting, setDeleting] = useState(null)
  const refresh = () => setListings(getUserListings().filter((l) => l.ownerId === user.id))

  const setStatus = async (l, status) => {
    setBusy(l.id)
    await updateListingStatus(l.id, status)
    refresh()
    setBusy(null)
    toast(status === 'active' ? 'Listing is live again' : status === 'paused' ? 'Listing paused — hidden from search' : 'Marked as sold. Congratulations!')
  }
  const remove = async () => {
    setBusy(deleting.id)
    await deleteListing(deleting.id)
    refresh()
    setBusy(null)
    setDeleting(null)
    toast('Listing deleted', 'info')
  }

  return (
    <div>
      <DashHeader title="My listings" description="Manage the vehicles you're selling on Motora." action={<Button to="/sell" variant="accent" size="sm"><Plus className="size-4" /> New listing</Button>} />
      {listings.length === 0 ? (
        <EmptyState icon={CarFront} title="You haven't listed a car yet" description="Create a listing in about five minutes. Add photos, set your price and start receiving offers." action={<Button to="/sell">List your first car</Button>} />
      ) : (
        <div className="border-b border-line">
          {listings.map((l) => (
            <div key={l.id} className="flex flex-col gap-5 border-t border-line py-5 md:flex-row md:items-center">
              <img src={l.image} alt="" className="h-40 w-full object-cover md:h-24 md:w-36" />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2"><p className="font-display text-[24px] leading-none">{carTitle(l)} <span className="italic text-muted">{l.trim}</span></p><Badge tone={TONE[l.status]}>{l.status[0].toUpperCase() + l.status.slice(1)}</Badge></div>
                <p className="mt-1 text-[13px] text-muted">{formatMileage(l.mileage)} · {l.fuel} · {l.transmission} · listed {formatDate(l.listedAt)}</p>
                <p className="mt-2 font-display text-[28px] leading-none tabular">{formatPrice(l.price)}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {l.status === 'active' && <Button to={`/cars/${l.id}`} size="sm" variant="outline"><Eye className="size-3.5" /> View</Button>}
                {l.status !== 'sold' && (
                  <Button size="sm" variant="outline" loading={busy === l.id} onClick={() => setStatus(l, l.status === 'active' ? 'paused' : 'active')}>
                    {l.status === 'active' ? <><Pause className="size-3.5" /> Pause</> : <><Play className="size-3.5" /> Activate</>}
                  </Button>
                )}
                {l.status !== 'sold' && <Button size="sm" variant="outline" onClick={() => setStatus(l, 'sold')}><BadgeCheck className="size-3.5" /> Mark sold</Button>}
                <Button size="iconSm" variant="ghost" className="text-live" aria-label="Delete listing" onClick={() => setDeleting(l)}><Trash2 className="size-4" /></Button>
              </div>
            </div>
          ))}
          <p className="pt-2 text-center text-[12.5px] text-muted">Active listings appear in <Link to="/cars?sort=newest" className="font-semibold underline">the marketplace</Link> immediately.</p>
        </div>
      )}
      <Modal open={!!deleting} onClose={() => setDeleting(null)} title="Delete this listing?" size="sm">
        <p className="text-sm text-muted">{deleting && carTitle(deleting)} will be removed permanently, including its photos.</p>
        <div className="mt-6 grid grid-cols-2 gap-3">
          <Button variant="outline" onClick={() => setDeleting(null)}>Cancel</Button>
          <Button variant="danger" loading={busy === deleting?.id} onClick={remove}>Delete</Button>
        </div>
      </Modal>
    </div>
  )
}
