import React from 'react'

const steps = [
  { step: 'Step 1', title: 'Book Service' },
  { step: 'Step 2', title: 'Team Visit' },
  { step: 'Step 3', title: 'Cleaning Process' },
  { step: 'Step 4', title: 'Enjoy Clean Space' }
]

export default function Process() {
  return (
    <section className="py-16 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold">Our Process</h2>
        <p className="text-slate-600 mt-2">A simple, reliable process to get your place spotless.</p>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s, idx) => (
            <div key={s.step} className="p-6 bg-white rounded-lg shadow">
              <div className="text-sm text-primary-600 font-semibold">{s.step}</div>
              <div className="mt-2 font-bold">{s.title}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
