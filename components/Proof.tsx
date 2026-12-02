'use client'

import { useT } from '@/lib/language-context'
import { Reveal } from '@/components/Reveal'

export function Proof() {
  const items = useT().proof
  return (
    <section aria-label="Key figures" className="mt-20 border-y border-hairline bg-canvas-soft">
      <Reveal className="container-page grid grid-cols-2 divide-hairline md:grid-cols-4 md:divide-x">
        {items.map((s, i) => (
          <div key={s.label} className={`px-2 py-8 sm:px-8 ${i % 2 === 1 ? '' : 'max-md:border-r max-md:border-hairline'} ${i < 2 ? 'max-md:border-b max-md:border-hairline' : ''}`}>
            <p className="font-mono text-3xl font-medium tracking-tight text-ink sm:text-4xl">{s.value}</p>
            <p className="mt-1.5 text-[13px] text-ink-mute">{s.label}</p>
          </div>
        ))}
      </Reveal>
    </section>
  )
}
