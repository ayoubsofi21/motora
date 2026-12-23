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

let auctions = buildAuctions(anchor).map((a) => ({
  ...a,
  endsAt: endOverrides[a.id] ?? a.endsAt,
  bids: [...(extraBids[a.id] || []), ...a.bids].sort((x, y) => y.amount - x.amount),
}))

const listeners = new Set()
const emit = () => listeners.forEach((l) => l())

export const auctionStore = {
  subscribe(fn) {
    listeners.add(fn)
    return () => listeners.delete(fn)
  },
  getSnapshot: () => auctions,
  get: (id) => auctions.find((a) => a.id === id),
}

export const currentBid = (a) => (a.bids[0] ? a.bids[0].amount : a.startingBid)
export const minNextBid = (a) => (a.bids[0] ? a.bids[0].amount + a.increment : a.startingBid)
export const reserveMet = (a) => currentBid(a) >= a.reserve

export function auctionStatus(a, now = Date.now()) {
  if (now < a.startsAt) return 'upcoming'
  if (now >= a.endsAt) return 'ended'
  return 'live'
}

function commit(id, bid) {
  auctions = auctions.map((a) => {
    if (a.id !== id) return a
    let endsAt = a.endsAt
    if (endsAt - bid.at < SNIPE_WINDOW) {
      endsAt = bid.at + SNIPE_WINDOW
      endOverrides[id] = endsAt
      storage.set('auctionEnds', endOverrides)
    }
    return { ...a, endsAt, bids: [bid, ...a.bids] }
  })
  extraBids[id] = [bid, ...(extraBids[id] || [])]
  storage.set('auctionBids', extraBids)
  emit()
}

export async function placeBid(id, amount, user) {
  await new Promise((r) => setTimeout(r, 650))
  const a = auctionStore.get(id)
  if (!a) throw new Error('Auction not found.')
  const status = auctionStatus(a)
  if (status === 'upcoming') throw new Error('Bidding has not opened yet.')
  if (status === 'ended') throw new Error('This auction has ended.')
  if (amount < minNextBid(a)) throw new Error(`Bid must be at least $${minNextBid(a).toLocaleString()}.`)
  const bid = { id: `${id}-u${Date.now()}`, bidder: user.name, userId: user.id, amount, at: Date.now(), mine: true }
  commit(id, bid)
  return bid
}

// Simulates another participant outbidding. Called on an interval from the auction page.
export function simulateRivalBid(id) {
  const a = auctionStore.get(id)
  if (!a || auctionStatus(a) !== 'live') return null
  const bidder = BIDDERS[Math.floor(Math.random() * BIDDERS.length)]
  const amount = minNextBid(a) + a.increment * Math.floor(Math.random() * 2)
  const bid = { id: `${id}-r${Date.now()}`, bidder, amount, at: Date.now() }
  commit(id, bid)
  return bid
}
