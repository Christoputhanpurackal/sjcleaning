import React from 'react'
import ServiceCard from './ServiceCard'


const services = [
  {
    title: 'Home Cleaning',
    desc: 'Regular home cleaning and sanitization.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10l9-7 9 7v7a2 2 0 01-2 2h-4v-5H9v5H5a2 2 0 01-2-2v-7z" />
      </svg>
    )
  },
  {
    title: 'Office Cleaning',
    desc: 'Professional cleaning for offices and co-working spaces.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V7M8 7V4a2 2 0 012-2h4a2 2 0 012 2v3" />
      </svg>
    )
  },
  {
    title: 'Deep Cleaning',
    desc: 'In-depth cleaning for tough dirt and grime.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 11a4 4 0 106 0 4 4 0 00-6 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6" />
      </svg>
    )
  },
  {
    title: 'Window Cleaning',
    desc: 'Spotless window cleaning for clear views.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h18v4H3V3zM3 21h18v-4H3v4zM3 11h18v2H3v-2z" />
      </svg>
    )
  },
  {
    title: 'Garbage Area Cleaning',
    desc: 'We clean and clear garbage already accumulated at homes, offices, compounds, and customer locations to restore a clean and hygienic environment.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-1 12a2 2 0 01-2 2H8a2 2 0 01-2-2L5 7m5-4h4l1 4H9l1-4z" />
      </svg>
    )
  }
]

export default function Services() {
  return (
    <section className="py-16 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold">Our Services</h2>
          <p className="text-slate-600 mt-2">We provide a range of cleaning services tailored to your needs.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <ServiceCard key={s.title} title={s.title} desc={s.desc} icon={s.icon} ariaLabel={s.title} />
          ))}
        </div>
      </div>
    </section>
  )
}
