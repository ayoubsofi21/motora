// Mock API. Every function is async and shaped like a REST call so it can be
// replaced with fetch() against a real backend without touching the UI.
import { vehicles } from '../data/vehicles'
import { sellers } from '../data/sellers'
import { storage } from './storage'
import { toneFor } from '../data/tones'

const wait = (ms = 450) => new Promise((r) => setTimeout(r, ms + Math.random() * 250))

export class ApiError extends Error {
  constructor(message, status = 500) {
    super(message)
    this.status = status
  }
}

// Append ?simulate=error to any URL to see the error states.
const shouldFail = () => typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('simulate') === 'error'

/* ---------------- vehicles ---------------- */

export function getUserListings() {
  return storage.get('listings', [])
}

function allVehicles() {
  const mine = getUserListings().filter((l) => l.status === 'active').map((l) => ({ ...l, tone: l.tone || toneFor(l.color), hero: l.hero || l.image }))
  return [...mine, ...vehicles]
}

