import NavBar from '@/components/NavBar'
import Hero from '@/components/Hero'
import Features from '@/components/Features'
import Benefits from '@/components/Benefits'
import FeatureCards from '@/components/FeatureCards'
import Pricing from '@/components/Pricing'
import Community from '@/components/Community'
import CTA from '@/components/CTA'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <NavBar />
      <Hero />
      <Features />
      <Benefits />
      <FeatureCards />
      <Pricing />
      <Community />
      <CTA />
      <Footer />
    </main>
  )
}



