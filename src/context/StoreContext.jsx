// Client-side state for favorites, watched auctions and orders, persisted to localStorage.
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { storage } from '../services/storage'

const StoreContext = createContext(null)

function usePersistent(key, initial) {
  const [value, setValue] = useState(() => storage.get(key, initial))
  useEffect(() => { storage.set(key, value) }, [key, value])
  return [value, setValue]
}

export function StoreProvider({ children }) {
  const [favorites, setFavorites] = usePersistent('favorites', [])
  const [watchlist, setWatchlist] = usePersistent('watchlist', [])
  const [orders, setOrders] = usePersistent('orders', [])

  const toggleFavorite = useCallback((id) => {
    setFavorites((f) => (f.includes(id) ? f.filter((x) => x !== id) : [id, ...f]))
  }, [setFavorites])

  const toggleWatch = useCallback((id) => {
    setWatchlist((w) => (w.includes(id) ? w.filter((x) => x !== id) : [id, ...w]))
  }, [setWatchlist])

  const addOrder = useCallback((order) => setOrders((o) => [order, ...o]), [setOrders])
  const cancelOrder = useCallback((id) => setOrders((o) => o.map((x) => (x.id === id ? { ...x, status: 'Cancelled' } : x))), [setOrders])

  const value = useMemo(
    () => ({
      favorites, isFavorite: (id) => favorites.includes(id), toggleFavorite, clearFavorites: () => setFavorites([]),
      watchlist, isWatching: (id) => watchlist.includes(id), toggleWatch,
      orders, addOrder, cancelOrder,
    }),
    [favorites, watchlist, orders, toggleFavorite, toggleWatch, addOrder, cancelOrder, setFavorites],
  )
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export const useStore = () => useContext(StoreContext)
