import React from 'react'

export default function BeforeAfter() {
  return (
    <section className="py-16">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold">Before / After Cleaning</h2>
        <p className="text-slate-600 mt-2">See the transformation after our expert cleaning services.</p>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-lg overflow-hidden shadow">
            <div className="relative h-64 bg-gray-100">
              <img src="/gallery/before.jpg" alt="Before cleaning" className="w-full h-full object-cover" onError={(e)=>{e.currentTarget.style.opacity='0.6'}} />
            </div>
            <div className="p-4 text-left">Before Cleaning</div>
          </div>

          <div className="rounded-lg overflow-hidden shadow">
            <div className="relative h-64 bg-gray-100">
              <img src="/gallery/after.jpg" alt="After cleaning" className="w-full h-full object-cover" onError={(e)=>{e.currentTarget.style.opacity='0.6'}} />
            </div>
            <div className="p-4 text-left">After Cleaning</div>
          </div>
        </div>
      </div>
    </section>
  )
}
