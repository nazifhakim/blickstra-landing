'use client'

import { useState } from 'react'
import { Check, Minus } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useT } from '@/lib/language-context'
import { EligibilityBadge, type EligibilityLabel } from '@/components/Badge'

type Filter = 'all' | EligibilityLabel

/** Interactive sample of the My Tenders screen. All data is illustrative and labelled as such. */
export function ProductPane() {
  const t = useT().pane
  const [filter, setFilter] = useState<Filter>('all')

  const rows = t.rows.map(r => ({ ...r, label: r.label as EligibilityLabel }))
  const shown = filter === 'all' ? rows : rows.filter(r => r.label === filter)
  const count = (f: Filter) => (f === 'all' ? rows.length : rows.filter(r => r.label === f).length)
  const featured = rows[0]

  const filters: { key: Filter; text: string }[] = [
    { key: 'all', text: t.filters.all },
    { key: 'qualified', text: t.filters.qualified },
    { key: 'worth', text: t.filters.worth },
    { key: 'not', text: t.filters.not },
  ]

  return (
    <div className="overflow-hidden rounded-lg border border-night-line bg-night shadow-pane">
      {/* Window chrome */}
      <div className="flex items-center gap-3 border-b border-night-line bg-night-raised px-4 py-2.5">
        <div className="flex gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        </div>
        <div className="mx-auto min-w-0 flex-1 truncate rounded-[5px] bg-night px-3 py-1 text-center font-mono text-[11px] text-white/40 sm:max-w-sm sm:flex-none sm:basis-80">
          {t.url}
        </div>
        <span className="hidden font-mono text-[10px] uppercase tracking-wider text-white/35 sm:block">{t.sample}</span>
      </div>

      <div className="grid md:grid-cols-[1fr_320px]">
        {/* List */}
        <div className="min-w-0 border-night-line md:border-r">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-3 px-4 pb-3 pt-4 sm:px-5">
            <h2 className="text-[15px] font-medium text-white">{t.title}</h2>
            <div className="flex flex-wrap gap-1.5" role="group" aria-label={t.title}>
              {filters.map(f => (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => setFilter(f.key)}
                  aria-pressed={filter === f.key}
                  className={cn(
                    'rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-400',
                    filter === f.key ? 'bg-white text-night' : 'bg-white/[0.07] text-white/60 hover:bg-white/10 hover:text-white'
                  )}
                >
                  {f.text}
                  <span className={cn('ml-1.5 font-mono', filter === f.key ? 'text-night/50' : 'text-white/30')}>{count(f.key)}</span>
                </button>
              ))}
            </div>
          </div>

          <ul key={filter} className="divide-y divide-night-line border-t border-night-line">
            {shown.map(r => (
              <li key={r.title} className="animate-fade-up px-4 py-3.5 sm:px-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className={cn('text-[13.5px] font-medium leading-snug', r.label === 'not' ? 'text-white/45' : 'text-white')}>{r.title}</p>
                    <p className="mt-1 text-[12px] text-white/45">
                      {r.issuer}
                      <span className="mx-1.5 text-white/20">·</span>
                      {t.closes} <span className="font-mono text-white/60">{r.closes}</span>
                    </p>
                  </div>
                  <EligibilityBadge label={r.label} text={t.labels[r.label]} />
                </div>
                <p className="mt-2 text-[12px] leading-snug text-white/40">{r.reason}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* Detail */}
        <aside className="hidden border-t border-night-line bg-night-raised/50 p-5 md:block md:border-t-0" aria-label={t.detailTitle}>
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/35">{t.detailTitle}</p>
          <p className="mt-2 text-[13.5px] font-medium leading-snug text-white">{featured.title}</p>
          <EligibilityBadge label="qualified" text={t.labels.qualified} className="mt-3" />
          <ul className="mt-5 space-y-3.5">
            {t.detailRows.map(d => (
              <li key={d.k} className="flex gap-2.5">
                <span
                  className={cn(
                    'mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full',
                    d.ok ? 'bg-emerald-400/20 text-emerald-300' : 'bg-white/10 text-white/40'
                  )}
                  aria-hidden
                >
                  {d.ok ? <Check className="h-2.5 w-2.5" strokeWidth={3} /> : <Minus className="h-2.5 w-2.5" strokeWidth={3} />}
                </span>
                <div>
                  <p className="text-[11px] text-white/40">{d.k}</p>
                  <p className="text-[12.5px] leading-snug text-white/85">{d.v}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-6 border-t border-night-line pt-4 text-[11.5px] text-white/35">{t.detailNote}</p>
        </aside>
      </div>
    </div>
  )
}
