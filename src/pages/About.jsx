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

function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <div className="border-t border-ink/80">
      {FAQS.map((f, i) => (
        <div key={f.q} className="border-b border-line">
          <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i} className="flex w-full items-center justify-between gap-4 py-5 text-left">
            <span className={cn('font-display text-[26px] leading-tight', open === i && 'italic')}>{f.q}</span>
            <ChevronDown className={cn('size-5 shrink-0 transition-transform', open === i && 'rotate-180')} strokeWidth={1.25} />
          </button>
          <div className={cn('grid transition-all duration-500', open === i ? 'grid-rows-[1fr] pb-6' : 'grid-rows-[0fr]')}>
            <p className="max-w-2xl overflow-hidden text-[15px] leading-relaxed text-muted">{f.a}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

export default function About() {
  useDocumentTitle('About')
  const t = TONES.olive
  return (
    <div>
      <section className="container-x pt-10">
        <p className="label">About Motora</p>
        <h1 className="display mt-6 max-w-5xl text-[60px] sm:text-[104px]">The car marketplace we <span className="italic text-muted">wanted to buy from.</span></h1>
      </section>

      <section className="mt-16" style={{ backgroundColor: t.bg, color: t.fg }}>
        <div className="container-x grid grid-cols-1 gap-12 py-16 lg:grid-cols-12 lg:items-center">
          <img src={img('1494905998402-395d579af36f', 1600)} alt="Vintage Porsche parked at sunset" className="aspect-[4/3] w-full object-cover lg:col-span-7" style={{ backgroundColor: t.deep }} />
          <div className="lg:col-span-5">
            <p className="font-display text-[28px] leading-[1.3]">Motora started in 2019 in a San Francisco garage with a simple frustration: buying a great car online meant trusting blurry photos and vague descriptions.</p>
            <p className="mt-6 text-[15px] leading-relaxed" style={{ color: t.muted }}>Today we inspect every vehicle, publish every bid and hold every payment in escrow — so buyers and sellers can trade with confidence from anywhere in the country.</p>
            <dl className="mt-10 grid grid-cols-2">
              {[['48,000+', 'Cars sold'], ['$1.2B', 'Transaction volume'], ['4.9 / 5', 'Average rating'], ['120', 'Inspection partners']].map(([v, l], i) => (
                <div key={l} className={cn('border-t py-4', i % 2 && 'border-l pl-5')} style={{ borderColor: t.muted }}>
                  <dd className="font-display text-[44px] leading-none">{v}</dd>
                  <dt className="mt-2 text-[10.5px] uppercase tracking-[0.16em]" style={{ color: t.muted }}>{l}</dt>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="container-x mt-28">
        <SectionHeader index="01" eyebrow="Principles" title="What we don't compromise on" />
        <div className="grid border-l border-line sm:grid-cols-2 lg:grid-cols-4">
          {PRINCIPLES.map(([h, d], i) => (
            <div key={h} className="border-r border-b border-line p-6">
              <span className="text-[12px] text-muted tabular">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-10 text-[30px] leading-none">{h}</h3>
              <p className="mt-4 text-[14px] leading-relaxed text-muted">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="team" className="container-x mt-28 scroll-mt-24">
        <SectionHeader index="02" eyebrow="The specialists" title="People behind every inspection" action={<Button to="/contact?topic=careers" variant="link">We're hiring</Button>} />
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
          {TEAM.map((p) => (
            <figure key={p.name}>
              <img src={p.photo} alt={p.name} className="aspect-[4/5] w-full bg-sunken object-cover grayscale sepia-[0.25] transition duration-700 hover:grayscale-0 hover:sepia-0" loading="lazy" />
              <figcaption className="mt-4 border-t border-line pt-3"><p className="font-display text-[24px] leading-none">{p.name}</p><p className="mt-1 text-[13px] text-muted">{p.role}</p></figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="container-x mt-28 grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="label"><span className="mr-3">03</span>Questions</p>
          <h2 className="display mt-5 text-[52px]">Asked often, answered plainly.</h2>
          <p className="mt-4 text-[15px] text-muted">Can't find it here? Our team replies within an hour on business days.</p>
          <Button to="/contact" className="mt-8">Contact us</Button>
        </div>
        <div className="lg:col-span-8"><Faq /></div>
      </section>
    </div>
  )
}
