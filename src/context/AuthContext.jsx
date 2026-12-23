import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import * as api from '../services/api'
import { storage } from '../services/storage'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => storage.get('session', null))

  const persist = (u) => {
    setUser(u)
    u ? storage.set('session', u) : storage.remove('session')
  }

  const login = useCallback(async (creds) => persist(await api.login(creds)), [])
  const register = useCallback(async (data) => persist(await api.register(data)), [])
  const logout = useCallback(() => persist(null), [])
  const updateProfile = useCallback(async (patch) => persist(await api.updateProfile(user.id, patch)), [user])

  const value = useMemo(() => ({ user, login, register, logout, updateProfile }), [user, login, register, logout, updateProfile])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)
