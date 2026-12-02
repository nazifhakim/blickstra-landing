import { NextResponse } from 'next/server'
import { z } from 'zod'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const Body = z.object({
  name: z.string().trim().min(1).max(120),
  company: z.string().trim().max(160).optional().default(''),
  email: z.string().trim().email().max(200),
  message: z.string().trim().min(5).max(4000),
  website: z.string().optional().default(''), // honeypot
})

// Small per-instance limiter: 5 messages / 10 minutes / IP. Good enough to blunt casual abuse.
const hits = new Map<string, number[]>()
function limited(ip: string): boolean {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter(t => now - t < 10 * 60_000)
  recent.push(now)
  hits.set(ip, recent)
  if (hits.size > 5000) hits.clear()
  return recent.length > 5
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

export async function POST(req: Request) {
  let json: unknown
  try {
    json = await req.json()
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 })
  }

  const parsed = Body.safeParse(json)
  if (!parsed.success) {
    const fields: Record<string, string> = {}
    for (const issue of parsed.error.issues) fields[String(issue.path[0] ?? 'form')] = issue.message
    return NextResponse.json({ ok: false, fields }, { status: 400 })
  }
  const { name, company, email, message, website } = parsed.data

  // Honeypot filled: pretend success, send nothing.
  if (website) return NextResponse.json({ ok: true })

  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
  if (limited(ip)) return NextResponse.json({ ok: false }, { status: 429 })

  const apiKey = process.env.RESEND_API_KEY
  const to = process.env.CONTACT_TO_EMAIL
  const from = process.env.CONTACT_FROM_EMAIL || 'Blickstra <alerts@blickstra.com>'
  if (!apiKey || !to) {
    console.error('[contact] RESEND_API_KEY or CONTACT_TO_EMAIL is not set; message not sent')
    return NextResponse.json({ ok: false }, { status: 503 })
  }

  const html = `
    <p><strong>${esc(name)}</strong>${company ? ` · ${esc(company)}` : ''}<br/>${esc(email)}</p>
    <p style="white-space:pre-wrap">${esc(message)}</p>
    <hr/><p style="color:#707070;font-size:12px">Sent from the blickstra.com contact form.</p>`

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `Blickstra contact: ${name}${company ? ` (${company})` : ''}`,
        html,
      }),
    })
    if (!res.ok) {
      console.error('[contact] Resend refused the message', res.status, await res.text().catch(() => ''))
      return NextResponse.json({ ok: false }, { status: 502 })
    }
    return NextResponse.json({ ok: true })
  } catch (e) {
    console.error('[contact] Resend request failed', e)
    return NextResponse.json({ ok: false }, { status: 502 })
  }
}
