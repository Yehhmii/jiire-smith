import Navigation from '@/components/Navigation'
import HeroSection from '@/components/HeroSection'
import AboutSection from '@/components/AboutSection'
import MusicSection from '@/components/MusicSection'
import ShowsSection from '@/components/Showssection'
import MediaSection from '@/components/Mediasection'
import ContactSection from '@/components/Contactsection'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main>
      <Navigation />
      <HeroSection />
      <AboutSection />
      <MusicSection />
      <ShowsSection />
      <MediaSection />
      <ContactSection />
      <Footer />
    </main>
  )
}