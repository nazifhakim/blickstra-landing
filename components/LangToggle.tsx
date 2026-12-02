'use client'

import { cn } from '@/lib/utils'
import { useLang } from '@/lib/language-context'

export function LangToggle({ className, inverse = false }: { className?: string; inverse?: boolean }) {
  const { lang, setLang, t } = useLang()
  const opt = (value: 'en' | 'bm', label: string) => (
    <button
      type="button"
      onClick={() => setLang(value)}
      aria-pressed={lang === value}
      className={cn(
        'rounded-[4px] px-2.5 py-1 font-mono text-[11px] font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-500',
        lang === value
          ? inverse
            ? 'bg-white/15 text-white'
            : 'bg-white text-ink shadow-sm'
          : inverse
            ? 'text-white/50 hover:text-white'
            : 'text-ink-mute hover:text-ink'
      )}
    >
      {label}
    </button>
  )
  return (
    <div
      role="group"
      aria-label={t.nav.langLabel}
      className={cn('inline-flex items-center gap-0.5 rounded-sm p-0.5', inverse ? 'bg-white/10' : 'bg-canvas-soft ring-1 ring-hairline', className)}
    >
      {opt('en', 'EN')}
      {opt('bm', 'BM')}
    </div>
  )
}
