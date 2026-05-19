import React from 'react'

const faqs = [
  { q: 'How do I book?', a: 'Call or WhatsApp us using the buttons at the top, or use the contact section.' },
  { q: 'Do you clean offices?', a: 'Yes — we provide professional office cleaning services across Thiruvananthapuram.' },
  { q: 'Do you provide deep cleaning?', a: 'Yes — our deep cleaning service targets heavy dirt, stains, and sanitization.' }
]

export default function FAQ() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center">Frequently Asked Questions</h2>
        <div className="mt-6 space-y-3 max-w-3xl mx-auto">
          {faqs.map((f) => (
            <details key={f.q} className="p-4 rounded-lg shadow">
              <summary className="font-semibold cursor-pointer">{f.q}</summary>
              <div className="mt-2 text-slate-600">{f.a}</div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
