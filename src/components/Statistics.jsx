import React from 'react'

const stats = [
  { label: 'Homes Cleaned', value: '500+' },
  { label: 'Office Projects', value: '150+' },
  { label: 'Happy Customers', value: '100+' },
  { label: 'Support', value: '24/7' }
]

export default function Statistics() {
  return (
    <section className="py-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
          {stats.map((s) => (
            <div key={s.label} className="p-6 bg-primary-50 rounded-lg shadow">
              <div className="text-2xl font-bold text-primary-600">{s.value}</div>
              <div className="text-sm text-slate-600 mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
