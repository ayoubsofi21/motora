import { img } from './images'

export const BRANDS = [
  { name: 'Porsche', country: 'Germany' }, { name: 'Ferrari', country: 'Italy' }, { name: 'Lamborghini', country: 'Italy' },
  { name: 'Mercedes-Benz', country: 'Germany' }, { name: 'BMW', country: 'Germany' }, { name: 'Audi', country: 'Germany' },
  { name: 'Tesla', country: 'USA' }, { name: 'Land Rover', country: 'UK' }, { name: 'Ford', country: 'USA' },
  { name: 'Toyota', country: 'Japan' }, { name: 'Rolls-Royce', country: 'UK' }, { name: 'Bentley', country: 'UK' },
]

export const TESTIMONIALS = [
  { name: 'Marcus Hale', role: 'Bought a 911 GT3', quote: 'The inspection report was more detailed than anything my dealer ever gave me. Car arrived exactly as described — enclosed transport, on the day promised.', rating: 5 },
  { name: 'Priya Raman', role: 'Sold a Model S Plaid', quote: 'Listed on a Tuesday, had three serious offers by Thursday. The pricing guidance was spot-on and the payout cleared in two days.', rating: 5 },
  { name: 'Diego Alvarez', role: 'Won an auction', quote: 'Live bidding felt fair and transparent — reserve status, full history, and the anti-sniping extension meant no last-second surprises.', rating: 5 },
]

export const TEAM = [
  { name: 'Elena Vasquez', role: 'Co-founder & CEO', photo: img('1494790108377-be9c29b29330', 400) },
  { name: 'James Whitaker', role: 'Head of Inspections', photo: img('1500648767791-00dcc994a43e', 400) },
  { name: 'Aiko Tanaka', role: 'Auction Operations', photo: img('1438761681033-6461ffad8d80', 400) },
  { name: 'Omar Haddad', role: 'Head of Product', photo: img('1507003211169-0a1dd7228f2d', 400) },
]

export const FAQS = [
  { q: 'How does Motora verify vehicles?', a: 'Every listing goes through a 150–200 point inspection by certified technicians, a title and lien check, and a history report before it is published.' },
  { q: 'Can I return a car I bought?', a: 'Fixed-price purchases include a 7-day / 250-mile return window. Auction wins are final once the inspection report is accepted.' },
  { q: 'What fees do buyers pay?', a: 'There are no buyer fees on fixed-price listings. Auction winners pay a 4.5% buyer premium, capped at $7,500.' },
  { q: 'How long does delivery take?', a: 'Most deliveries in the continental US arrive within 5–9 business days using fully enclosed transport.' },
]
