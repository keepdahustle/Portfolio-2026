import Hero from '@/components/Hero'
import About from '@/components/About'
import Services from '@/components/Services'
import Projects from '@/components/Projects'
import Marquee from '@/components/Marquee'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="w-full bg-[#0b0b0b]">
      <Hero />
      <Marquee text="creating innovative solutions across creative technology" speed={80} />
      <About />
      <Marquee text="bridging ai and design" speed={70} reverse />
      <Services />
      <Marquee text="30+ global projects delivered" speed={75} />
      <Projects />
      <Footer />
    </main>
  )
}

