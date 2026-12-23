import { useState } from 'react'
import { Bookmark, Heart, Trash2 } from 'lucide-react'
import Button from '../components/ui/Button'
import { EmptyState, ErrorState } from '../components/ui/Feedback'
import { Breadcrumbs, Tabs } from '../components/ui/Misc'
import CarCard, { CarCardSkeleton } from '../components/cars/CarCard'
import AuctionCard from '../components/auctions/AuctionCard'
import Modal from '../components/ui/Modal'
import { useStore } from '../context/StoreContext'
import { useToast } from '../context/ToastContext'
import { useAsync } from '../hooks/useAsync'
import { useAuctions } from '../hooks/useAuctions'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { getVehiclesByIds } from '../services/api'
import { formatPrice } from '../lib/format'

export function SavedVehicles({ compact }) {
  const { favorites, clearFavorites } = useStore()
  const toast = useToast()
  const [confirm, setConfirm] = useState(false)
  const key = favorites.join(',')
  const { data, loading, error, reload } = useAsync(() => getVehiclesByIds(favorites), [key])
  const cols = compact ? 'sm:grid-cols-2 xl:grid-cols-3' : 'sm:grid-cols-2 lg:grid-cols-3'

  if (!favorites.length)
    return <EmptyState icon={Heart} title="No saved vehicles yet" description="Tap the heart on any listing to save it here. We'll let you know if the price drops." action={<Button to="/cars">Browse cars</Button>} />
  if (error) return <ErrorState error={error} onRetry={reload} />

  // keep showing previous cards while a removal re-fetches
  const items = (data || []).filter((v) => favorites.includes(v.id))
  const total = items.reduce((s, v) => s + v.price, 0)
  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
        <p className="text-[14px] text-muted">{favorites.length} saved {favorites.length === 1 ? 'vehicle' : 'vehicles'}{items.length > 0 && <> · combined value <span className="font-semibold text-ink">{formatPrice(total)}</span></>}</p>
        <Button variant="link" size="sm" className="text-live" onClick={() => setConfirm(true)}><Trash2 className="size-3.5" strokeWidth={1.5} /> Clear all</Button>
      </div>
      <div className={`grid gap-x-6 gap-y-12 ${cols}`}>
        {loading && !data ? Array.from({ length: Math.min(favorites.length, 4) }, (_, i) => <CarCardSkeleton key={i} />) : items.map((c) => <CarCard key={c.id} car={c} />)}
      </div>
      <Modal open={confirm} onClose={() => setConfirm(false)} title="Clear all favorites?" size="sm">
        <p className="text-sm text-muted">This removes all {favorites.length} saved vehicles from your list. This can't be undone.</p>
        <div className="mt-6 grid grid-cols-2 gap-3">
          <Button variant="outline" onClick={() => setConfirm(false)}>Cancel</Button>
          <Button variant="danger" onClick={() => { clearFavorites(); setConfirm(false); toast('Favorites cleared', 'info') }}>Clear all</Button>
        </div>
      </Modal>
    </div>
  )
}

export function WatchedAuctions({ compact }) {
  const { watchlist } = useStore()
  const auctions = useAuctions().filter((a) => watchlist.includes(a.id))
  if (!auctions.length)
    return <EmptyState icon={Bookmark} title="You're not watching any auctions" description="Bookmark a lot to follow its bids and get reminded before it closes." action={<Button to="/auctions">Explore auctions</Button>} />
  return <div className={`grid gap-x-6 gap-y-12 ${compact ? 'sm:grid-cols-2 xl:grid-cols-3' : 'sm:grid-cols-2 lg:grid-cols-3'}`}>{auctions.map((a) => <AuctionCard key={a.id} auction={a} />)}</div>
}

export default function Favorites() {
  useDocumentTitle('Favorites')
  const { favorites, watchlist } = useStore()
  const [tab, setTab] = useState('cars')
  return (
    <div className="container-x pt-10">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Saved' }]} />
      <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-end">
        <h1 className="display text-[72px] sm:text-[112px] lg:col-span-8">Your garage</h1>
        <p className="max-w-sm text-[15px] leading-relaxed text-muted lg:col-span-4 lg:justify-self-end">Cars you've saved and lots you're watching. We'll tell you when a price drops or a lot is about to close.</p>
      </div>
      <Tabs className="mt-8 mb-10" value={tab} onChange={setTab} options={[{ value: 'cars', label: 'Saved cars', count: favorites.length }, { value: 'auctions', label: 'Watched lots', count: watchlist.length }]} />
      {tab === 'cars' ? <SavedVehicles /> : <WatchedAuctions />}
    </div>
  )
}
