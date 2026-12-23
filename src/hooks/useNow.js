import { useSyncExternalStore } from 'react'

// One shared 1s ticker for every countdown on the page.
const listeners = new Set()
let now = Date.now()
let timer = null

function subscribe(fn) {
  listeners.add(fn)
  if (!timer) timer = setInterval(() => { now = Date.now(); listeners.forEach((l) => l()) }, 1000)
  return () => {
    listeners.delete(fn)
    if (!listeners.size) { clearInterval(timer); timer = null }
  }
}

export const useNow = () => useSyncExternalStore(subscribe, () => now)

export function splitDuration(ms) {
  const s = Math.max(0, Math.floor(ms / 1000))
  return { d: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600), m: Math.floor((s % 3600) / 60), s: s % 60, total: ms }
}
