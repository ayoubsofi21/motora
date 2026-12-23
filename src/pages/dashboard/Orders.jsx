import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Package } from 'lucide-react'
import Button from '../../components/ui/Button'
import Modal from '../../components/ui/Modal'
import { Badge, EmptyState } from '../../components/ui/Feedback'
import { Tabs } from '../../components/ui/Misc'
import { DashHeader } from '../../components/dashboard/DashboardLayout'
import { useStore } from '../../context/StoreContext'
import { useToast } from '../../context/ToastContext'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import { formatDate, formatPrice } from '../../lib/format'

export function OrderStatus({ status }) {
  const tone = { Processing: 'warn', Pending: 'neutral', Confirmed: 'success', Cancelled: 'danger' }[status] || 'neutral'
  return <Badge tone={tone}>{status}</Badge>
}

export default function Orders() {
  useDocumentTitle('Orders & offers')
  const { orders, cancelOrder } = useStore()
  const toast = useToast()
  const [filter, setFilter] = useState('all')
  const [cancelling, setCancelling] = useState(null)
  const list = orders.filter((o) => filter === 'all' || (filter === 'purchases' ? o.type === 'Purchase' : o.type === 'Offer'))

  return (
    <div>
      <DashHeader title="Orders & offers" description="Track reservations and offers you've sent to sellers." action={
        <Tabs value={filter} onChange={setFilter} options={[{ value: 'all', label: 'All', count: orders.length }, { value: 'purchases', label: 'Purchases' }, { value: 'offers', label: 'Offers' }]} />
      } />
      {list.length === 0 ? (
        <EmptyState icon={Package} title={orders.length ? 'Nothing in this view' : 'No orders yet'} description="When you reserve a car or send an offer, it will show up here with its status." action={<Button to="/cars">Browse cars</Button>} />
      ) : (
        <div className="border-b border-line">
          {list.map((o) => (
            <div key={o.id} className="flex flex-col gap-5 border-t border-line py-5 sm:flex-row sm:items-center">
              <Link to={`/cars/${o.vehicleId}`} className="shrink-0"><img src={o.image} alt="" className="h-28 w-full object-cover sm:h-20 sm:w-28" /></Link>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2"><Link to={`/cars/${o.vehicleId}`} className="font-display text-[24px] leading-none hover:italic">{o.title}</Link><OrderStatus status={o.status} /></div>
                <p className="mt-1 text-[13px] text-muted">{o.id} · {o.type} · {formatDate(o.createdAt)}</p>
                {o.type === 'Purchase' && <p className="text-[13px] text-muted">{o.delivery} · {o.payment}</p>}
                {o.note && <p className="mt-1 line-clamp-1 font-display text-[16px] italic text-ink-2">“{o.note}”</p>}
              </div>
              <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                <p className="font-display text-[28px] leading-none tabular">{formatPrice(o.amount)}</p>
                {['Processing', 'Pending'].includes(o.status) && <Button size="sm" variant="outline" onClick={() => setCancelling(o)}>{o.type === 'Offer' ? 'Withdraw' : 'Cancel'}</Button>}
              </div>
            </div>
          ))}
        </div>
      )}
      <Modal open={!!cancelling} onClose={() => setCancelling(null)} title={cancelling?.type === 'Offer' ? 'Withdraw this offer?' : 'Cancel this reservation?'} size="sm">
        <p className="text-sm text-muted">{cancelling?.type === 'Offer' ? 'The seller will be notified that your offer was withdrawn.' : 'Your $1,000 deposit will be refunded within 3–5 business days.'}</p>
        <div className="mt-6 grid grid-cols-2 gap-3">
          <Button variant="outline" onClick={() => setCancelling(null)}>Keep it</Button>
          <Button variant="danger" onClick={() => { cancelOrder(cancelling.id); toast(`${cancelling.id} cancelled`, 'info'); setCancelling(null) }}>Confirm</Button>
        </div>
      </Modal>
    </div>
  )
}
