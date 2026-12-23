const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })
const num = new Intl.NumberFormat('en-US')

export const formatPrice = (n) => usd.format(n ?? 0)
export const formatNumber = (n) => num.format(n ?? 0)
export const shortMileage = (n) => (n >= 1000 ? `${(n / 1000).toFixed(n < 10000 ? 1 : 0).replace(/\.0$/, '')}k mi` : `${n} mi`)
export const formatMileage = (n) => `${num.format(n ?? 0)} mi`
export const compactPrice = (n) =>
  n >= 1_000_000 ? `$${(n / 1_000_000).toFixed(n % 1_000_000 ? 1 : 0)}M` : n >= 1000 ? `$${Math.round(n / 1000)}k` : `$${n}`

export function formatDate(d, opts = { month: 'short', day: 'numeric', year: 'numeric' }) {
  return new Date(d).toLocaleDateString('en-US', opts)
}

export function timeAgo(d) {
  const s = Math.max(1, Math.floor((Date.now() - new Date(d).getTime()) / 1000))
  if (s < 60) return `${s}s ago`
  const m = Math.floor(s / 60)
  if (m < 60) return `${m}m ago`
  const h = Math.floor(m / 60)
  if (h < 24) return `${h}h ago`
  const days = Math.floor(h / 24)
  return days < 30 ? `${days}d ago` : formatDate(d)
}

export const carTitle = (c) => `${c.year} ${c.make} ${c.model}`
