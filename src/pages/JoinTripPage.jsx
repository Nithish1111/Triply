import { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useAuth } from '../contexts/AuthContext'

export default function JoinTripPage() {
  const { inviteCode } = useParams()
  const { user, loading: authLoading } = useAuth()
  const navigate = useNavigate()
  const [trip, setTrip] = useState(null)
  const [joining, setJoining] = useState(false)
  const [error, setError] = useState('')
  const [alreadyMember, setAlreadyMember] = useState(false)
  const [loadingTrip, setLoadingTrip] = useState(true)

  useEffect(() => {
    supabase.from('trips').select('*').eq('invite_code', inviteCode).single()
      .then(({ data }) => { setTrip(data || null); setLoadingTrip(false) })
  }, [inviteCode])

  useEffect(() => {
    if (!user || !trip) return
    supabase.from('trip_members').select('id').eq('trip_id', trip.id).eq('user_id', user.id).maybeSingle()
      .then(({ data }) => { if (data) setAlreadyMember(true) })
  }, [user, trip])

  async function handleJoin() {
    setJoining(true)
    const { error } = await supabase.from('trip_members').insert({ trip_id: trip.id, user_id: user.id })
    if (error) { setError(error.message); setJoining(false); return }
    navigate(`/trips/${trip.id}/profile`)
  }

  if (loadingTrip || authLoading) return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="w-6 h-6 border-2 border-orange-500 border-t-transparent rounded-full animate-spin" />
    </div>
  )

  if (!trip) return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-6">
      <div className="text-center">
        <div className="text-5xl mb-4">🔍</div>
        <h2 className="text-xl font-bold text-slate-900 mb-2">Invite not found</h2>
        <p className="text-slate-500 text-sm mb-5">This link may be invalid or expired.</p>
        <Link to="/" className="text-orange-500 hover:text-orange-600 text-sm font-medium">← Go home</Link>
      </div>
    </div>
  )

  if (!user) return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-6 page-enter">
      <div className="w-full max-w-sm">
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 text-center">
          <div className="w-16 h-16 rounded-2xl mx-auto mb-5 flex items-center justify-center text-3xl shadow-lg shadow-orange-100"
            style={{ background: 'linear-gradient(135deg, #F97316, #EA580C)' }}>✈️</div>
          <div className="inline-block text-xs font-bold text-orange-500 bg-orange-50 border border-orange-100 rounded-full px-3 py-1 mb-4">
            You're invited!
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900 mb-1">{trip.name}</h2>
          <p className="text-slate-500 text-sm mb-7">Sign in or create a free account to join this trip.</p>
          <div className="flex flex-col gap-3">
            <Link to={`/signup?invite=${inviteCode}`}
              className="w-full font-semibold rounded-xl py-3.5 text-sm text-white block text-center hover:shadow-lg hover:shadow-orange-100 transition-all"
              style={{ background: 'linear-gradient(135deg, #F97316, #EA580C)' }}>
              Create account & join →
            </Link>
            <Link to={`/login?invite=${inviteCode}`}
              className="w-full font-medium rounded-xl py-3.5 text-sm text-slate-700 border border-slate-200 hover:bg-slate-50 transition-all block text-center">
              I already have an account
            </Link>
          </div>
        </div>
      </div>
    </div>
  )

  if (alreadyMember) return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-6 page-enter">
      <div className="text-center">
        <div className="text-5xl mb-4">✅</div>
        <h2 className="text-xl font-extrabold text-slate-900 mb-2">You're already in!</h2>
        <p className="text-slate-500 text-sm mb-6">Already a member of <strong>{trip.name}</strong></p>
        <button onClick={() => navigate(`/trips/${trip.id}`)}
          className="font-semibold rounded-xl px-8 py-3 text-sm text-white transition-all"
          style={{ background: 'linear-gradient(135deg, #F97316, #EA580C)' }}>
          Open trip →
        </button>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-6 page-enter">
      <div className="w-full max-w-sm">
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 text-center">
          <div className="w-16 h-16 rounded-2xl mx-auto mb-5 flex items-center justify-center text-3xl shadow-lg shadow-orange-100"
            style={{ background: 'linear-gradient(135deg, #F97316, #EA580C)' }}>🌍</div>
          <div className="inline-block text-xs font-bold text-orange-500 bg-orange-50 border border-orange-100 rounded-full px-3 py-1 mb-4">
            You're invited!
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900 mb-1">{trip.name}</h2>
          <p className="text-slate-500 text-sm mb-7">Join the group and start planning together.</p>
          {error && <div className="rounded-xl px-4 py-3 text-sm text-red-600 bg-red-50 border border-red-200 mb-4">{error}</div>}
          <button onClick={handleJoin} disabled={joining}
            className="w-full font-semibold rounded-xl py-3.5 text-sm text-white disabled:opacity-60 transition-all hover:shadow-lg hover:shadow-orange-100"
            style={{ background: 'linear-gradient(135deg, #F97316, #EA580C)' }}>
            {joining ? 'Joining…' : 'Join trip →'}
          </button>
        </div>
      </div>
    </div>
  )
}
