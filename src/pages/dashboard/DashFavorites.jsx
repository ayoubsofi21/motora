import { DashHeader } from '../../components/dashboard/DashboardLayout'
import { SavedVehicles, WatchedAuctions } from '../Favorites'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'

export default function DashFavorites() {
  useDocumentTitle('Favorites')
  return (
    <div>
      <DashHeader title="Favorites" description="Your saved vehicles and watched auctions." />
      <SavedVehicles compact />
      <h2 className="mt-20 mb-8 border-t border-ink/80 pt-5 font-display text-[36px] leading-none">Watched lots</h2>
      <WatchedAuctions compact />
    </div>
  )
}
