'use client'

import { useT } from '@/lib/language-context'
import { resolveHref } from '@/lib/site'
import { Logo } from '@/components/Logo'
import { LangToggle } from '@/components/LangToggle'

export function Footer() {
  const t = useT().footer
  return (
    <footer className="border-t border-hairline bg-white">
      <div className="container-page py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-[14px] leading-relaxed text-ink-mute">{t.tagline}</p>
            <LangToggle className="mt-6" />
          </div>
          <nav aria-label={t.product}>
            <h3 className="eyebrow">{t.product}</h3>
            <ul className="mt-4 space-y-2.5">
              {t.productLinks.map(l => (
                <li key={l.href}>
                  <a href={l.href} className="text-[14px] text-ink-soft transition-colors hover:text-ink">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label={t.account}>
            <h3 className="eyebrow">{t.account}</h3>
            <ul className="mt-4 space-y-2.5">
              {t.accountLinks.map(l => (
                <li key={l.label}>
                  <a href={resolveHref(l.href)} className="text-[14px] text-ink-soft transition-colors hover:text-ink">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mt-12 flex flex-col gap-2 border-t border-hairline pt-6 text-[12.5px] text-ink-mute sm:flex-row sm:items-center sm:justify-between">
          <p>{t.copyright}</p>
          <p>{t.source}</p>
        </div>
      </div>
    </footer>
  )
}
