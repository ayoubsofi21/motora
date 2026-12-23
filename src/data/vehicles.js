import { img, galleryOf } from './images'
import { toneFor } from './tones'

const FEATURES = {
  sport: ['Carbon ceramic brakes', 'Sport exhaust', 'Adaptive suspension', 'Launch control', 'Bucket seats', 'Track telemetry'],
  lux: ['Panoramic roof', 'Ventilated seats', 'Premium audio', 'Ambient lighting', 'Soft-close doors', 'Head-up display'],
  tech: ['Adaptive cruise control', 'Lane keep assist', '360° camera', 'Wireless CarPlay', 'Keyless entry', 'Blind-spot monitoring'],
  ev: ['DC fast charging', 'Heat pump', 'Over-the-air updates', 'One-pedal driving', 'Mobile connector', 'Glass roof'],
  utility: ['Third-row seating', 'Tow package', 'Power liftgate', 'All-terrain modes', 'Roof rails', 'Heated steering wheel'],
}

// [id, make, model, trim, year, price, mileage, fuel, transmission, condition, body, color, engine, hp, 0-60, drivetrain, sellerId, photo, extras]
const RAW = [
  ['porsche-911-gt3-2023', 'Porsche', '911', 'GT3', 2023, 224900, 3200, 'Petrol', 'Manual', 'Used', 'Coupe', 'Crayon White', '4.0L Flat-6', 502, 3.2, 'RWD', 's2', '1614162692292-7ac56d7f7f1e', { featured: true, f: ['sport', 'tech'] }],
  ['porsche-panamera-4s-2022', 'Porsche', 'Panamera', '4S', 2022, 118500, 14800, 'Petrol', 'Automatic', 'Certified', 'Sedan', 'Jet Black', '2.9L Twin-Turbo V6', 443, 3.6, 'AWD', 's1', '1503376780353-7e6692767b70', { f: ['lux', 'tech'] }],
  ['porsche-718-spyder-2021', 'Porsche', '718 Boxster', 'Spyder', 2021, 109900, 6100, 'Petrol', 'Manual', 'Used', 'Convertible', 'Racing Yellow', '4.0L Flat-6', 414, 4.2, 'RWD', 's4', '1632245889029-e406faaa34cd', { featured: true, f: ['sport'] }],
  ['lamborghini-huracan-evo-2022', 'Lamborghini', 'Huracán', 'EVO', 2022, 289000, 4100, 'Petrol', 'Automatic', 'Used', 'Coupe', 'Arancio Borealis', '5.2L V10', 631, 2.9, 'AWD', 's2', '1612825173281-9a193378527e', { featured: true, f: ['sport', 'lux'] }],
  ['lamborghini-huracan-performante-2019', 'Lamborghini', 'Huracán', 'Performante', 2019, 245000, 9800, 'Petrol', 'Automatic', 'Used', 'Coupe', 'Grigio Titans', '5.2L V10', 631, 2.9, 'AWD', 's2', '1544829099-b9a0c07fad1a', { f: ['sport'] }],
  ['ferrari-f8-tributo-2021', 'Ferrari', 'F8', 'Tributo', 2021, 329000, 2900, 'Petrol', 'Automatic', 'Certified', 'Coupe', 'Rosso Corsa', '3.9L Twin-Turbo V8', 710, 2.8, 'RWD', 's2', '1592198084033-aade902d1aae', { featured: true, f: ['sport', 'lux'] }],
  ['ferrari-488-gtb-2018', 'Ferrari', '488', 'GTB', 2018, 229500, 11200, 'Petrol', 'Automatic', 'Used', 'Coupe', 'Rosso Scuderia', '3.9L Twin-Turbo V8', 661, 3.0, 'RWD', 's6', '1606220838315-056192d5e927', { originalPrice: 244000, f: ['sport'] }],
  ['mercedes-amg-gt-r-2020', 'Mercedes-Benz', 'AMG GT', 'R', 2020, 162000, 7600, 'Petrol', 'Automatic', 'Used', 'Coupe', 'Selenite Grey', '4.0L Twin-Turbo V8', 577, 3.5, 'RWD', 's1', '1618843479313-40f8afb4b4d8', { featured: true, f: ['sport', 'tech'] }],
  ['mercedes-amg-gt-2019', 'Mercedes-Benz', 'AMG GT', 'C', 2019, 98900, 18400, 'Petrol', 'Automatic', 'Used', 'Coupe', 'Solarbeam Yellow', '4.0L Twin-Turbo V8', 550, 3.6, 'RWD', 's4', '1605559424843-9e4c228bf1c2', { originalPrice: 106500, f: ['sport'] }],
  ['mercedes-g63-amg-2022', 'Mercedes-Benz', 'G-Class', 'G 63 AMG', 2022, 189000, 12300, 'Petrol', 'Automatic', 'Certified', 'SUV', 'Obsidian Black', '4.0L Twin-Turbo V8', 577, 4.5, 'AWD', 's1', '1520031441872-265e4ff70366', { featured: true, f: ['lux', 'utility'] }],
  ['mercedes-glc-300-2023', 'Mercedes-Benz', 'GLC', '300 4MATIC', 2023, 46900, 8900, 'Hybrid', 'Automatic', 'Certified', 'SUV', 'Polar White', '2.0L Turbo I4 + EQ Boost', 255, 6.2, 'AWD', 's1', '1590362891991-f776e747a588', { f: ['lux', 'tech'] }],
  ['bmw-m4-competition-2022', 'BMW', 'M4', 'Competition', 2022, 78400, 10200, 'Petrol', 'Automatic', 'Used', 'Coupe', 'Toronto Red', '3.0L Twin-Turbo I6', 503, 3.8, 'RWD', 's1', '1617531653332-bd46c24f2068', { featured: true, f: ['sport', 'tech'] }],
  ['bmw-m5-competition-2021', 'BMW', 'M5', 'Competition', 2021, 96500, 15600, 'Petrol', 'Automatic', 'Certified', 'Sedan', 'Brands Hatch Grey', '4.4L Twin-Turbo V8', 617, 3.1, 'AWD', 's1', '1555215695-3004980ad54e', { f: ['sport', 'lux'] }],
  ['bmw-m4-2020', 'BMW', 'M4', 'Coupe', 2020, 61900, 21800, 'Petrol', 'Manual', 'Used', 'Coupe', 'Isle of Man Green', '3.0L Twin-Turbo I6', 425, 4.1, 'RWD', 's5', '1580273916550-e323be2ae537', { originalPrice: 66500, f: ['sport'] }],
  ['bmw-530i-2022', 'BMW', '5 Series', '530i xDrive', 2022, 44200, 19300, 'Petrol', 'Automatic', 'Used', 'Sedan', 'Carbon Black', '2.0L Turbo I4', 248, 5.9, 'AWD', 's1', '1546614042-7df3c24c9e5d', { f: ['lux', 'tech'] }],
  ['bmw-430i-2021', 'BMW', '4 Series', '430i Coupe', 2021, 41500, 23900, 'Petrol', 'Automatic', 'Used', 'Coupe', 'Portimao Blue', '2.0L Turbo I4', 255, 5.5, 'RWD', 's5', '1502877338535-766e1452684a', { f: ['tech'] }],
  ['audi-rs7-2023', 'Audi', 'RS 7', 'Sportback', 2023, 124800, 5400, 'Petrol', 'Automatic', 'Certified', 'Sedan', 'Nardo Grey', '4.0L Twin-Turbo V8', 591, 3.5, 'AWD', 's1', '1606152421802-db97b9c7a11b', { featured: true, f: ['sport', 'lux', 'tech'] }],
  ['audi-r8-v10-2020', 'Audi', 'R8', 'V10 Performance', 2020, 164000, 8700, 'Petrol', 'Automatic', 'Used', 'Coupe', 'Daytona Grey', '5.2L V10', 602, 3.1, 'AWD', 's2', '1603584173870-7f23fdae1b7a', { f: ['sport'] }],
  ['audi-rs6-avant-2022', 'Audi', 'RS 6', 'Avant', 2022, 118900, 16200, 'Petrol', 'Automatic', 'Used', 'Wagon', 'Mythos Black', '4.0L Twin-Turbo V8', 591, 3.5, 'AWD', 's4', '1606664515524-ed2f786a0bd6', { f: ['sport', 'utility'] }],
  ['audi-a5-sportback-2021', 'Audi', 'A5', 'Sportback 45', 2021, 38900, 27400, 'Petrol', 'Automatic', 'Used', 'Sedan', 'Pulse Orange', '2.0L Turbo I4', 261, 5.6, 'AWD', 's5', '1504215680853-026ed2a45def', { originalPrice: 42900, f: ['tech'] }],
  ['tesla-model-s-plaid-2022', 'Tesla', 'Model S', 'Plaid', 2022, 82900, 13100, 'Electric', 'Automatic', 'Used', 'Sedan', 'Solid Black', 'Tri-Motor Electric', 1020, 2.1, 'AWD', 's3', '1536700503339-1e4b06520771', { featured: true, f: ['ev', 'tech'] }],
  ['tesla-model-3-lr-2023', 'Tesla', 'Model 3', 'Long Range', 2023, 39900, 9800, 'Electric', 'Automatic', 'Certified', 'Sedan', 'Pearl White', 'Dual-Motor Electric', 394, 4.2, 'AWD', 's3', '1560958089-b8a1929cea89', { originalPrice: 43500, f: ['ev', 'tech'] }],
  ['tesla-model-3-performance-2022', 'Tesla', 'Model 3', 'Performance', 2022, 42500, 17600, 'Electric', 'Automatic', 'Used', 'Sedan', 'Pearl White', 'Dual-Motor Electric', 455, 3.1, 'AWD', 's3', '1606016159991-dfe4f2746ad5', { f: ['ev'] }],
  ['range-rover-sport-2022', 'Land Rover', 'Range Rover Sport', 'HSE Dynamic', 2022, 96000, 14100, 'Hybrid', 'Automatic', 'Certified', 'SUV', 'Santorini Black', '3.0L Turbo I6 MHEV', 395, 5.7, 'AWD', 's1', '1563720223185-11003d516935', { f: ['lux', 'utility'] }],
  ['volvo-xc60-recharge-2023', 'Volvo', 'XC60', 'Recharge T8', 2023, 54300, 6800, 'Hybrid', 'Automatic', 'Certified', 'SUV', 'Denim Blue', '2.0L Turbo I4 PHEV', 455, 4.5, 'AWD', 's3', '1629897048514-3dd7414fe72a', { originalPrice: 58900, f: ['lux', 'ev'] }],
  ['toyota-rav4-hybrid-2024', 'Toyota', 'RAV4', 'Hybrid XSE', 2024, 36800, 15, 'Hybrid', 'Automatic', 'New', 'SUV', 'Lunar Rock', '2.5L I4 Hybrid', 219, 7.4, 'AWD', 's3', '1617469767053-d3b523a0b982', { f: ['tech', 'utility'] }],
  ['toyota-camry-xse-2023', 'Toyota', 'Camry', 'XSE', 2023, 31200, 11300, 'Petrol', 'Automatic', 'Used', 'Sedan', 'Predawn Gray', '2.5L I4', 206, 7.6, 'FWD', 's5', '1621007947382-bb3c3994e3fb', { f: ['tech'] }],
  ['honda-crv-2022', 'Honda', 'CR-V', 'EX-L', 2022, 29900, 24700, 'Petrol', 'Automatic', 'Used', 'SUV', 'Platinum White', '1.5L Turbo I4', 190, 8.1, 'AWD', 's4', '1519641471654-76ce0107ad1b', { originalPrice: 31900, f: ['utility', 'tech'] }],
  ['hyundai-elantra-n-line-2023', 'Hyundai', 'Elantra', 'N Line', 2023, 24600, 8400, 'Petrol', 'Automatic', 'Used', 'Sedan', 'Phantom Black', '1.6L Turbo I4', 201, 6.9, 'FWD', 's5', '1619767886558-efdc259cde1a', { f: ['tech'] }],
  ['vw-polo-gti-2021', 'Volkswagen', 'Polo', 'GTI', 2021, 22400, 18900, 'Petrol', 'Manual', 'Used', 'Hatchback', 'Reef Blue', '2.0L Turbo I4', 204, 6.5, 'FWD', 's4', '1541899481282-d53bffe3c35d', { f: ['sport'] }],
  ['fiat-500e-2024', 'Fiat', '500e', 'La Prima', 2024, 32500, 10, 'Electric', 'Automatic', 'New', 'Hatchback', 'Celestial Blue', 'Single-Motor Electric', 117, 8.5, 'FWD', 's3', '1549317661-bd32c8ce0db2', { originalPrice: 34100, f: ['ev'] }],
  ['ford-mustang-gt-2022', 'Ford', 'Mustang', 'GT Premium', 2022, 44900, 12800, 'Petrol', 'Manual', 'Used', 'Coupe', 'Shadow Black', '5.0L V8', 450, 4.3, 'RWD', 's4', '1494976388531-d1058494cdd8', { f: ['sport'] }],
  ['chevrolet-camaro-ss-2021', 'Chevrolet', 'Camaro', '2SS', 2021, 41200, 16700, 'Petrol', 'Automatic', 'Used', 'Coupe', 'Riverside Blue', '6.2L V8', 455, 4.0, 'RWD', 's5', '1552519507-da3b142c6e3d', { f: ['sport'] }],
  ['dodge-challenger-srt-2021', 'Dodge', 'Challenger', 'SRT Hellcat', 2021, 58700, 9900, 'Petrol', 'Automatic', 'Used', 'Coupe', 'Pitch Black', '6.2L Supercharged V8', 717, 3.6, 'RWD', 's1', '1626668893632-6f3a4466d22f', { originalPrice: 62900, f: ['sport'] }],
  ['ford-expedition-2022', 'Ford', 'Expedition', 'Platinum', 2022, 57900, 26300, 'Petrol', 'Automatic', 'Used', 'SUV', 'Star White', '3.5L Twin-Turbo V6', 400, 6.0, 'AWD', 's4', '1533473359331-0135ef1b58bf', { f: ['utility', 'lux'] }],
  ['jaguar-f-type-r-2021', 'Jaguar', 'F-Type', 'R Coupe', 2021, 79800, 11400, 'Petrol', 'Automatic', 'Used', 'Coupe', 'Firenze Red', '5.0L Supercharged V8', 575, 3.5, 'AWD', 's6', '1507136566006-cfc505b114fc', { f: ['sport', 'lux'] }],
  ['rolls-royce-wraith-2019', 'Rolls-Royce', 'Wraith', 'Black Badge', 2019, 239000, 8800, 'Petrol', 'Automatic', 'Certified', 'Coupe', 'Arctic White', '6.6L Twin-Turbo V12', 624, 4.3, 'RWD', 's6', '1631295868223-63265b40d9e4', { featured: true, f: ['lux'] }],
  ['bentley-continental-gt-2021', 'Bentley', 'Continental GT', 'V8', 2021, 214000, 7300, 'Petrol', 'Automatic', 'Used', 'Coupe', 'Onyx', '4.0L Twin-Turbo V8', 542, 3.9, 'AWD', 's6', '1618418721668-0d1f72aa4bab', { originalPrice: 229000, f: ['lux', 'tech'] }],
]

const CITIES = { s1: 'Los Angeles, CA', s2: 'Miami, FL', s3: 'Austin, TX', s4: 'Seattle, WA', s5: 'Chicago, IL', s6: 'New York, NY' }
const DAY = 86_400_000

function describe(v) {
  const usage = v.mileage < 100 ? 'brand new and ready for delivery' : v.mileage < 8000 ? 'barely run-in' : 'carefully driven and fully serviced'
  return [
    `This ${v.year} ${v.make} ${v.model} ${v.trim} in ${v.color} is ${usage}. Powered by the ${v.engine} producing ${v.horsepower} hp, it reaches 60 mph in ${v.acceleration} seconds and sends power through ${v.transmission === 'Manual' ? 'a precise manual gearbox' : 'a smooth automatic transmission'} to ${v.drivetrain === 'AWD' ? 'all four wheels' : v.drivetrain === 'RWD' ? 'the rear wheels' : 'the front wheels'}.`,
    `The car comes with a clean title, ${v.owners === 1 ? 'one previous owner' : `${v.owners} previous owners`} and a complete service history. Our inspection team verified ${v.inspectionPoints} points, including paint depth, tire tread, brake wear and an OBD diagnostic scan — the full report is available on request.`,
    `Delivery can be arranged nationwide in fully enclosed transport. Financing and trade-in options are available through Motora's partner network.`,
  ]
}

export const vehicles = RAW.map((r, i) => {
  const [id, make, model, trim, year, price, mileage, fuel, transmission, condition, body, color, engine, horsepower, acceleration, drivetrain, sellerId, photo, extra] = r
  const v = {
    id, make, model, trim, year, price, mileage, fuel, transmission, condition, body, color, engine, horsepower, acceleration, drivetrain, sellerId,
    location: CITIES[sellerId],
    image: img(photo, 900),
    images: galleryOf(photo, 1600, 1000),
    thumbs: galleryOf(photo, 240, 150, 60),
    featured: !!extra.featured,
    originalPrice: extra.originalPrice ?? null,
    owners: condition === 'New' ? 0 : (i % 3) + 1,
    accidentFree: i % 7 !== 3,
    inspectionPoints: 150 + (i % 4) * 10,
    seats: body === 'Coupe' || body === 'Convertible' ? (horsepower > 500 ? 2 : 4) : body === 'SUV' && extra.f.includes('utility') ? 7 : 5,
    doors: body === 'Coupe' || body === 'Convertible' ? 2 : 4,
    vin: `•••••••••••${String(48213 + i * 731).padStart(6, '0')}`,
    listedAt: new Date(Date.now() - ((i * 37) % 29) * DAY - (2 + (i % 5)) * 3_600_000 - i * 17 * 60_000).toISOString(),
    views: 300 + ((i * 977) % 4200),
    features: extra.f.flatMap((k) => FEATURES[k]),
    tone: toneFor(color),
    hero: img(photo, 2000, 80),
  }
  v.description = describe(v)
  return v
})

export const MAKES = [...new Set(vehicles.map((v) => v.make))].sort()
export const modelsFor = (make) => [...new Set(vehicles.filter((v) => !make || v.make === make).map((v) => v.model))].sort()
export const FUELS = ['Petrol', 'Diesel', 'Hybrid', 'Electric']
export const TRANSMISSIONS = ['Automatic', 'Manual']
export const CONDITIONS = ['New', 'Certified', 'Used']
export const BODIES = ['Coupe', 'Sedan', 'SUV', 'Convertible', 'Hatchback', 'Wagon']
export const PRICE_BOUNDS = [0, 350000]
export const YEAR_BOUNDS = [2015, 2025]
