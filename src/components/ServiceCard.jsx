import React from 'react'

export default function ServiceCard({ title, desc, icon, ariaLabel }) {
  return (
    <div className="p-6 bg-white/80 rounded-xl shadow hover:shadow-lg transform hover:-translate-y-1 transition">
      <div className="w-14 h-14 rounded-md bg-primary-600 text-white flex items-center justify-center mb-4" aria-hidden>
        {icon}
      </div>
      <h3 className="text-lg font-semibold mb-1">{title}</h3>
      <p className="text-slate-600">{desc}</p>
    </div>
  )
}
