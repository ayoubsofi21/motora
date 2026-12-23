import { img, galleryOf } from './images'
import { toneFor } from './tones'

const H = 3_600_000
const M = 60_000

export const BIDDERS = ['m.okafor', 'jlee_garage', 'vantage77', 'carlos.r', 'k.nakamura', 'apex_buyer', 'h.weber', 'drivenbyamy', 'r.silva', 'collector_nyc', 'tomasz.k', 'lina.v']

// endOffset/startOffset are relative to the session anchor (see services/auctionStore)
const RAW = [
  { id: 'lot-1042', make: 'Bugatti', model: 'Chiron', trim: 'Coupe', year: 2019, mileage: 2100, color: 'Nocturne Black / French Racing Blue', engine: '8.0L Quad-Turbo W16', horsepower: 1479, transmission: 'Automatic', fuel: 'Petrol', drivetrain: 'AWD', location: 'Miami, FL', photo: '1544636331-e26879cd4d9b', start: 2400000, increment: 25000, reserve: 2850000, endOffset: 2 * H + 14 * M, bids: 18, featured: true },
  { id: 'lot-1043', make: 'Ferrari', model: 'LaFerrari', trim: 'Hybrid', year: 2015, mileage: 1650, color: 'Rosso Corsa', engine: '6.3L V12 + HY-KERS', horsepower: 950, transmission: 'Automatic', fuel: 'Hybrid', drivetrain: 'RWD', location: 'New York, NY', photo: '1583121274602-3e2820c69888', start: 3100000, increment: 25000, reserve: 3500000, endOffset: 5 * H + 41 * M, bids: 24, featured: true },
  { id: 'lot-1044', make: 'McLaren', model: '720S', trim: 'Performance', year: 2019, mileage: 6900, color: 'Glacier White', engine: '4.0L Twin-Turbo V8', horsepower: 710, transmission: 'Automatic', fuel: 'Petrol', drivetrain: 'RWD', location: 'Los Angeles, CA', photo: '1542362567-b07e54358753', start: 205000, increment: 2500, reserve: 235000, endOffset: 47 * M, bids: 31 },
  { id: 'lot-1045', make: 'Lamborghini', model: 'Aventador', trim: 'S', year: 2018, mileage: 5400, color: 'Arancio Atlas', engine: '6.5L V12', horsepower: 730, transmission: 'Automatic', fuel: 'Petrol', drivetrain: 'AWD', location: 'Miami, FL', photo: '1525609004556-c46c7d6cf023', start: 345000, increment: 5000, reserve: 390000, endOffset: 9 * H + 3 * M, bids: 12 },
  { id: 'lot-1046', make: 'Lamborghini', model: 'Aventador', trim: 'SVJ', year: 2020, mileage: 1900, color: 'Blu Nethuns', engine: '6.5L V12', horsepower: 759, transmission: 'Automatic', fuel: 'Petrol', drivetrain: 'AWD', location: 'Dallas, TX', photo: '1621135802920-133df287f89c', start: 520000, increment: 5000, reserve: 590000, endOffset: 26 * H, bids: 9, featured: true },
  { id: 'lot-1047', make: 'Nissan', model: 'GT-R', trim: 'NISMO', year: 2020, mileage: 4300, color: 'Gun Metallic', engine: '3.8L Twin-Turbo V6', horsepower: 600, transmission: 'Automatic', fuel: 'Petrol', drivetrain: 'AWD', location: 'San Diego, CA', photo: '1611859266238-4b98091d9d9b', start: 172000, increment: 2000, reserve: 195000, endOffset: 3 * H + 22 * M, bids: 21 },
  { id: 'lot-1048', make: 'Audi', model: 'R8', trim: 'V10 Plus', year: 2017, mileage: 18200, color: 'Dynamite Red', engine: '5.2L V10', horsepower: 610, transmission: 'Automatic', fuel: 'Petrol', drivetrain: 'AWD', location: 'Phoenix, AZ', photo: '1502161254066-6c74afbf07aa', start: 112000, increment: 1000, reserve: 128000, endOffset: 18 * M, bids: 27 },
  { id: 'lot-1049', make: 'Mercedes-Benz', model: 'AMG GT', trim: 'S', year: 2018, mileage: 15700, color: 'Jupiter Red', engine: '4.0L Twin-Turbo V8', horsepower: 515, transmission: 'Automatic', fuel: 'Petrol', drivetrain: 'RWD', location: 'Denver, CO', photo: '1553440569-bcc63803a83d', start: 79000, increment: 1000, reserve: 92000, endOffset: 14 * H + 30 * M, bids: 14 },
  { id: 'lot-1050', make: 'Volkswagen', model: 'Beetle', trim: '1303 S', year: 1973, mileage: 64200, color: 'Marino Yellow', engine: '1.6L Flat-4', horsepower: 50, transmission: 'Manual', fuel: 'Petrol', drivetrain: 'RWD', location: 'Portland, OR', photo: '1489824904134-891ab64532f1', start: 14500, increment: 250, reserve: 19000, endOffset: 1 * H + 5 * M, bids: 33 },
  { id: 'lot-1051', make: 'Ford', model: 'Mustang', trim: 'Shelby GT350', year: 2019, mileage: 9100, color: 'Ingot Silver', engine: '5.2L Flat-Plane V8', horsepower: 526, transmission: 'Manual', fuel: 'Petrol', drivetrain: 'RWD', location: 'Atlanta, GA', photo: '1612544448445-b8232cff3b6c', start: 52000, increment: 500, reserve: 61000, endOffset: 31 * H, bids: 7 },
  { id: 'lot-1052', make: 'Lamborghini', model: 'Huracán', trim: 'EVO Spyder', year: 2021, mileage: 3600, color: 'Bianco Monocerus', engine: '5.2L V10', horsepower: 631, transmission: 'Automatic', fuel: 'Petrol', drivetrain: 'AWD', location: 'Las Vegas, NV', photo: '1580414057403-c5f451f30e1c', start: 248000, increment: 2500, reserve: 270000, startOffset: 20 * H, endOffset: 3 * 24 * H, bids: 0 },
  { id: 'lot-1053', make: 'Mercedes-Benz', model: 'AMG GT', trim: 'Black Series', year: 2021, mileage: 900, color: 'Magno Black', engine: '4.0L Twin-Turbo V8', horsepower: 720, transmission: 'Automatic', fuel: 'Petrol', drivetrain: 'RWD', location: 'Miami, FL', photo: '1617814076367-b759c7d7e738', start: 330000, increment: 5000, reserve: 360000, startOffset: 44 * H, endOffset: 4 * 24 * H, bids: 0 },
  { id: 'lot-1039', make: 'Bugatti', model: 'Chiron', trim: 'Sport', year: 2020, mileage: 1200, color: 'Glacier White', engine: '8.0L Quad-Turbo W16', horsepower: 1479, transmission: 'Automatic', fuel: 'Petrol', drivetrain: 'AWD', location: 'Los Angeles, CA', photo: '1600712242805-5f78671b24da', start: 2600000, increment: 25000, reserve: 2900000, endOffset: -6 * H, bids: 22 },
  { id: 'lot-1037', make: 'Chevrolet', model: 'Camaro', trim: 'ZL1 1LE', year: 2020, mileage: 7800, color: 'Shadow Gray', engine: '6.2L Supercharged V8', horsepower: 650, transmission: 'Manual', fuel: 'Petrol', drivetrain: 'RWD', location: 'Detroit, MI', photo: '1492144534655-ae79c964c9d7', start: 54000, increment: 500, reserve: 62000, endOffset: -28 * H, bids: 19 },
]

// Deterministic pseudo-random so seeded bid histories are stable between reloads
function seeded(n) {
  let x = n
  return () => ((x = (x * 9301 + 49297) % 233280) / 233280)
}

export function buildAuctions(anchor) {
  return RAW.map((a, i) => {
    const rnd = seeded(i + 7)
    const startsAt = anchor + (a.startOffset ?? -3 * 24 * H)
    const endsAt = anchor + a.endOffset
    const bids = []
    let amount = a.start
    const span = Math.min(endsAt, anchor) - startsAt
    for (let b = 0; b < a.bids; b++) {
      amount += a.increment * (1 + Math.floor(rnd() * 3))
      bids.push({ id: `${a.id}-b${b}`, bidder: BIDDERS[Math.floor(rnd() * BIDDERS.length)], amount, at: startsAt + (span * (b + 1)) / (a.bids + 1) })
    }
    return {
      id: a.id,
      lot: a.id.replace('lot-', ''),
      title: `${a.year} ${a.make} ${a.model} ${a.trim}`,
      make: a.make, model: a.model, trim: a.trim, year: a.year, mileage: a.mileage, color: a.color, engine: a.engine,
      horsepower: a.horsepower, transmission: a.transmission, fuel: a.fuel, drivetrain: a.drivetrain, location: a.location,
      image: img(a.photo, 900),
      hero: img(a.photo, 2200, 80),
      tone: toneFor(a.color),
      images: galleryOf(a.photo, 1600, 1000),
      thumbs: galleryOf(a.photo, 240, 150, 60),
      startingBid: a.start, increment: a.increment, reserve: a.reserve,
      startsAt, endsAt, featured: !!a.featured,
      watchers: 40 + Math.floor(rnd() * 380),
      bids: bids.reverse(), // newest first
      description: `Offered from a ${a.location.split(',')[0]} collection, this ${a.year} ${a.make} ${a.model} ${a.trim} shows ${a.mileage.toLocaleString()} miles and is finished in ${a.color}. The ${a.engine} produces ${a.horsepower} hp. The car has been inspected by Motora's specialists, comes with documented service history, and will be sold on a clean title. Bids placed in the final two minutes extend the auction by two minutes.`,
      highlights: ['Clean title, no accidents reported', 'Full service history on file', 'Independent 200-point inspection', `${a.mileage < 5000 ? 'Delivery miles' : 'Documented mileage'}`, 'Original keys, books and accessories'],
    }
  })
}
