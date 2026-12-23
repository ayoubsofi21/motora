// Client-side state for favorites, watched auctions and orders, persisted to localStorage.
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { storage } from '../services/storage'

const StoreContext = createContext(null)

function usePersistent(key, initial) {
  const [value, setValue] = useState(() => storage.get(key, initial))
  useEffect(() => { storage.set(key, value) }, [key, value])
  return [value, setValue]
}

