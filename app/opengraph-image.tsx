import { ImageResponse } from 'next/og'

export const alt = 'Blickstra: Strategic Tender Intelligence for Malaysian Contractors'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: '#0d1a12', padding: 72, color: '#fff' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ width: 40, height: 40, borderRadius: 10, background: '#3ecf8e' }} />
          <div style={{ fontSize: 28, letterSpacing: 6, fontWeight: 600 }}>BLICKSTRA</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 76, fontWeight: 600, lineHeight: 1.05, letterSpacing: -2 }}>Strategic tender intelligence</div>
          <div style={{ fontSize: 76, fontWeight: 600, lineHeight: 1.05, letterSpacing: -2, color: '#3ecf8e' }}>for Malaysian contractors</div>
        </div>
        <div style={{ fontSize: 26, color: 'rgba(255,255,255,0.55)' }}>See which tenders you can bid on. Qualified · Worth a look · Not qualified</div>
      </div>
    ),
    size,
  )
}
