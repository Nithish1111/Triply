import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useAuth } from '../contexts/AuthContext'

const INTERESTS = [
  { id: 'food', icon: '🍜', name: 'Food' },
  { id: 'nightlife', icon: '🎉', name: 'Nightlife' },
  { id: 'culture', icon: '🏛️', name: 'Culture' },
  { id: 'adventure', icon: '🧗', name: 'Adventure' },
  { id: 'relaxing', icon: '🏖️', name: 'Relaxing' },
  { id: 'nature', icon: '🌿', name: 'Nature' },
]

export default function ProfileCardPage() {
  const { tripId } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [budgetMin, setBudgetMin] = useState(500)
  const [budgetMax, setBudgetMax] = useState(2000)
  const [interests, setInterests] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [tripName, setTripName] = useState('')

  useEffect(() => {
    Promise.all([
      supabase.from('trips').select('name').eq('id', tripId).single(),
      supabase.from('trip_members').select('budget_min,budget_max,interests').eq('trip_id', tripId).eq('user_id', user.id).single(),
    ]).then(([{ data: trip }, { data: member }]) => {
      if (trip) setTripName(trip.name)
      if (member) {
        if (member.budget_min) setBudgetMin(member.budget_min)
        if (member.budget_max) setBudgetMax(member.budget_max)
        if (member.interests) setInterests(member.interests)
      }
    })
  }, [tripId, user.id])

  function toggleInterest(id) {
    setInterests(p => p.includes(id) ? p.filter(i => i !== id) : [...p, id])
  }

  async function handleSave() {
    setError('')
    setLoading(true)
    const { error } = await supabase.from('trip_members')
      .update({ budget_min: budgetMin, budget_max: budgetMax, interests })
      .eq('trip_id', tripId).eq('user_id', user.id)
    if (error) setError(error.message)
    else navigate(`/trips/${tripId}`)
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-slate-50 page-enter">
      <nav className="bg-white border-b border-slate-100 sticky top-0 z-20">
        <div className="max-w-lg mx-auto px-6 h-14 flex items-center gap-3">
          <button onClick={() => navigate(`/trips/${tripId}`)} className="text-slate-400 hover:text-slate-700 text-sm transition-colors">← Back</button>
        </div>
      </nav>

      <div className="max-w-md mx-auto px-6 py-8">
        <div className="mb-7">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 bg-white border border-slate-200 rounded-full px-3 py-1 mb-3">
            🔒 Private — only visible to you
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 mb-1">Your preferences</h1>
          <p className="text-slate-500 text-sm">For <span className="font-medium text-slate-700">{tripName}</span></p>
        </div>

        <div className="space-y-4">
          {error && <div className="rounded-xl px-4 py-3 text-sm text-red-600 bg-red-50 border border-red-200">{error}</div>}

          {/* Budget card */}
          <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
            <div className="flex items-start justify-between mb-5">
              <div>
                <h3 className="font-bold text-slate-900">Budget range</h3>
                <p className="text-slate-400 text-xs mt-0.5">Your total trip budget (private)</p>
              </div>
              <div className="text-right bg-orange-50 border border-orange-100 rounded-xl px-3 py-2">
                <div className="text-sm font-bold text-orange-600">${budgetMin.toLocaleString()}</div>
                <div className="text-xs text-orange-400">to ${budgetMax.toLocaleString()}</div>
              </div>
            </div>
            <div className="space-y-5">
              {[
                { label: 'Minimum', value: budgetMin, onChange: e => setBudgetMin(Number(e.target.value)) },
                { label: 'Maximum', value: budgetMax, onChange: e => setBudgetMax(Number(e.target.value)) },
              ].map(s => (
                <div key={s.label}>
                  <div className="flex justify-between text-xs text-slate-500 mb-2">
                    <span>{s.label}</span>
                    <span className="font-semibold text-slate-700">${s.value.toLocaleString()}</span>
                  </div>
                  <input type="range" min={0} max={10000} step={100} value={s.value} onChange={s.onChange} className="w-full" />
                </div>
              ))}
            </div>
          </div>

          {/* Interests card */}
          <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
            <h3 className="font-bold text-slate-900 mb-0.5">Interests</h3>
            <p className="text-slate-400 text-xs mb-4">Pick everything you're into</p>
            <div className="grid grid-cols-3 gap-2">
              {INTERESTS.map(({ id, icon, name }) => {
                const active = interests.includes(id)
                return (
                  <button key={id} onClick={() => toggleInterest(id)}
                    className="rounded-xl py-3 px-2 flex flex-col items-center gap-1.5 transition-all hover:-translate-y-0.5"
                    style={{
                      background: active ? '#FFF7ED' : '#F8FAFC',
                      border: `1.5px solid ${active ? '#F97316' : '#E2E8F0'}`,
                    }}>
                    <span className="text-xl">{icon}</span>
                    <span className="text-xs font-semibold" style={{ color: active ? '#EA580C' : '#64748B' }}>{name}</span>
                  </button>
                )
              })}
            </div>
          </div>

          <button onClick={handleSave} disabled={loading}
            className="w-full font-semibold rounded-xl py-3.5 text-sm text-white transition-all disabled:opacity-60 hover:shadow-lg hover:shadow-orange-100"
            style={{ background: 'linear-gradient(135deg, #F97316, #EA580C)' }}>
            {loading ? 'Saving…' : 'Save & continue →'}
          </button>
        </div>
      </div>
    </div>
  )
}
