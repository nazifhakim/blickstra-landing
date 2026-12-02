'use client'

import { BarChart3, BellRing, Copy, Languages, Mail, ShieldCheck } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useT } from '@/lib/language-context'
import { Reveal } from '@/components/Reveal'

const icons = [ShieldCheck, Copy, Languages, Mail, BellRing, BarChart3]

export function Features() {
  const t = useT().features
  return (
    <section id="features" className="py-24 sm:py-32">
      <div className="container-page">
        <Reveal className="max-w-3xl">
          <p className="eyebrow">{t.label}</p>
          <h2 className="mt-4 text-3xl font-medium tracking-display text-ink sm:text-5xl sm:leading-[1.08]">{t.heading}</h2>
        </Reveal>

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {t.items.map((f, i) => {
            const Icon = icons[i]
            const pro = i === 4 || i === 5
            return (
              <Reveal key={f.title} delay={(i % 3) * 0.06} className={cn(f.wide && 'md:col-span-2')}>
                <article className={cn('flex h-full flex-col rounded-lg border p-7 sm:p-8', pro ? 'border-night bg-night text-white' : 'border-hairline bg-white')}>
                  <div className="flex items-center justify-between">
                    <span className={cn('flex h-9 w-9 items-center justify-center rounded-sm', pro ? 'bg-emerald-400 text-night' : 'bg-canvas-soft text-ink ring-1 ring-hairline')}>
                      <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden />
                    </span>
                    <span className={cn('font-mono text-[10px] uppercase tracking-[0.12em]', pro ? 'text-emerald-400' : 'text-ink-faint')}>{f.tag}</span>
                  </div>
                  <h3 className={cn('mt-8 text-xl font-medium tracking-tight2', pro ? 'text-white' : 'text-ink')}>{f.title}</h3>
                  <p className={cn('mt-2.5 max-w-xl text-[15px] leading-relaxed', pro ? 'text-white/65' : 'text-ink-mute')}>{f.body}</p>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
