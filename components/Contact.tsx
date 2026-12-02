'use client'

import { useState } from 'react'
import { CheckCircle2 } from 'lucide-react'
import { useT } from '@/lib/language-context'
import { Reveal } from '@/components/Reveal'

type Status = 'idle' | 'sending' | 'ok' | 'error'

const field =
  'w-full rounded-sm border border-hairline-strong bg-white px-3 py-2.5 text-[15px] text-ink placeholder:text-ink-faint focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-400/30'

export function Contact() {
  const t = useT().contact
  const [status, setStatus] = useState<Status>('idle')
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form).entries())
    setStatus('sending')
    setFieldErrors({})
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (res.ok) {
        setStatus('ok')
        form.reset()
        return
      }
      if (res.status === 400) {
        const body = (await res.json().catch(() => null)) as { fields?: Record<string, string> } | null
        setFieldErrors(body?.fields ?? {})
      }
      setStatus('error')
    } catch {
      setStatus('error')
    }
  }

  const err = (name: string) =>
    fieldErrors[name] ? (
      <span role="alert" className="mt-1 block text-[12px] text-ink-mute">
        {t.errField}
      </span>
    ) : null

  return (
    <section id="contact" className="border-t border-hairline bg-canvas-soft py-24 sm:py-32">
      <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <Reveal>
          <p className="eyebrow">{t.label}</p>
          <h2 className="mt-4 text-3xl font-medium tracking-display text-ink sm:text-5xl sm:leading-[1.08]">{t.heading}</h2>
          <p className="mt-5 max-w-md text-lg text-ink-mute">{t.sub}</p>
          <dl className="mt-10 space-y-4 border-t border-hairline pt-6">
            {t.aside.map(a => (
              <div key={a.k} className="flex gap-6">
                <dt className="w-28 shrink-0 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-faint">{a.k}</dt>
                <dd className="text-[14px] text-ink-soft">{a.v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={0.06}>
          {status === 'ok' ? (
            <div className="rounded-lg border border-hairline bg-white p-8 sm:p-10" role="status">
              <CheckCircle2 className="h-6 w-6 text-emerald-600" aria-hidden />
              <p className="mt-4 text-xl font-medium text-ink">{t.okTitle}</p>
              <p className="mt-1.5 text-[15px] text-ink-mute">{t.okBody}</p>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="space-y-5 rounded-lg border border-hairline bg-white p-6 sm:p-8">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-[13px] font-medium text-ink-soft">{t.name}</span>
                  <input name="name" required maxLength={120} autoComplete="name" className={field} />
                  {err('name')}
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-[13px] font-medium text-ink-soft">
                    {t.company} <span className="font-normal text-ink-faint">({t.optional})</span>
                  </span>
                  <input name="company" maxLength={160} autoComplete="organization" className={field} />
                  {err('company')}
                </label>
              </div>
              <label className="block">
                <span className="mb-1.5 block text-[13px] font-medium text-ink-soft">{t.email}</span>
                <input name="email" type="email" required maxLength={200} autoComplete="email" className={field} />
                {err('email')}
              </label>
              <label className="block">
                <span className="mb-1.5 block text-[13px] font-medium text-ink-soft">{t.message}</span>
                <textarea name="message" required rows={5} maxLength={4000} className={field} />
                {err('message')}
              </label>
              {/* Honeypot: real visitors never see or fill this. */}
              <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden>
                <label>
                  Website
                  <input name="website" tabIndex={-1} autoComplete="off" />
                </label>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <button type="submit" disabled={status === 'sending'} className="btn-primary px-5 py-3 text-[15px] disabled:opacity-60">
                  {status === 'sending' ? t.sending : t.send}
                </button>
                {status === 'error' && (
                  <p role="alert" className="text-[13px] text-ink-mute">
                    <span className="font-medium text-ink">{t.errTitle}</span> {t.errBody}
                  </p>
                )}
              </div>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  )
}
