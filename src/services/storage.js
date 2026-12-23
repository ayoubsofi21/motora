// Thin localStorage wrapper. Swap these for API calls when a backend exists.
const PREFIX = 'motora:'

export const storage = {
  get(key, fallback) {
    try {
      const raw = localStorage.getItem(PREFIX + key)
      return raw === null ? fallback : JSON.parse(raw)
    } catch {
      return fallback
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(PREFIX + key, JSON.stringify(value))
      return true
    } catch {
      return false // quota exceeded or private mode
    }
  },
  remove(key) {
    localStorage.removeItem(PREFIX + key)
  },
}
