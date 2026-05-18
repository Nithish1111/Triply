import { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useAuth } from '../contexts/AuthContext'

const MEMBER_COLORS = ['#F97316','#8B5CF6','#06B6D4','#10B981','#EC4899','#EF4444']

const ACTIONS = (tripId) => [
  { icon: '⚙️', title: 'Preferences', desc: 'Your budget & interests', to: `/trips/${tripId}/profile`, accent: '#F97316', bg: '#FFF7ED', border: '#FFEDD5' },
  { icon: '🗳️', title: 'Vote', desc: 'Pick a destination', to: `/trips/${tripId}/vote`, accent: '#8B5CF6', bg: '#F5F3FF', border: '#EDE9FE' },
  { icon: '💸', title: 'Expenses', desc: 'Track spending', to: `/trips/${tripId}/expenses`, accent: '#10B981', bg: '#F0FDF4', border: '#D1FAE5' },
  { icon: '🤝', title: 'Settle up', desc: 'Who owes who', to: `/trips/${tripId}/settle`, accent: '#06B6D4', bg: '#ECFEFF', border: '#CFFAFE' },
]

export default function TripPage() {
  const { tripId } = useParams()
  const navigate = useNavigate()
  const [trip, setTrip] = useState(null)
  const [members, setMembers] = useState([])
  const [loading, setLoading] = useState(true)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    Promise.all([
      supabase.from('trips').select('*').eq('id', tripId).single(),
      supabase.from('trip_members').select('user_id, users:user_id(email, raw_user_meta_data)').eq('trip_id', tripId),
    ]).then(([{ data: tripData }, { data: memData }]) => {
      setTrip(tripData)
      setMembers((memData || []).map(m => ({
        id: m.user_id,
        name: m.users?.raw_user_meta_data?.full_name || m.users?.email || m.user_id,
      })))
      setLoading(false)
    })
  }, [tripId])

  function copyInvite() {
    navigator.clipboard.writeText(`${window.location.origin}/join/${trip.invite_code}`)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  if (loading) return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center">
      <div className="w-6 h-6 border-2 border-orange-500 border-t-transparent rounded-full animate-spin" />
    </div>
  )

  if (!trip) return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center">
      <p className="text-slate-400">Trip not found.</p>
    </div>
  )

  const dateStr = trip.start_date
    ? `${new Date(trip.start_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}${trip.end_date ? ` – ${new Date(trip.end_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}` : ''}`
    : null

  return (
    <div className="min-h-screen bg-slate-50 page-enter">
      <nav className="bg-white border-b border-slate-100 sticky top-0 z-20">
        <div className="max-w-lg mx-auto px-6 h-14 flex items-center gap-3">
          <Link to="/dashboard" className="text-slate-400 hover:text-slate-700 transition-colors text-sm flex items-center gap-1">
            ← <span>Trips</span>
          </Link>
          <span className="text-slate-200">·</span>
          <span className="text-slate-600 text-sm font-medium truncate">{trip.name}</span>
        </div>
      </nav>

      <div className="max-w-lg mx-auto px-6 py-6">
        {/* Hero card */}
        <div className="rounded-3xl overflow-hidden mb-5 shadow-sm">
          {/* Orange header */}
          <div className="px-6 pt-6 pb-5 relative"
            style={{ background: 'linear-gradient(135deg, #F97316, #EA580C)' }}>
            <div className="absolute top-0 right-0 w-40 h-40 opacity-10 pointer-events-none"
              style={{ background: 'radial-gradient(circle, #fff, transparent)', transform: 'translate(30%, -30%)' }} />
            {trip.destination ? (
              <div className="inline-flex items-center gap-1.5 bg-white/20 rounded-full px-3 py-1 text-xs font-semibold text-white mb-3">
                📍 {trip.destination}
              </div>
            ) : (
              <div className="inline-flex items-center gap-1.5 bg-white/15 rounded-full px-3 py-1 text-xs font-medium text-orange-100 mb-3">
                🗺️ Destination TBD
              </div>
            )}
            <h1 className="text-2xl font-extrabold text-white mb-1">{trip.name}</h1>
            {dateStr && <p className="text-orange-100 text-sm">{dateStr}</p>}
          </div>
          {/* Members footer */}
          <div className="bg-white px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                {members.slice(0, 5).map((m, i) => (
                  <div key={m.id}
                    className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white ring-2 ring-white"
                    style={{ background: MEMBER_COLORS[i % MEMBER_COLORS.length] }}
                    title={m.name}>
                    {m.name.charAt(0).toUpperCase()}
                  </div>
                ))}
              </div>
              <span className="text-slate-500 text-sm">{members.length} member{members.length !== 1 ? 's' : ''}</span>
            </div>
            <button onClick={copyInvite}
              className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg transition-all"
              style={{ background: copied ? '#F0FDF4' : '#FFF7ED', color: copied ? '#10B981' : '#F97316', border: `1px solid ${copied ? '#D1FAE5' : '#FFEDD5'}` }}>
              {copied ? '✓ Copied' : '🔗 Invite'}
            </button>
          </div>
        </div>

        {/* Action grid */}
        <div className="grid grid-cols-2 gap-3">
          {ACTIONS(tripId).map(a => (
            <Link key={a.to} to={a.to}
              className="rounded-2xl p-5 border hover:shadow-md transition-all hover:-translate-y-0.5 group"
              style={{ background: a.bg, borderColor: a.border }}>
              <div className="text-3xl mb-3">{a.icon}</div>
              <div className="font-bold text-slate-900 text-sm mb-0.5">{a.title}</div>
              <div className="text-slate-500 text-xs">{a.desc}</div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
