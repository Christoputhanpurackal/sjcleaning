import React from 'react'

export default function Contact() {
  return (
    <section className="py-16">
      <div className="max-w-5xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h2 className="text-2xl font-bold">Contact Us</h2>
          <p className="mt-2 text-slate-600">Reach out for bookings, inquiries, or quotes.</p>

          <div className="mt-6 space-y-3">
            <div><strong>Phone:</strong> <a href="tel:+917034071793" className="text-primary-600">+91 7034071793</a>, <a href="tel:+919809839550" className="text-primary-600">+91 9809839550</a></div>
            <div><strong>Email:</strong> <a href="mailto:sjcleaningservice2026@gmail.com" className="text-primary-600">sjcleaningservice2026@gmail.com</a></div>
            <div><strong>Instagram:</strong> <a href="https://instagram.com/sj.cleaningservice" target="_blank" rel="noreferrer" className="text-primary-600">@sj.cleaningservice</a></div>
            <div><strong>Address:</strong> Neyyattinkara, Thiruvananthapuram, Kerala, India</div>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold">Find us</h3>
          <div className="mt-4 rounded-md overflow-hidden shadow">
            <iframe title="SJ Cleaning Service location" src="https://www.google.com/maps?q=Neyyattinkara,+Thiruvananthapuram,+Kerala&output=embed" className="w-full h-64 border-0"></iframe>
          </div>
        </div>
      </div>
    </section>
  )
}
