'use client'

import { ArrowRight } from 'lucide-react'
import { useT } from '@/lib/language-context'
import { LOGIN_URL, SIGNUP_URL } from '@/lib/site'
import { Reveal } from '@/components/Reveal'

export function CTA() {
  const t = useT().cta
  return (
    <section className="bg-night py-24 text-white sm:py-32">
      <Reveal className="container-page">
        <div className="max-w-3xl">
          <h2 className="text-3xl font-medium tracking-display sm:text-5xl sm:leading-[1.08]">{t.heading}</h2>
          <p className="mt-5 text-lg text-white/55">{t.sub}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href={SIGNUP_URL} className="btn-primary px-5 py-3 text-[15px]">
              {t.primary}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </a>
            <a href={LOGIN_URL} className="btn px-5 py-3 text-[15px] text-white ring-1 ring-inset ring-white/20 hover:bg-white/10">
              {t.secondary}
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
