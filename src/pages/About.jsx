import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import Button from '../components/ui/Button'
import { SectionHeader } from '../components/ui/Misc'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { FAQS, TEAM } from '../data/content'
import { img } from '../data/images'
import { TONES } from '../data/tones'
import { cn } from '../lib/cn'

const PRINCIPLES = [
  ['Verified, always', 'No listing goes live without an inspection, title check and history report. If we can’t verify it, we don’t list it.'],
  ['Radically transparent', 'Every bid is public, reserve status is shown live, and our fees are printed on every page — never buried at checkout.'],
  ['Fair to both sides', 'Sellers get real market prices; buyers get escrow protection and a return window. Nobody should have to haggle with us.'],
  ['Run by enthusiasts', 'Our specialists have raced, restored and sold cars for decades. We know what to look for because we’ve owned them.'],
]

