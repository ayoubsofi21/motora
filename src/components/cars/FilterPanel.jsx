import { RotateCcw } from 'lucide-react'
import { Chip, Select } from '../ui/Field'
import { BODIES, CONDITIONS, FUELS, MAKES, PRICE_BOUNDS, TRANSMISSIONS, YEAR_BOUNDS, modelsFor } from '../../data/vehicles'
import { compactPrice, formatNumber } from '../../lib/format'
import { TONES } from '../../data/tones'
import { COLOR_LABEL } from '../../lib/smartSearch'
import { cn } from '../../lib/cn'

const YEARS = Array.from({ length: YEAR_BOUNDS[1] - YEAR_BOUNDS[0] + 1 }, (_, i) => YEAR_BOUNDS[1] - i)
