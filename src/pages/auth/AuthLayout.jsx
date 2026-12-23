import Logo from '../../components/layout/Logo'
import { img } from '../../data/images'
import { TONES } from '../../data/tones'

export default function AuthLayout({ title, subtitle, children, footer }) {
  const t = TONES.oxblood
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="flex flex-col px-5 py-6 sm:px-10">
        <div className="flex items-center justify-between border-b border-line pb-5"><Logo /><span className="label">Members</span></div>
        <div className="mx-auto flex w-full max-w-[420px] flex-1 flex-col justify-center py-14">
          <h1 className="display text-[56px] sm:text-[64px]">{title}</h1>
          {subtitle && <p className="mt-4 text-[15px] leading-relaxed text-muted">{subtitle}</p>}
          <div className="mt-10">{children}</div>
          {footer && <div className="mt-10 border-t border-line pt-5 text-[14px] text-muted">{footer}</div>}
        </div>
        <p className="text-[12px] text-subtle">© {new Date().getFullYear()} Motora · Demonstration environment</p>
      </div>
      <div className="relative hidden overflow-hidden lg:block" style={{ backgroundColor: t.bg, color: t.fg }}>
        <img src={img('1592198084033-aade902d1aae', 1600, 80)} alt="" className="absolute inset-0 size-full object-cover opacity-75 mix-blend-luminosity" />
        <div className="absolute inset-0" style={{ background: `linear-gradient(to top, ${t.deep} 10%, transparent 65%)` }} />
        <figure className="absolute inset-x-0 bottom-0 p-14">
          <blockquote className="display max-w-lg text-[44px] leading-[1.05]">“Inspected, bid twice, and it was in my driveway eight days later.”</blockquote>
          <figcaption className="mt-6 text-[11px] font-medium uppercase tracking-[0.16em]" style={{ color: t.muted }}>Jordan K. — Ferrari F8 Tributo, won at auction</figcaption>
        </figure>
      </div>
    </div>
  )
}
