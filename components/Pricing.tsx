'use client'

import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useT } from '@/lib/language-context'
import { resolveHref } from '@/lib/site'
import { Reveal } from '@/components/Reveal'

export function Pricing() {
  const t = useT().pricing
  return (
    <section id="pricing" className="border-t border-hairline bg-canvas-soft py-24 sm:py-32">
      <div className="container-page">
        <Reveal className="max-w-3xl">
          <p className="eyebrow">{t.label}</p>
          <h2 className="mt-4 text-3xl font-medium tracking-display text-ink sm:text-5xl sm:leading-[1.08]">{t.heading}</h2>
          <p className="mt-5 text-lg text-ink-mute">{t.sub}</p>
        </Reveal>

        <div className="mt-14 grid items-stretch gap-4 lg:grid-cols-3">
          {t.plans.map((p, i) => {
            const hi = 'highlight' in p && p.highlight
            return (
              <Reveal key={p.name} delay={i * 0.07} className="h-full">
                <article className={cn('relative flex h-full flex-col rounded-lg border p-7 sm:p-8', hi ? 'border-night bg-night text-white' : 'border-hairline bg-white')}>
                  {hi && (
                    <span className="absolute right-6 top-6 rounded-full bg-emerald-400 px-2.5 py-0.5 text-[11px] font-medium text-night">{t.popular}</span>
                  )}
                  <h3 className={cn('text-[17px] font-medium', hi ? 'text-white' : 'text-ink')}>{p.name}</h3>
                  <p className={cn('mt-1.5 text-[14px]', hi ? 'text-white/55' : 'text-ink-mute')}>{p.blurb}</p>
                  <p className="mt-7 flex items-baseline gap-2">
                    <span className="font-mono text-5xl font-medium tracking-tight">{p.price}</span>
                    <span className={cn('text-[13px]', hi ? 'text-white/50' : 'text-ink-mute')}>{p.per}</span>
                  </p>

                  <ul className="mt-8 flex-1 space-y-3.5">
                    {p.features.map(raw => {
                      const [text, flag] = raw.split('|')
                      return (
                        <li key={raw} className="flex gap-2.5 text-[14.5px] leading-snug">
                          <Check className={cn('mt-0.5 h-4 w-4 shrink-0', hi ? 'text-emerald-400' : 'text-emerald-600')} strokeWidth={2.5} aria-hidden />
                          <span className={hi ? 'text-white/85' : 'text-ink-soft'}>
                            {text}
                            {flag === 'soon' && (
                              <span className={cn('ml-2 rounded-full px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wide', hi ? 'bg-white/10 text-white/60' : 'bg-canvas-soft text-ink-mute ring-1 ring-hairline')}>
                                {t.soon}
                              </span>
                            )}
                          </span>
                        </li>
                      )
                    })}
                  </ul>

                  <a href={resolveHref(p.href)} className={cn('mt-9 w-full', hi ? 'btn-primary' : p.href === 'signup' ? 'btn-night' : 'btn-outline')}>
                    {p.cta}
                  </a>
                </article>
              </Reveal>
            )
          })}
        </div>

        <p className="mt-8 max-w-2xl text-[13px] leading-relaxed text-ink-mute">{t.note}</p>
      </div>
    </section>
  )
}
