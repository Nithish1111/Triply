import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useAuth } from '../contexts/AuthContext'

const TRIP_COLORS = ['#F97316','#8B5CF6','#06B6D4','#10B981','#EC4899','#EF4444']

export default function DashboardPage() {
  const { user } = useAuth()
  const [trips, setTrips] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()
  const name = user.user_metadata?.full_name?.split(' ')[0] || 'there'

  useEffect(() => {
    supabase
      .from('trip_members')
      .select('trip_id, trips(id, name, start_date, end_date, destination, invite_code)')
      .eq('user_id', user.id)
      .then(({ data }) => {
        setTrips(data?.map(m => m.trips).filter(Boolean) || [])
        setLoading(false)
      })
  }, [user.id])

  return (
    <div className="min-h-screen bg-slate-50 page-enter">
      {/* Nav */}
      <nav className="bg-white border-b border-slate-100 sticky top-0 z-20">
        <div className="max-w-2xl mx-auto px-6 h-14 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center text-sm"
              style={{ background: 'linear-gradient(135deg, #F97316, #EA580C)' }}>✈️</div>
            <span className="font-bold text-slate-900 tracking-tight">Triply</span>
          </Link>
          <div className="flex items-center gap-3">
            <span className="text-slate-400 text-sm hidden sm:block truncate max-w-[160px]">
              {user.user_metadata?.full_name || user.email}
            </span>
            <button onClick={() => supabase.auth.signOut().then(() => navigate('/login'))}
              className="text-xs font-medium text-slate-500 hover:text-slate-700 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg transition-colors">
              Sign out
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-2xl mx-auto px-6 py-8">
        {/* Greeting */}
        <div className="mb-8">
          <h1 className="text-2xl font-extrabold text-slate-900 mb-0.5">Hey, {name} 👋</h1>
          <p className="text-slate-500 text-sm">Where are you headed next?</p>
        </div>

        {/* Create CTA */}
        <Link to="/trips/new"
          className="flex items-center gap-4 rounded-2xl p-5 mb-8 group transition-all hover:shadow-xl hover:shadow-orange-100 hover:-translate-y-0.5"
          style={{ background: 'linear-gradient(135deg, #F97316, #EA580C)', boxShadow: '0 4px 24px rgba(249,115,22,0.2)' }}>
          <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center text-2xl flex-shrink-0">+</div>
          <div>
            <div className="font-bold text-white">Plan a new trip</div>
            <div className="text-orange-100 text-sm">Invite your crew and start exploring</div>
          </div>
          <div className="ml-auto text-white/60 text-xl group-hover:translate-x-1 transition-transform">›</div>
        </Link>

        {/* Trips */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-bold text-slate-900">Your trips</h2>
          {trips.length > 0 && (
            <span className="text-xs font-medium text-slate-400 bg-slate-200 rounded-full px-2.5 py-0.5">{trips.length}</span>
          )}
        </div>

        {loading ? (
          <div className="flex justify-center py-16">
            <div className="w-6 h-6 border-2 border-orange-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : trips.length === 0 ? (
          <div className="text-center py-16 rounded-2xl border-2 border-dashed border-slate-200">
            <div className="text-4xl mb-3">🗺️</div>
            <p className="font-semibold text-slate-700 mb-1">No trips yet</p>
            <p className="text-slate-400 text-sm">Create one above or join via an invite link</p>
          </div>
        ) : (
          <div className="space-y-2.5">
            {trips.map((trip, i) => (
              <Link key={trip.id} to={`/trips/${trip.id}`}
                className="flex items-center gap-4 bg-white rounded-2xl p-4 border border-slate-100 hover:border-orange-200 hover:shadow-md transition-all group">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center text-lg font-extrabold text-white flex-shrink-0"
                  style={{ background: TRIP_COLORS[i % TRIP_COLORS.length] }}>
                  {trip.name.charAt(0).toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-slate-900 truncate">{trip.name}</div>
                  <div className="text-slate-400 text-xs mt-0.5">
                    {trip.destination
                      ? `📍 ${trip.destination}`
                      : trip.start_date
                        ? new Date(trip.start_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
                        : 'Dates TBD'}
                  </div>
                </div>
                <span className="text-slate-300 group-hover:text-orange-400 transition-colors text-lg">›</span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
