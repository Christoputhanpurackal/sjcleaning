import React from 'react'

const points = [
  { title: 'Trusted service', desc: 'Background-checked cleaners and reliable appointments.' },
  { title: 'Experienced cleaners', desc: 'Trained professionals with years of experience.' },
  { title: 'Affordable pricing', desc: 'Transparent and competitive rates.' },
  { title: 'Fast service', desc: 'Efficient teams that respect your time.' },
  { title: 'Customer satisfaction', desc: 'We prioritize your happiness and feedback.' }
]

export default function WhyChoose() {
  return (
    <section className="py-16 bg-gradient-to-b from-white to-slate-50">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center">Why Choose Us</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {points.map((p) => (
            <div key={p.title} className="p-6 bg-white rounded-lg shadow">
              <h3 className="font-semibold mb-2">{p.title}</h3>
              <p className="text-slate-600">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
