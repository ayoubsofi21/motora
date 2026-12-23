// Live auction store. Holds auctions in memory, persists placed bids and
// extensions to localStorage, and notifies React through useSyncExternalStore.
import { buildAuctions, BIDDERS } from '../data/auctions'
import { storage } from './storage'

const RESET_AFTER = 12 * 3_600_000
const SNIPE_WINDOW = 2 * 60_000

let anchor = storage.get('anchor', 0)
if (!anchor || Date.now() - anchor > RESET_AFTER) {
  anchor = Date.now()
  storage.set('anchor', anchor)
  storage.remove('auctionBids')
  storage.remove('auctionEnds')
}

const extraBids = storage.get('auctionBids', {})
const endOverrides = storage.get('auctionEnds', {})

