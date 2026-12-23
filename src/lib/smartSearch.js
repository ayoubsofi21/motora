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

