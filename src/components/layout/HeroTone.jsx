import { createContext, useContext, useEffect, useState } from 'react'

// Pages with an immersive hero register its tone so the navbar can sit transparently on top of it.
const HeroToneContext = createContext({ tone: null, setTone: () => {} })

export function HeroToneProvider({ children }) {
  const [tone, setTone] = useState(null)
  return <HeroToneContext.Provider value={{ tone, setTone }}>{children}</HeroToneContext.Provider>
}

export const useHeroToneState = () => useContext(HeroToneContext).tone

export function useHeroTone(tone) {
  const { setTone } = useContext(HeroToneContext)
  const key = tone ? `${tone.bg}|${tone.fg}` : ''
  useEffect(() => {
    setTone(tone || null)
    return () => setTone(null)
  }, [key]) // eslint-disable-line react-hooks/exhaustive-deps
}
