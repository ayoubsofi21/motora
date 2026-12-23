// Mock API. Every function is async and shaped like a REST call so it can be
// replaced with fetch() against a real backend without touching the UI.
import { vehicles } from '../data/vehicles'
import { sellers } from '../data/sellers'
import { storage } from './storage'
import { toneFor } from '../data/tones'

const wait = (ms = 450) => new Promise((r) => setTimeout(r, ms + Math.random() * 250))

