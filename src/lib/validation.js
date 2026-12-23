// Small, dependency-free validation helpers. Each rule returns an error string or ''.
export const rules = {
  required: (label = 'This field') => (v) => (v === undefined || v === null || String(v).trim() === '' ? `${label} is required` : ''),
  email: () => (v) => (v && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? 'Enter a valid email address' : ''),
  minLength: (n, label = 'This field') => (v) => (v && String(v).length < n ? `${label} must be at least ${n} characters` : ''),
  phone: () => (v) => (v && !/^[+()\d\s-]{7,20}$/.test(v) ? 'Enter a valid phone number' : ''),
  number: (label = 'Value', { min, max } = {}) => (v) => {
    if (v === '' || v === undefined) return ''
    const n = Number(v)
    if (Number.isNaN(n)) return `${label} must be a number`
    if (min !== undefined && n < min) return `${label} must be at least ${min.toLocaleString()}`
    if (max !== undefined && n > max) return `${label} must be at most ${max.toLocaleString()}`
    return ''
  },
  password: () => (v) => {
    if (!v) return ''
    if (v.length < 8) return 'Use at least 8 characters'
    if (!/[A-Z]/.test(v) || !/\d/.test(v)) return 'Include an uppercase letter and a number'
    return ''
  },
  match: (other, msg = 'Values do not match') => (v, all) => (v !== all[other] ? msg : ''),
}

