import { Check, Eye, Minus } from 'lucide-react'
import { cn } from '@/lib/utils'

export type EligibilityLabel = 'qualified' | 'worth' | 'not'

const icon = { qualified: Check, worth: Eye, not: Minus } as const

/** Eligibility badge. `tone="dark"` is for the dark product pane, `tone="light"` for white surfaces. No red or amber, by design. */
export function EligibilityBadge({
  label,
  text,
  tone = 'dark',
  className,
}: {
  label: EligibilityLabel
  text: string
  tone?: 'dark' | 'light'
  className?: string
}) {
  const Icon = icon[label]
  const styles =
    tone === 'dark'
      ? {
          qualified: 'bg-emerald-400/15 text-emerald-300 ring-emerald-400/30',
          worth: 'bg-white/10 text-zinc-200 ring-white/15',
          not: 'bg-transparent text-zinc-500 ring-white/10',
        }
      : {
          qualified: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
          worth: 'bg-canvas-soft text-ink-soft ring-hairline-strong',
          not: 'bg-white text-ink-faint ring-hairline',
        }
  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full px-2 py-0.5 text-[11px] font-medium ring-1 ring-inset',
        styles[label],
        className
      )}
    >
      <Icon className="h-3 w-3" strokeWidth={2.5} aria-hidden />
      {text}
    </span>
  )
}
