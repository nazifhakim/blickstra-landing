'use client'

import { ArrowRight, Check } from 'lucide-react'
import { useT } from '@/lib/language-context'
import { SIGNUP_URL } from '@/lib/site'
import { ProductPane } from '@/components/ProductPane'
import { Reveal } from '@/components/Reveal'

export function Hero() {
  const t = useT().hero

  return (
    <section id="top" className="relative overflow-hidden pt-28 sm:pt-36">
      {/* Hairline grid, fading out downward. Structure, not decoration. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 [background-image:linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] [background-size:56px_56px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
      />
      <div className="container-page relative">
        <Reveal>
          <p className="inline-flex items-center gap-2 rounded-full border border-hairline bg-white px-3 py-1 font-mono text-[11px] text-ink-mute">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
            </span>
            {t.eyebrow}
          </p>
        </Reveal>

        <Reveal delay={0.05}>
          <h1 className="mt-6 max-w-5xl text-[40px] font-medium leading-[1.04] tracking-display text-ink sm:text-6xl lg:text-[68px]">
            {t.h1a}
            <br />
            <span className="text-ink-faint">{t.h1b}</span>
          </h1>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mt-6 max-w-2xl text-[17px] leading-relaxed text-ink-mute sm:text-lg">{t.sub}</p>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={SIGNUP_URL} className="btn-primary px-5 py-3 text-[15px]">
              {t.cta}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </a>
            <a href="#how" className="btn-outline px-5 py-3 text-[15px]">
              {t.ctaSecondary}
            </a>
          </div>
          <ul className="mt-6 flex flex-col gap-x-6 gap-y-2 text-[13px] text-ink-mute sm:flex-row">
            {t.trust.map(item => (
              <li key={item} className="flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-emerald-600" strokeWidth={2.5} aria-hidden />
                {item}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.2} className="mt-14 sm:mt-16">
          <ProductPane />
        </Reveal>
      </div>
    </section>
  )
}
