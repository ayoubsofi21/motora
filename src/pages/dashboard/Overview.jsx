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

