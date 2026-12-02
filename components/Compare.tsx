'use client'

import { Check, X } from 'lucide-react'
import { useT } from '@/lib/language-context'
import { Reveal } from '@/components/Reveal'

export function Compare() {
  const t = useT().compare
  return (
    <section className="py-24 sm:py-32">
      <div className="container-page">
        <Reveal className="max-w-3xl">
          <p className="eyebrow">{t.label}</p>
          <h2 className="mt-4 text-3xl font-medium tracking-display text-ink sm:text-5xl sm:leading-[1.08]">{t.heading}</h2>
          <p className="mt-5 text-lg text-ink-mute">{t.sub}</p>
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-lg border border-hairline bg-canvas-soft p-7 sm:p-9">
              <h3 className="text-[15px] font-medium text-ink-mute">{t.withoutTitle}</h3>
              <ul className="mt-6 space-y-4">
                {t.without.map(line => (
                  <li key={line} className="flex gap-3 text-[15px] leading-snug text-ink-mute">
                    <X className="mt-0.5 h-4 w-4 shrink-0 text-ink-faint" strokeWidth={2} aria-hidden />
                    {line}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="h-full rounded-lg bg-night p-7 sm:p-9">
              <h3 className="text-[15px] font-medium text-emerald-400">{t.withTitle}</h3>
              <ul className="mt-6 space-y-4">
                {t.with.map(line => (
                  <li key={line} className="flex gap-3 text-[15px] leading-snug text-white/85">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" strokeWidth={2.5} aria-hidden />
                    {line}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
