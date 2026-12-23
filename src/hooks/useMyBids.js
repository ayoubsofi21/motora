import { useMemo } from 'react'
import { useAuctions } from './useAuctions'
import { useAuth } from '../context/AuthContext'
import { useNow } from './useNow'
import { auctionStatus, currentBid } from '../services/auctionStore'

// Every auction the signed-in user has bid on, with their standing.
export function useMyBids() {
  const auctions = useAuctions()
  const { user } = useAuth()
  const now = useNow()
  return useMemo(() => {
    if (!user) return []
    return auctions
      .map((a) => {
        const mine = a.bids.filter((b) => b.userId === user.id)
        if (!mine.length) return null
        const status = auctionStatus(a, now)
        const top = a.bids[0].userId === user.id
        return { auction: a, myBid: mine[0].amount, myBids: mine.length, lastAt: mine[0].at, current: currentBid(a), status, top, won: status === 'ended' && top && currentBid(a) >= a.reserve }
      })
      .filter(Boolean)
      .sort((x, y) => y.lastAt - x.lastAt)
  }, [auctions, user, now])
}
