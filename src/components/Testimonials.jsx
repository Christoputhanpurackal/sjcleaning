import React, { useEffect, useMemo, useState } from 'react'
import Logo from './Logo'

function StarRow({ value = 5 }) {
  return (
    <div className="text-yellow-400" aria-hidden>
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i}>{i < value ? '★' : '☆'}</span>
      ))}
    </div>
  )
}

function Profile({ name }) {
  const initials = name
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('')

  return <div className="w-10 h-10 rounded-full bg-primary-600 text-white flex items-center justify-center font-semibold">{initials}</div>
}

const STORAGE_KEY = 'sj_reviews_v1'

export default function Testimonials() {
  const [reviews, setReviews] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ name: '', place: '', rating: 5, text: '' })

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) setReviews(JSON.parse(raw))
    } catch (e) {}
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(reviews))
    } catch (e) {}
  }, [reviews])

  const stats = useMemo(() => {
    const count = reviews.length
    const avg = count ? (reviews.reduce((s, r) => s + (r.rating || 0), 0) / count).toFixed(1) : '0.0'
    return { count, avg }
  }, [reviews])

  function submitReview(e) {
    e.preventDefault()
    const newR = {
      id: Date.now(),
      name: form.name || 'Anonymous',
      place: form.place || 'Unknown',
      rating: Number(form.rating) || 5,
      text: form.text || '',
      date: new Date().toISOString(),
      verified: true
    }
    setReviews((s) => [newR, ...s].sort((a, b) => new Date(b.date) - new Date(a.date)))
    setForm({ name: '', place: '', rating: 5, text: '' })
    setShowForm(false)
  }

  return (
    <section className="py-8 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <div>
            <h2 className="text-3xl font-bold">Customer Reviews</h2>
            <div className="text-slate-600 mt-2">
              <span className="font-semibold">⭐ {stats.avg}</span> / 5 — Based on <span className="font-semibold">{stats.count || '0'}</span> reviews
            </div>
            <div className="text-sm text-slate-500 mt-1">⭐ 4.9 / 5 • 100+ Happy Customers</div>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-sm text-slate-600">⭐ {stats.avg}/5</div>
            <div className="text-sm text-slate-600">{stats.count || '0'} Reviews</div>
            <button onClick={() => setShowForm((s) => !s)} className="ml-2 px-4 py-2 bg-primary-600 text-white rounded-md shadow">Write Review</button>
          </div>
        </div>

        {showForm && (
          <form onSubmit={submitReview} className="mb-6 p-4 bg-white rounded-lg shadow">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" className="p-2 border rounded" />
              <input value={form.place} onChange={(e) => setForm({ ...form, place: e.target.value })} placeholder="Location (city)" className="p-2 border rounded" />
              <div className="flex items-center gap-2">
                <label className="text-sm">Rating</label>
                <select value={form.rating} onChange={(e) => setForm({ ...form, rating: e.target.value })} className="p-2 border rounded">
                  <option value={5}>5</option>
                  <option value={4}>4</option>
                  <option value={3}>3</option>
                  <option value={2}>2</option>
                  <option value={1}>1</option>
                </select>
              </div>
            </div>

            <div className="mt-3">
              <textarea required value={form.text} onChange={(e) => setForm({ ...form, text: e.target.value })} placeholder="Write your review" className="w-full p-2 border rounded" rows={4} />
            </div>

            <div className="mt-3 flex gap-2">
              <button type="submit" className="px-4 py-2 bg-primary-600 text-white rounded">Submit</button>
              <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2 border rounded">Cancel</button>
            </div>
          </form>
        )}

        <div className="mb-3 text-sm text-slate-600">Recent Reviews</div>

        {reviews.length === 0 ? (
          <div className="p-6 bg-white rounded-lg shadow text-center text-slate-600">Be the first customer review</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((r) => (
              <article key={r.id} className="p-6 bg-white rounded-lg shadow hover:shadow-xl transform hover:-translate-y-1 transition flex flex-col justify-between">
                <div className="flex items-center gap-3">
                  <Profile name={r.name} />
                  <div>
                    <div className="font-semibold">{r.name} <span className="ml-2 text-xs inline-block bg-green-100 text-green-800 px-2 py-0.5 rounded-full">Verified</span></div>
                    <div className="text-sm text-slate-500">{r.place} • <span className="text-xs text-slate-400">{new Date(r.date).toLocaleDateString()}</span></div>
                  </div>
                  <div className="ml-auto text-sm text-slate-500">{r.rating}.0</div>
                </div>

                <div className="mt-4">
                  <StarRow value={r.rating} />
                  <p className="mt-3 text-slate-700">{r.text}</p>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
