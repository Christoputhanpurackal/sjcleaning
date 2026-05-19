import React from 'react'
import Logo from './Logo'

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-6">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-3">
          <Logo className="w-10 h-10" />
          <div>
            <div className="font-bold">SJ Cleaning Service</div>
            <div className="text-sm text-slate-300">Neyyattinkara, Thiruvananthapuram, Kerala</div>
          </div>
        </div>
        <div className="text-sm text-slate-300">© {new Date().getFullYear()} SJ Cleaning Service — All rights reserved</div>
        <div className="space-x-3">
          <a href="#services" className="text-slate-300 hover:text-white">Services</a>
          <a href="#contact" className="text-slate-300 hover:text-white">Contact</a>
        </div>
      </div>
    </footer>
  )
}
