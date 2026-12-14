import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import './globals.css'

// Self-hosted variable font (SIL OFL): no request to Google at build or run time.
const inter = localFont({
  src: './fonts/Inter-latin.woff2',
  variable: '--font-inter',
  weight: '100 900',
  display: 'swap',
})

const title = 'Blickstra: Malaysian public tenders your company qualifies for'
const description =
  'Government ministries and agencies, GLCs, local councils, universities and more: 40+ portals gathered into one list, each tender checked against your CIDB grade and MOF codes, best matches first.'
const images = [{ url: '/og.png', width: 1200, height: 630 }]

export const metadata: Metadata = {
  metadataBase: new URL('https://blickstra.com'),
  title,
  description,
  alternates: { canonical: '/' },
  openGraph: { title, description, url: '/', siteName: 'Blickstra', type: 'website', locale: 'en_MY', images },
  twitter: { card: 'summary_large_image', title, description, images },
  icons: { icon: '/favicon.svg', apple: '/apple-touch-icon.png' },
}

export const viewport: Viewport = { themeColor: '#ffffff', width: 'device-width', initialScale: 1 }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  )
}
