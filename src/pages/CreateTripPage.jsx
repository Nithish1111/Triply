import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useAuth } from '../contexts/AuthContext'

function generateInviteCode() {
  return Math.random().toString(36).substring(2, 10).toUpperCase()
}

export default function CreateTripPage() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [created, setCreated] = useState(null)
  const [copyLabel, setCopyLabel] = useState('Copy link')

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    const { data: trip, error: err } = await supabase.from('trips')
      .insert({ name, start_date: startDate || null, end_date: endDate || null, created_by: user.id, invite_code: generateInviteCode() })
      .select().single()
    if (err) { setError(err.message); setLoading(false); return }
    await supabase.from('trip_members').insert({ trip_id: trip.id, user_id: user.id })
    setCreated(trip)
    setLoading(false)
  }

  if (created) {
    const url = `${window.location.origin}/join/${created.invite_code}`
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center px-6 page-enter">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 text-center">
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-5 shadow-lg shadow-orange-100"
              style={{ background: 'linear-gradient(135deg, #F97316, #EA580C)' }}>🎉</div>
            <h2 className="text-2xl font-extrabold text-slate-900 mb-1">{created.name}</h2>
            <p className="text-slate-500 text-sm mb-7">Share the link below to invite your crew.</p>
            <div className="bg-orange-50 border border-orange-100 rounded-xl p-4 mb-5 text-left">
              <p className="text-xs font-semibold text-orange-400 uppercase tracking-wider mb-1.5">Invite link</p>
              <p className="text-orange-600 text-sm font-mono break-all leading-relaxed">{url}</p>
            </div>
            <div className="flex gap-3">
              <button onClick={() => { navigator.clipboard.writeText(url); setCopyLabel('Copied!'); setTimeout(() => setCopyLabel('Copy link'), 2000) }}
                className="flex-1 font-medium rounded-xl py-3 text-sm text-slate-700 border border-slate-200 hover:bg-slate-50 transition-all">
                {copyLabel}
              </button>
              <button onClick={() => navigate(`/trips/${created.id}`)}
                className="flex-1 font-semibold rounded-xl py-3 text-sm text-white transition-all hover:shadow-lg hover:shadow-orange-100"
                style={{ background: 'linear-gradient(135deg, #F97316, #EA580C)' }}>
                Open trip →
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50 page-enter">
      <nav className="bg-white border-b border-slate-100 sticky top-0 z-20">
        <div className="max-w-lg mx-auto px-6 h-14 flex items-center gap-3">
          <Link to="/dashboard" className="text-slate-400 hover:text-slate-700 text-sm transition-colors">← Back</Link>
        </div>
      </nav>

      <div className="max-w-md mx-auto px-6 py-10">
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-slate-900 mb-2">New trip</h1>
          <p className="text-slate-500 text-sm">Give it a name and rough dates — easy to change later.</p>
        </div>

        <div className="bg-white rounded-3xl p-7 shadow-sm border border-slate-100">
          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="rounded-xl px-4 py-3 text-sm text-red-600 bg-red-50 border border-red-200">⚠️ {error}</div>
            )}
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Trip name</label>
              <input type="text" value={name} onChange={e => setName(e.target.value)} required placeholder="Summer Europe Tour"
                className="w-full rounded-xl px-4 py-3 text-slate-900 placeholder-slate-300 text-sm border border-slate-200 outline-none transition-all focus:border-orange-400 focus:ring-4 focus:ring-orange-50 bg-white" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Start date', value: startDate, onChange: e => setStartDate(e.target.value) },
                { label: 'End date', value: endDate, onChange: e => setEndDate(e.target.value) },
              ].map(f => (
                <div key={f.label}>
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">{f.label}</label>
                  <input type="date" value={f.value} onChange={f.onChange}
                    className="w-full rounded-xl px-4 py-3 text-slate-900 text-sm border border-slate-200 outline-none transition-all focus:border-orange-400 focus:ring-4 focus:ring-orange-50 bg-white" />
                </div>
              ))}
            </div>
            <button type="submit" disabled={loading}
              className="w-full font-semibold rounded-xl py-3.5 text-sm text-white transition-all disabled:opacity-60 hover:shadow-lg hover:shadow-orange-100"
              style={{ background: 'linear-gradient(135deg, #F97316, #EA580C)' }}>
              {loading ? 'Creating…' : 'Create trip & get invite link →'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
