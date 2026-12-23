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

export async function createListing(data, user) {
  await wait(1100)
  const id = `${data.make}-${data.model}-${data.year}-${Date.now().toString(36)}`.toLowerCase().replace(/[^a-z0-9-]+/g, '-')
  const listing = {
    id,
    make: data.make, model: data.model, trim: data.trim || 'Base', year: +data.year, price: +data.price, mileage: +data.mileage,
    fuel: data.fuel, transmission: data.transmission, condition: data.condition, body: data.body, color: data.color,
    engine: data.engine || '—', horsepower: +data.horsepower || 0, acceleration: +data.acceleration || 0, drivetrain: data.drivetrain,
    location: data.location, image: data.images[0], hero: data.images[0], images: data.images, thumbs: data.images, tone: toneFor(data.color),
    featured: false, originalPrice: null, owners: +data.owners || 1, accidentFree: data.accidentFree, inspectionPoints: 0,
    seats: 5, doors: 4, vin: data.vin ? `•••••••••••${data.vin.slice(-6)}` : '—', listedAt: new Date().toISOString(), views: 0,
    features: data.features, description: data.description.split(/\n+/).filter(Boolean),
    ownerId: user.id, status: 'active',
    seller: { id: user.id, name: user.name, type: 'Private seller', location: data.location, rating: 5, reviews: 0, verified: false, since: new Date().getFullYear(), phone: data.phone || user.phone || '—', email: user.email, responseTime: 'New on Motora', avatar: user.name.split(' ').map((p) => p[0]).join('').slice(0, 2).toUpperCase() },
  }
  const listings = getUserListings()
  if (!storage.set('listings', [listing, ...listings])) {
    throw new ApiError('Your photos are too large to save in this demo. Try fewer or smaller images.', 413)
  }
  return listing
}

export async function updateListingStatus(id, status) {
  await wait(250)
  storage.set('listings', getUserListings().map((l) => (l.id === id ? { ...l, status } : l)))
}

export async function deleteListing(id) {
  await wait(250)
  storage.set('listings', getUserListings().filter((l) => l.id !== id))
}

/* ---------------- auth ---------------- */

const DEMO_USER = { id: 'u-demo', name: 'Alex Morgan', email: 'demo@motora.com', password: 'Demo1234', phone: '+1 (415) 555-0123', location: 'San Francisco, CA', memberSince: '2023-04-12T00:00:00.000Z', bio: 'Weekend track-day regular and recovering Porsche addict.' }

function users() {
  const list = storage.get('users', [])
  return list.some((u) => u.id === DEMO_USER.id) ? list : [DEMO_USER, ...list]
}
const publicUser = ({ password, ...u }) => u

export async function login({ email, password }) {
  await wait(700)
  const u = users().find((x) => x.email.toLowerCase() === email.toLowerCase())
  if (!u || u.password !== password) throw new ApiError('Email or password is incorrect.', 401)
  return publicUser(u)
}

export async function register({ name, email, password }) {
  await wait(800)
  const list = users()
  if (list.some((x) => x.email.toLowerCase() === email.toLowerCase())) throw new ApiError('An account with this email already exists.', 409)
  const u = { id: `u-${Date.now().toString(36)}`, name, email, password, phone: '', location: '', bio: '', memberSince: new Date().toISOString() }
  storage.set('users', [...list, u])
  return publicUser(u)
}

export async function updateProfile(id, patch) {
  await wait(600)
  const list = users().map((u) => (u.id === id ? { ...u, ...patch } : u))
  storage.set('users', list)
  return publicUser(list.find((u) => u.id === id))
}

export async function requestPasswordReset(email) {
  await wait(900)
  return { sent: true, email }
}

/* ---------------- misc ---------------- */

export async function submitContact(payload) {
  await wait(900)
  return { ticket: `MT-${Math.floor(100000 + Math.random() * 900000)}`, ...payload }
}

export async function subscribeNewsletter(email) {
  await wait(600)
  return { email }
}
