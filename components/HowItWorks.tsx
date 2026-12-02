'use client'

import { useT } from '@/lib/language-context'
import { Reveal } from '@/components/Reveal'
import { EligibilityBadge } from '@/components/Badge'

/** Small illustrative visuals for each step. Sample values only. */
function StepVisual({ index }: { index: number }) {
  const labels = useT().pane.labels
  if (index === 0) {
    return (
      <div className="rounded-lg border border-hairline bg-white p-4 shadow-lift">
        <div className="flex items-center justify-between gap-2">
          <p className="truncate text-[13px] font-medium text-ink">SAMPLE ELECTRICAL SDN BHD</p>
          <span className="rounded-[4px] bg-night px-1.5 py-0.5 font-mono text-[10px] text-emerald-400">G7</span>
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {['E04 · G7', 'E11 · G5', 'M15 · G3', 'B04 · G4'].map(c => (
            <span key={c} className="rounded-[4px] bg-canvas-soft px-1.5 py-0.5 font-mono text-[11px] text-ink-soft ring-1 ring-hairline">
              {c}
            </span>
          ))}
        </div>
      </div>
    )
  }
  if (index === 1) {
    return (
      <div className="rounded-lg border border-hairline bg-white p-4 shadow-lift">
        <div className="flex flex-wrap gap-1.5">
          {['Electrical', 'transformer', 'UPS', 'switchgear', 'pam air', 'genset'].map((k, i) => (
            <span
              key={k}
              className={`rounded-full px-2.5 py-1 text-[12px] font-medium ${i === 0 ? 'bg-night text-white' : 'bg-canvas-soft text-ink-soft ring-1 ring-hairline'}`}
            >
              {k}
            </span>
          ))}
        </div>
      </div>
    )
  }
  return (
    <div className="space-y-2 rounded-lg border border-hairline bg-white p-4 shadow-lift">
      <div className="flex items-center justify-between">
        <EligibilityBadge label="qualified" text={labels.qualified} tone="light" />
        <span className="font-mono text-[12px] text-ink-soft">2</span>
      </div>
      <div className="flex items-center justify-between">
        <EligibilityBadge label="worth" text={labels.worth} tone="light" />
        <span className="font-mono text-[12px] text-ink-soft">5</span>
      </div>
      <div className="flex items-center justify-between">
        <EligibilityBadge label="not" text={labels.not} tone="light" />
        <span className="font-mono text-[12px] text-ink-soft">1</span>
      </div>
    </div>
  )
}

export function HowItWorks() {
  const t = useT().how
  return (
    <section id="how" className="border-t border-hairline bg-canvas-soft py-24 sm:py-32">
      <div className="container-page">
        <Reveal className="max-w-3xl">
          <p className="eyebrow">{t.label}</p>
          <h2 className="mt-4 text-3xl font-medium tracking-display text-ink sm:text-5xl sm:leading-[1.08]">{t.heading}</h2>
        </Reveal>

        <ol className="mt-14 grid gap-6 md:grid-cols-3 md:gap-8">
          {t.steps.map((s, i) => (
            <li key={s.n}>
              <Reveal delay={i * 0.08} className="flex h-full flex-col">
                <div className="mb-6 flex items-center gap-3">
                  <span className="font-mono text-[13px] font-medium text-emerald-700">{s.n}</span>
                  <span className="h-px flex-1 bg-hairline-strong" aria-hidden />
                </div>
                <div className="min-h-[104px]">
                  <StepVisual index={i} />
                </div>
                <h3 className="mt-6 text-xl font-medium tracking-tight2 text-ink">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-mute">{s.body}</p>
                <p className="mt-4 font-mono text-[11px] text-ink-faint">{s.note}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
