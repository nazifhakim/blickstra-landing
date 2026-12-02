import { Navbar } from '@/components/Navbar'
import { Hero } from '@/components/Hero'
import { Proof } from '@/components/Proof'
import { Compare } from '@/components/Compare'
import { HowItWorks } from '@/components/HowItWorks'
import { Features } from '@/components/Features'
import { Portals } from '@/components/Portals'
import { Pricing } from '@/components/Pricing'
import { FAQ } from '@/components/FAQ'
import { Contact } from '@/components/Contact'
import { CTA } from '@/components/CTA'
import { Footer } from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Proof />
        <Compare />
        <HowItWorks />
        <Features />
        <Portals />
        <Pricing />
        <FAQ />
        <Contact />
        <CTA />
      </main>
      <Footer />
    </>
  )
}
