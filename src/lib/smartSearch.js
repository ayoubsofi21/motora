// Parses natural queries like "red porsche under 150k manual 2020+" into marketplace filters.
import { MAKES, vehicles } from '../data/vehicles'

const MAKE_ALIASES = { merc: 'Mercedes-Benz', mercedes: 'Mercedes-Benz', benz: 'Mercedes-Benz', amg: 'Mercedes-Benz', vw: 'Volkswagen', lambo: 'Lamborghini', rolls: 'Rolls-Royce', 'range rover': 'Land Rover', landrover: 'Land Rover', chevy: 'Chevrolet' }
const BODY = { suv: 'SUV', suvs: 'SUV', coupe: 'Coupe', coupes: 'Coupe', sedan: 'Sedan', sedans: 'Sedan', saloon: 'Sedan', convertible: 'Convertible', cabriolet: 'Convertible', spyder: 'Convertible', wagon: 'Wagon', estate: 'Wagon', avant: 'Wagon', hatchback: 'Hatchback', hatch: 'Hatchback' }
const FUEL = { electric: 'Electric', ev: 'Electric', evs: 'Electric', hybrid: 'Hybrid', phev: 'Hybrid', diesel: 'Diesel', petrol: 'Petrol', gas: 'Petrol', gasoline: 'Petrol' }
const TRANS = { manual: 'Manual', stick: 'Manual', automatic: 'Automatic', auto: 'Automatic' }
const COLORS = { red: 'oxblood', burgundy: 'oxblood', yellow: 'ochre', gold: 'ochre', orange: 'rust', black: 'espresso', white: 'bone', grey: 'stone', gray: 'stone', silver: 'stone', blue: 'slate', green: 'olive' }
const COND = { new: 'New', certified: 'Certified', cpo: 'Certified', used: 'Used' }

const money = (n, unit) => Math.round(parseFloat(n.replace(/,/g, '')) * (unit === 'k' ? 1000 : unit === 'm' ? 1_000_000 : 1))

export const COLOR_LABEL = { oxblood: 'Red', ochre: 'Yellow', rust: 'Orange', espresso: 'Black', bone: 'White', stone: 'Grey', slate: 'Blue', olive: 'Green' }

export function parseQuery(input) {
  let text = ` ${input.toLowerCase()} `
  const f = {}
  const take = (re, fn) => { text = text.replace(re, (...m) => { fn(...m); return ' ' }) }

  take(/(?:under|below|less than|max|<|up to)\s*\$?\s*([\d.,]+)\s*(k|m)?/g, (_, n, u) => { f.maxPrice = money(n, u) })
  take(/(?:over|above|more than|min|>|from)\s*\$\s*([\d.,]+)\s*(k|m)?/g, (_, n, u) => { f.minPrice = money(n, u) })
  take(/(?:after|since|newer than|from)\s+(19|20)(\d{2})\b/g, (_, a, b) => { f.minYear = +(a + b) })
  take(/\b((?:19|20)\d{2})\s*\+/g, (_, y) => { f.minYear = +y })
  take(/(?:under|less than|below)\s*([\d.,]+)\s*(k)?\s*(?:mi|miles)/g, (_, n, u) => { f.maxMileage = money(n, u) })
  take(/\blow (?:mileage|miles)\b/g, () => { f.maxMileage = 10000 })
  take(/\b(price drops?|deals?|reduced|discount(?:ed)?)\b/g, () => { f.deals = true })

  for (const [alias, make] of Object.entries(MAKE_ALIASES).sort((a, b) => b[0].length - a[0].length)) take(new RegExp(`\\b${alias}\\b`, 'g'), () => { f.make = make })
  for (const make of MAKES) take(new RegExp(`\\b${make.toLowerCase().replace('-', '[- ]?')}\\b`, 'g'), () => { f.make = make })
  const multi = (dict, key) => { for (const [w, v] of Object.entries(dict)) take(new RegExp(`\\b${w}\\b`, 'g'), () => { f[key] = [...new Set([...(f[key] || []), v])] }) }
  for (const [w, t] of Object.entries(COLORS)) take(new RegExp(`\\b${w}\\b`, 'g'), () => { f.color = t })
  multi(BODY, 'body'); multi(FUEL, 'fuel'); multi(TRANS, 'transmission'); multi(COND, 'condition')

  // a model name for the detected (or any) make
  const pool = vehicles.filter((v) => !f.make || v.make === f.make)
  for (const model of [...new Set(pool.map((v) => v.model))].sort((a, b) => b.length - a.length)) {
    const re = new RegExp(`\\b${model.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'g')
    if (re.test(text)) { take(re, () => {}); f.model = model; f.make = f.make || pool.find((v) => v.model === model).make; break }
  }
  const rest = text.replace(/\b(a|an|the|with|and|in|for|cars?|vehicles?|show me|find|looking|i'?m)\b/g, ' ').replace(/\s+/g, ' ').trim()
  if (rest) f.q = rest
  return f
}

export function describeFilters(f) {
  const out = []
  if (f.make) out.push(f.model ? `${f.make} ${f.model}` : f.make)
  if (f.color) out.push(`${COLOR_LABEL[f.color]} paint`)
  ;['body', 'fuel', 'transmission', 'condition'].forEach((k) => f[k]?.forEach((v) => out.push(v)))
  if (f.maxPrice) out.push(`Under $${f.maxPrice.toLocaleString()}`)
  if (f.minPrice) out.push(`Over $${f.minPrice.toLocaleString()}`)
  if (f.minYear) out.push(`${f.minYear} or newer`)
  if (f.maxMileage) out.push(`< ${f.maxMileage.toLocaleString()} mi`)
  if (f.deals) out.push('Price drops')
  if (f.q) out.push(`“${f.q}”`)
  return out
}

export function toSearchParams(f) {
  const p = new URLSearchParams()
  for (const [k, v] of Object.entries(f)) {
    if (Array.isArray(v)) v.length && p.set(k, v.join(','))
    else if (v === true) p.set(k, '1')
    else if (v) p.set(k, v)
  }
  return p
}
