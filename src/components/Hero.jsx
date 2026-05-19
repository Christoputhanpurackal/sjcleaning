import React from 'react'
import Logo from './Logo'

export default function Hero() {
  return (
    <section id="home" className="relative bg-cover bg-center" style={{ backgroundImage: "url('/poster.jpg')" }} aria-label="SJ Cleaning Service Hero">
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/45 to-black/60"></div>
      <div className="max-w-6xl mx-auto px-4 py-28 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="space-y-6 text-white">
            <div className="flex items-center gap-4">
              <Logo className="w-20 h-20" />
              <div>
                <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight animate-fade-in-up">SJ CLEANING SERVICE</h1>
                <p className="text-sm text-primary-200 font-semibold -mt-1">NO TIME TO CLEAN? NO WORRIES!</p>
              </div>
            </div>
            <p className="text-slate-100 max-w-lg animate-fade-in-up">Entrust the cleanliness of your home to our cleaning experts for the best results.</p>

            <div className="flex flex-wrap gap-3 mt-4">
              <a href="https://wa.me/917034071793" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-5 py-3 bg-green-500 text-white rounded-md shadow hover:opacity-95 transform transition">WhatsApp Book</a>
              <a href="tel:+917034071793" className="inline-flex items-center gap-2 px-5 py-3 bg-primary-600 text-white rounded-md shadow hover:opacity-95 transform transition">Call Now</a>
              <a href="#contact" className="inline-flex items-center gap-2 px-4 py-3 border border-white/30 text-white rounded-md hover:bg-white/5 transform transition">Contact</a>
            </div>
          </div>

          <div className="hidden md:block" />
        </div>
      </div>
    </section>
  )
}
