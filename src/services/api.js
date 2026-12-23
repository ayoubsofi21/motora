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

export function applyVehicleQuery(list, f = {}) {
  const q = (f.q || '').trim().toLowerCase()
  const inList = (arr, v) => !arr || arr.length === 0 || arr.includes(v)
  let out = list.filter((v) => {
    if (q) {
      const hay = `${v.year} ${v.make} ${v.model} ${v.trim} ${v.body} ${v.color} ${v.fuel} ${v.location}`.toLowerCase()
      if (!q.split(/\s+/).every((t) => hay.includes(t))) return false
    }
    if (f.make && v.make !== f.make) return false
    if (f.color && v.tone?.name !== f.color) return false
    if (f.model && v.model !== f.model) return false
    if (f.minPrice && v.price < +f.minPrice) return false
    if (f.maxPrice && v.price > +f.maxPrice) return false
    if (f.minYear && v.year < +f.minYear) return false
    if (f.maxYear && v.year > +f.maxYear) return false
    if (f.maxMileage && v.mileage > +f.maxMileage) return false
    if (!inList(f.fuel, v.fuel)) return false
    if (!inList(f.transmission, v.transmission)) return false
    if (!inList(f.condition, v.condition)) return false
    if (!inList(f.body, v.body)) return false
    if (f.deals && !v.originalPrice) return false
    return true
  })
  const sorters = {
    featured: (a, b) => b.featured - a.featured || new Date(b.listedAt) - new Date(a.listedAt),
    newest: (a, b) => new Date(b.listedAt) - new Date(a.listedAt),
    'price-asc': (a, b) => a.price - b.price,
    'price-desc': (a, b) => b.price - a.price,
    'year-desc': (a, b) => b.year - a.year,
    'mileage-asc': (a, b) => a.mileage - b.mileage,
  }
  out = [...out].sort(sorters[f.sort] || sorters.featured)
  return out
}

export async function getVehicles(filters = {}) {
  await wait()
  if (shouldFail()) throw new ApiError('We could not reach the inventory service.')
  const all = applyVehicleQuery(allVehicles(), filters)
  const pageSize = filters.pageSize || 12
  const page = Math.max(1, +filters.page || 1)
  return { items: all.slice((page - 1) * pageSize, page * pageSize), total: all.length, page, pageSize, pages: Math.max(1, Math.ceil(all.length / pageSize)) }
}

export async function getVehicle(id) {
  await wait(350)
  if (shouldFail()) throw new ApiError('We could not load this vehicle.')
  const v = allVehicles().find((x) => x.id === id)
  if (!v) throw new ApiError('This vehicle is no longer listed.', 404)
  const seller = sellers[v.sellerId] || v.seller
  const similar = vehicles.filter((x) => x.id !== v.id && (x.body === v.body || x.make === v.make)).slice(0, 4)
  return { vehicle: v, seller, similar }
}

export async function getVehiclesByIds(ids) {
  await wait(300)
  const map = new Map(allVehicles().map((v) => [v.id, v]))
  return ids.map((id) => map.get(id)).filter(Boolean)
}

export function getVehicleSync(id) {
  return allVehicles().find((x) => x.id === id)
}

/* ---------------- listings (sell a car) ---------------- */

