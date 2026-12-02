'use client'

import { Plus } from 'lucide-react'
import { useT } from '@/lib/language-context'
import { Reveal } from '@/components/Reveal'

export function FAQ() {
  const t = useT().faq
  return (
    <section id="faq" className="py-24 sm:py-32">
      <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.7fr] lg:gap-20">
        <Reveal>
          <p className="eyebrow">{t.label}</p>
          <h2 className="mt-4 text-3xl font-medium tracking-display text-ink sm:text-5xl sm:leading-[1.08]">{t.heading}</h2>
        </Reveal>
        <Reveal delay={0.06}>
          <div className="divide-y divide-hairline border-y border-hairline">
            {t.items.map(f => (
              <details key={f.q} className="group">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-left [&::-webkit-details-marker]:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-500">
                  <span className="text-[16px] font-medium leading-snug text-ink">{f.q}</span>
                  <Plus className="mt-0.5 h-5 w-5 shrink-0 text-ink-faint transition-transform duration-200 group-open:rotate-45" aria-hidden />
                </summary>
                <p className="max-w-2xl pb-6 pr-10 text-[15px] leading-relaxed text-ink-mute">{f.a}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
