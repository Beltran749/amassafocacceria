import HeroCarousel from "@/components/hero-carousel"
import QuickInfoBar from "@/components/quick-info-bar"
import Manifesto from "@/components/manifesto"
import FocacciaGrid from "@/components/focaccia-grid"
import WhyAmassa from "@/components/why-amassa"
import InstagramGallery from "@/components/instagram-gallery"
import Location from "@/components/location"
import FinalCTA from "@/components/final-cta"
import Footer from "@/components/footer"
import WhatsAppButton from "@/components/whatsapp-button"

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroCarousel />
      <QuickInfoBar />
      <Manifesto />
      <FocacciaGrid />
      <WhyAmassa />
      <InstagramGallery />
      <Location />
      <FinalCTA />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
