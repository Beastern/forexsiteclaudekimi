import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Features from '@/components/Features'
import Performance from '@/components/Performance'
import Pricing from '@/components/Pricing'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-darker overflow-x-hidden">
      <Navbar />
      <Hero />
      <Features />
      <Performance />
      <Pricing />
      <Footer />
    </main>
  )
}
