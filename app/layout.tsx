import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import { Providers } from '@/components/Providers'
import { messages } from '@/lib/messages'
import { SITE_URL } from '@/lib/site'
import './globals.css'

// Self-hosted variable fonts (SIL OFL): no request to Google at build or run time.
const inter = localFont({
  src: './fonts/Inter-latin.woff2',
  variable: '--font-inter',
  weight: '100 900',
  display: 'swap',
})
const mono = localFont({
  src: './fonts/JetBrainsMono-latin.woff2',
  variable: '--font-mono',
  weight: '100 800',
  display: 'swap',
})

const en = messages.en.meta

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: en.title,
  description: en.description,
  alternates: { canonical: '/' },
  openGraph: {
    title: en.title,
    description: en.description,
    url: SITE_URL,
    siteName: 'Blickstra',
    type: 'website',
    locale: 'en_MY',
  },
  twitter: { card: 'summary_large_image', title: en.title, description: en.description },
  icons: { icon: '/favicon.svg' },
}

export const viewport: Viewport = {
  themeColor: '#ffffff',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable}`}>
      <body className="bg-white font-sans text-ink antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
