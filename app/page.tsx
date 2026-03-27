'use client'

import Navigation from '@/components/navigation'
import Hero from '@/components/hero'
import Services from '@/components/services'
import Pricing from '@/components/pricing'
import Testimonials from '@/components/testimonials'
import ServiceArea from '@/components/service-area'
import Footer from '@/components/footer'
import WhatsAppWidget from '@/components/whatsapp-widget'

export default function Home() {
  return (
    <main className="min-h-screen bg-background transition-colors duration-500">
      <div className="bg-baby-blue relative z-0 pb-12 overflow-hidden">
        <Navigation />
        <Hero />
        {/* Concave (Scooped) Divider - 'Utla' approach */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-10 pointer-events-none translate-y-[1px]">
          <svg
            viewBox="0 0 100 20"
            preserveAspectRatio="none"
            className="relative block w-full h-[60px] md:h-[100px] lg:h-[130px] fill-background"
          >
            <path d="M 0 20 Q 50 0 100 20 V 20 H 0 Z"></path>
          </svg>
        </div>
      </div>
      <Services />
      <Testimonials />
      <Pricing />
      <ServiceArea />
      <Footer />
      <WhatsAppWidget />
    </main>
  )
}
