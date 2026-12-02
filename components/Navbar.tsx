'use client'

import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useT } from '@/lib/language-context'
import { LOGIN_URL, SIGNUP_URL } from '@/lib/site'
import { Logo } from '@/components/Logo'
import { LangToggle } from '@/components/LangToggle'

export function Navbar() {
  const t = useT().nav
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-[background,border-color] duration-200',
        scrolled || open ? 'border-b border-hairline bg-white/90 backdrop-blur-md' : 'border-b border-transparent bg-transparent'
      )}
    >
      <div className="container-page flex h-16 items-center justify-between">
        <a href="#top" aria-label="Blickstra" className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-500">
          <Logo />
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {t.links.map(l => (
            <a key={l.href} href={l.href} className="text-sm text-ink-mute transition-colors hover:text-ink">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <LangToggle />
          <a href={LOGIN_URL} className="px-1 text-sm font-medium text-ink-soft transition-colors hover:text-ink">
            {t.login}
          </a>
          <a href={SIGNUP_URL} className="btn-primary">
            {t.cta}
          </a>
        </div>

        <button
          type="button"
          className="-mr-2 p-2 md:hidden"
          onClick={() => setOpen(o => !o)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={t.menu}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div id="mobile-menu" className="border-t border-hairline bg-white md:hidden">
          <div className="container-page space-y-1 py-4">
            {t.links.map(l => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="block rounded-sm px-2 py-2.5 text-[15px] font-medium text-ink-soft hover:bg-canvas-soft"
              >
                {l.label}
              </a>
            ))}
            <div className="flex items-center justify-between pt-3">
              <LangToggle />
              <a href={LOGIN_URL} className="text-sm font-medium text-ink-soft">
                {t.login}
              </a>
            </div>
            <a href={SIGNUP_URL} className="btn-primary mt-2 w-full">
              {t.cta}
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
