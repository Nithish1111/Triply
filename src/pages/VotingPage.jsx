import { useEffect, useState, useRef } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useAuth } from '../contexts/AuthContext'

const DESTINATIONS = [
  { city: 'Bali', country: 'Indonesia', tag: 'Beach', emoji: '🏄', bg: 'linear-gradient(135deg, #0EA5E9, #0369A1)' },
  { city: 'Paris', country: 'France', tag: 'Culture', emoji: '🗼', bg: 'linear-gradient(135deg, #8B5CF6, #6D28D9)' },
  { city: 'Tokyo', country: 'Japan', tag: 'City', emoji: '🏙️', bg: 'linear-gradient(135deg, #EC4899, #BE185D)' },
  { city: 'Barcelona', country: 'Spain', tag: 'City Break', emoji: '🌅', bg: 'linear-gradient(135deg, #F97316, #DC2626)' },
  { city: 'Queenstown', country: 'New Zealand', tag: 'Adventure', emoji: '🎿', bg: 'linear-gradient(135deg, #10B981, #047857)' },
  { city: 'Santorini', country: 'Greece', tag: 'Relaxing', emoji: '🌊', bg: 'linear-gradient(135deg, #06B6D4, #0891B2)' },
  { city: 'Kyoto', country: 'Japan', tag: 'Culture', emoji: '⛩️', bg: 'linear-gradient(135deg, #EF4444, #B91C1C)' },
  { city: 'Lisbon', country: 'Portugal', tag: 'City Break', emoji: '🍷', bg: 'linear-gradient(135deg, #F59E0B, #D97706)' },
  { city: 'Phuket', country: 'Thailand', tag: 'Beach', emoji: '🌴', bg: 'linear-gradient(135deg, #84CC16, #4D7C0F)' },
  { city: 'New York', country: 'USA', tag: 'City', emoji: '🗽', bg: 'linear-gradient(135deg, #6366F1, #4338CA)' },
]

export default function VotingPage() {
  const { tripId } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [currentIndex, setCurrentIndex] = useState(0)
  const [swipeDir, setSwipeDir] = useState(null)
  const [done, setDone] = useState(false)
  const [results, setResults] = useState([])
  const [memberCount, setMemberCount] = useState(0)
  const [votedCount, setVotedCount] = useState(0)
  const [topDestination, setTopDestination] = useState(null)
  const channelRef = useRef(null)

  useEffect(() => {
    async function init() {
      const { data: existing } = await supabase.from('destination_votes').select('destination').eq('trip_id', tripId).eq('user_id', user.id)
      if (existing?.length > 0) setDone(true)
      const { count } = await supabase.from('trip_members').select('*', { count: 'exact', head: true }).eq('trip_id', tripId)
      setMemberCount(count || 0)
      fetchResults()
    }
    init()
    channelRef.current = supabase.channel(`votes:${tripId}`)
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'destination_votes', filter: `trip_id=eq.${tripId}` }, fetchResults)
      .subscribe()
    return () => channelRef.current?.unsubscribe()
  }, [tripId, user.id])

  async function fetchResults() {
    const { data: votes } = await supabase.from('destination_votes').select('destination,vote,user_id').eq('trip_id', tripId)
    if (!votes) return
    setVotedCount(new Set(votes.map(v => v.user_id)).size)
    const tally = {}
    votes.filter(v => v.vote).forEach(v => { tally[v.destination] = (tally[v.destination] || 0) + 1 })
    const sorted = Object.entries(tally).sort((a, b) => b[1] - a[1])
    setResults(sorted)
    if (sorted.length > 0) setTopDestination(sorted[0][0])
  }

  async function castVote(vote) {
    const dest = DESTINATIONS[currentIndex]
    setSwipeDir(vote ? 'right' : 'left')
    await supabase.from('destination_votes').upsert(
      { trip_id: tripId, user_id: user.id, destination: `${dest.city}, ${dest.country}`, vote },
      { onConflict: 'trip_id,user_id,destination' }
    )
    setTimeout(() => {
      setSwipeDir(null)
      if (currentIndex + 1 >= DESTINATIONS.length) setDone(true)
      else setCurrentIndex(i => i + 1)
    }, 350)
  }

  const allVoted = memberCount > 0 && votedCount >= memberCount
  const dest = DESTINATIONS[currentIndex]

  if (done) return (
    <div className="min-h-screen bg-slate-50 page-enter">
      <nav className="bg-white border-b border-slate-100 sticky top-0 z-20">
        <div className="max-w-lg mx-auto px-6 h-14 flex items-center gap-3">
          <button onClick={() => navigate(`/trips/${tripId}`)} className="text-slate-400 hover:text-slate-700 text-sm transition-colors">← Back</button>
          <span className="text-slate-600 text-sm font-medium">Voting results</span>
        </div>
      </nav>
      <div className="max-w-md mx-auto px-6 py-8">
        <div className="mb-6">
          <h1 className="text-2xl font-extrabold text-slate-900 mb-1">Results</h1>
          {!allVoted && (
            <div className="flex items-center gap-2 mt-3 bg-orange-50 border border-orange-100 rounded-xl px-4 py-3">
              <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
              <p className="text-orange-600 text-sm">Waiting for {memberCount - votedCount} more to vote…</p>
            </div>
          )}
          {allVoted && <p className="text-emerald-600 text-sm font-medium mt-1">🎉 Everyone has voted!</p>}
        </div>

        <div className="space-y-2 mb-6">
          {results.map(([destination, count], i) => (
            <div key={destination}
              className="flex items-center gap-4 bg-white rounded-2xl p-4 border transition-all"
              style={{ borderColor: i === 0 ? '#FED7AA' : '#F1F5F9', background: i === 0 ? '#FFF7ED' : 'white' }}>
              <span className="text-sm font-bold text-slate-300 w-5">#{i + 1}</span>
              <div className="flex-1">
                <div className="font-bold text-slate-900 text-sm">
                  {i === 0 && '👑 '}{destination}
                </div>
                <div className="flex gap-1 mt-1.5">
                  {Array.from({ length: Math.min(count, 8) }).map((_, j) => (
                    <div key={j} className="h-1.5 w-5 rounded-full" style={{ background: i === 0 ? '#F97316' : '#E2E8F0' }} />
                  ))}
                </div>
              </div>
              <span className="text-sm font-bold" style={{ color: i === 0 ? '#EA580C' : '#94A3B8' }}>{count}</span>
            </div>
          ))}
          {results.length === 0 && <p className="text-center text-slate-400 py-8 text-sm">No votes yet</p>}
        </div>

        {allVoted && topDestination ? (
          <button onClick={async () => { await supabase.from('trips').update({ destination: topDestination }).eq('id', tripId); navigate(`/trips/${tripId}`) }}
            className="w-full font-semibold rounded-xl py-3.5 text-sm text-white transition-all hover:shadow-lg hover:shadow-orange-100"
            style={{ background: 'linear-gradient(135deg, #F97316, #EA580C)' }}>
            Set {topDestination} as destination →
          </button>
        ) : (
          <button onClick={() => navigate(`/trips/${tripId}`)}
            className="w-full font-medium rounded-xl py-3.5 text-sm text-slate-700 border border-slate-200 hover:bg-slate-50 transition-all">
            Back to trip
          </button>
        )}
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-slate-50 page-enter">
      <nav className="bg-white border-b border-slate-100 sticky top-0 z-20">
        <div className="max-w-lg mx-auto px-6 h-14 flex items-center justify-between">
          <button onClick={() => navigate(`/trips/${tripId}`)} className="text-slate-400 hover:text-slate-700 text-sm transition-colors">← Back</button>
          <span className="text-slate-400 text-sm">{currentIndex + 1} / {DESTINATIONS.length}</span>
        </div>
      </nav>

      <div className="max-w-sm mx-auto px-6 py-6">
        <div className="mb-5">
          <h1 className="text-xl font-extrabold text-slate-900 mb-1">Vote on destinations</h1>
          <p className="text-slate-400 text-sm">Like what you see? Hit ❤️. Not for you? Pass.</p>
        </div>

        {/* Progress */}
        <div className="flex gap-1 mb-6">
          {DESTINATIONS.map((_, i) => (
            <div key={i} className="flex-1 h-1 rounded-full transition-all"
              style={{ background: i < currentIndex ? '#F97316' : i === currentIndex ? '#FED7AA' : '#E2E8F0' }} />
          ))}
        </div>

        {/* Destination card */}
        <div className={`swipe-card mb-5 ${swipeDir === 'left' ? 'swipe-left' : swipeDir === 'right' ? 'swipe-right' : ''}`}>
          <div className="bg-white rounded-3xl overflow-hidden shadow-lg border border-slate-100">
            <div className="h-56 flex items-center justify-center relative" style={{ background: dest.bg }}>
              <span className="text-8xl drop-shadow-xl">{dest.emoji}</span>
              <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm rounded-full px-3 py-1">
                <span className="text-xs font-semibold text-white">{dest.tag}</span>
              </div>
            </div>
            <div className="px-6 py-5">
              <h2 className="text-2xl font-extrabold text-slate-900">{dest.city}</h2>
              <p className="text-slate-400 text-sm mt-0.5">{dest.country}</p>
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="grid grid-cols-2 gap-3">
          <button onClick={() => castVote(false)}
            className="rounded-2xl py-4 text-2xl font-medium transition-all hover:scale-105 active:scale-95 border-2 border-red-100 bg-red-50 hover:bg-red-100">
            👎
          </button>
          <button onClick={() => castVote(true)}
            className="rounded-2xl py-4 text-2xl font-medium transition-all hover:scale-105 active:scale-95 border-2 border-emerald-100 bg-emerald-50 hover:bg-emerald-100">
            ❤️
          </button>
        </div>
        <p className="text-center text-slate-300 text-xs mt-3">Pass · Like</p>
      </div>
    </div>
  )
}
