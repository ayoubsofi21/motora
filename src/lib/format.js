const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })
const num = new Intl.NumberFormat('en-US')

export const formatPrice = (n) => usd.format(n ?? 0)
export const formatNumber = (n) => num.format(n ?? 0)
export const shortMileage = (n) => (n >= 1000 ? `${(n / 1000).toFixed(n < 10000 ? 1 : 0).replace(/\.0$/, '')}k mi` : `${n} mi`)
export const formatMileage = (n) => `${num.format(n ?? 0)} mi`
