import { useSyncExternalStore } from 'react'
import { auctionStore } from '../services/auctionStore'

export const useAuctions = () => useSyncExternalStore(auctionStore.subscribe, auctionStore.getSnapshot)
export const useAuction = (id) => useAuctions().find((a) => a.id === id)
