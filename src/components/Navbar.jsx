import React, { useState } from 'react'
import Logo from './Logo'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed w-full z-40 bg-white/70 backdrop-blur-md shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <a href="#home" className="flex items-center gap-3">
            <Logo className="w-12 h-12" />
            <div>
              <div className="text-lg font-semibold">SJ Cleaning Service</div>
              <div className="text-xs text-slate-500 -mt-0.5">NO TIME TO CLEAN? NO WORRIES!</div>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-6">
            <a href="#home" className="text-slate-700 hover:text-primary-600">Home</a>
            <a href="#services" className="text-slate-700 hover:text-primary-600">Services</a>
            <a href="#about" className="text-slate-700 hover:text-primary-600">About</a>
            <a href="#contact" className="text-slate-700 hover:text-primary-600">Contact</a>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <a href="tel:+917034071793" className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-600/90">Call</a>
          </div>

          <button className="md:hidden p-2 rounded-md" onClick={() => setOpen(!open)} aria-label="menu">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-white/95 shadow-md">
          <div className="px-4 py-4 flex flex-col gap-3">
            <a href="#home" className="py-2" onClick={() => setOpen(false)}>Home</a>
            <a href="#services" className="py-2" onClick={() => setOpen(false)}>Services</a>
            <a href="#about" className="py-2" onClick={() => setOpen(false)}>About</a>
            <a href="#contact" className="py-2" onClick={() => setOpen(false)}>Contact</a>
          </div>
        </div>
      )}
    </header>
  )
}
