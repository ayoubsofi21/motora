import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import Button from '../../components/ui/Button'
import { Badge } from '../../components/ui/Feedback'
import { DashHeader } from '../../components/dashboard/DashboardLayout'
import { CountdownText } from '../../components/auctions/Countdown'
import { useAuth } from '../../context/AuthContext'
import { useStore } from '../../context/StoreContext'
import { useMyBids } from '../../hooks/useMyBids'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import { getUserListings } from '../../services/api'
import { formatPrice, timeAgo } from '../../lib/format'
import { OrderStatus } from './Orders'

function Panel({ title, to, children }) {
  return (
    <section>
      <div className="flex items-baseline justify-between border-b border-ink/80 pb-3">
        <h2 className="font-display text-[30px] leading-none">{title}</h2>
        <Link to={to} className="text-[11px] font-semibold uppercase tracking-[0.14em] link-u">View all</Link>
      </div>
      {children}
    </section>
  )
}

export default function Overview() {
  useDocumentTitle('Dashboard')
  const { user } = useAuth()
  const { favorites, orders } = useStore()
  const bids = useMyBids()
  const listings = getUserListings().filter((l) => l.ownerId === user.id)
  const activeBids = bids.filter((b) => b.status === 'live')
  const hour = new Date().getHours()

  const stats = [
    ['Active listings', listings.filter((l) => l.status === 'active').length, '/dashboard/listings'],
    ['Orders & offers', orders.length, '/dashboard/orders'],
    ['Active bids', activeBids.length, '/dashboard/bids'],
    ['Saved cars', favorites.length, '/dashboard/favorites'],
  ]

  return (
    <div>
      <DashHeader title={<>Good {hour < 12 ? 'morning' : hour < 18 ? 'afternoon' : 'evening'}, <span className="italic">{user.name.split(' ')[0]}</span>.</>} description="Here's where things stand in your garage." />

      <div className="grid grid-cols-2 border-y border-line xl:grid-cols-4">
        {stats.map(([label, value, to], i) => (
          <Link key={label} to={to} className={`group flex flex-col justify-between gap-6 p-5 transition hover:bg-paper ${i % 2 ? 'border-l border-line' : ''} ${i >= 2 ? 'border-t border-line xl:border-t-0' : ''} ${i === 2 ? 'xl:border-l' : ''}`}>
            <span className="flex items-center justify-between label">{label}<ArrowUpRight className="size-4 opacity-0 transition group-hover:opacity-100" strokeWidth={1.5} /></span>
            <span className="font-display text-[64px] leading-none tabular">{String(value).padStart(2, '0')}</span>
          </Link>
        ))}
      </div>

      <div className="mt-14 grid gap-14 xl:grid-cols-2">
        <Panel title="Your auctions" to="/dashboard/bids">
          {activeBids.length === 0 ? (
            <div className="py-8"><p className="text-[15px] text-muted">You have no active bids.</p><Button to="/auctions" variant="link" className="mt-3">Browse open lots</Button></div>
          ) : (
            <ul className="divide-y divide-line">
              {activeBids.slice(0, 4).map((b) => (
                <li key={b.auction.id}>
                  <Link to={`/auctions/${b.auction.id}`} className="flex items-center gap-4 py-4">
                    <img src={b.auction.thumbs[0]} alt="" className="h-12 w-[72px] object-cover" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-display text-[21px] leading-none">{b.auction.year} {b.auction.make} {b.auction.model}</p>
                      <p className="mt-1 text-[12.5px] text-muted">Closes in <CountdownText target={b.auction.endsAt} /></p>
                    </div>
                    <div className="text-right"><p className="text-[14px] tabular">{formatPrice(b.current)}</p><Badge tone={b.top ? 'success' : 'danger'} className="mt-1">{b.top ? 'Leading' : 'Outbid'}</Badge></div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Panel>

        <Panel title="Recent orders" to="/dashboard/orders">
          {orders.length === 0 ? (
            <div className="py-8"><p className="text-[15px] text-muted">No orders or offers yet.</p><Button to="/cars" variant="link" className="mt-3">Explore the collection</Button></div>
          ) : (
            <ul className="divide-y divide-line">
              {orders.slice(0, 4).map((o) => (
                <li key={o.id} className="flex items-center gap-4 py-4">
                  <img src={o.image} alt="" className="h-12 w-[72px] object-cover" />
                  <div className="min-w-0 flex-1"><p className="truncate font-display text-[21px] leading-none">{o.title}</p><p className="mt-1 text-[12.5px] text-muted">{o.type} · {timeAgo(o.createdAt)}</p></div>
                  <OrderStatus status={o.status} />
                </li>
              ))}
            </ul>
          )}
        </Panel>
      </div>
    </div>
  )
}
