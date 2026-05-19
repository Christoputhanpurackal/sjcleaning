import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import About from './components/About'
import WhyChoose from './components/WhyChoose'
import Gallery from './components/Gallery'
import Testimonials from './components/Testimonials'
import Process from './components/Process'
import Statistics from './components/Statistics'
import BeforeAfter from './components/BeforeAfter'
import FAQ from './components/FAQ'
import Contact from './components/Contact'
import Footer from './components/Footer'
import FloatingWhatsApp from './components/FloatingWhatsApp'
import useReveal from './hooks/useReveal'

export default function App() {
  const heroRef = useReveal()
  const servicesRef = useReveal()
  const aboutRef = useReveal()
  const whyRef = useReveal()
  const processRef = useReveal()
  const statsRef = useReveal()
  const galleryRef = useReveal()
  const reviewsRef = useReveal()
  const contactRef = useReveal()

  return (
    <div className="font-sans text-slate-800 antialiased">
      <Navbar />
      <main className="mt-16">
        <div ref={heroRef} className="fade-in">
          <Hero />
        </div>

        <section id="services" ref={servicesRef} className="fade-in">
          <Services />
        </section>

        <section id="about" ref={aboutRef} className="fade-in">
          <About />
        </section>

        <section id="why" ref={whyRef} className="fade-in">
          <WhyChoose />
        </section>

        <section id="process" ref={processRef} className="fade-in">
          <Process />
        </section>

        <section id="statistics" ref={statsRef} className="fade-in">
          <Statistics />
        </section>

        <section id="gallery" ref={galleryRef} className="fade-in">
          <Gallery />
        </section>

        <section id="before-after" className="fade-in">
          <BeforeAfter />
        </section>

        <section id="faq" className="fade-in">
          <FAQ />
        </section>

        <section id="reviews" ref={reviewsRef} className="fade-in">
          <Testimonials />
        </section>

        <section id="contact" ref={contactRef} className="fade-in">
          <Contact />
        </section>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  )
}
