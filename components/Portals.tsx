'use client'

import { useT } from '@/lib/language-context'
import { Reveal } from '@/components/Reveal'

export function Portals() {
  const t = useT().portals
  return (
    <section id="portals" className="bg-night py-24 text-white sm:py-32">
      <div className="container-page">
        <Reveal className="max-w-3xl">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-emerald-400">{t.label}</p>
          <h2 className="mt-4 text-3xl font-medium tracking-display sm:text-5xl sm:leading-[1.08]">{t.heading}</h2>
          <p className="mt-5 text-lg text-white/55">{t.sub}</p>
        </Reveal>

        <div className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {t.groups.map((g, gi) => (
            <Reveal key={g.title} delay={gi * 0.06}>
              <h3 className="border-b border-night-line pb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-white/40">{g.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {g.items.map(p => (
                  <li key={p} className="flex items-center gap-2.5 text-[14px] text-white/80">
                    <span className="h-1 w-1 shrink-0 rounded-full bg-emerald-400" aria-hidden />
                    {p}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <p className="mt-14 border-t border-night-line pt-6 font-mono text-[12px] text-white/35">{t.more}</p>
      </div>
    </section>
  )
}
