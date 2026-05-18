import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { supabase } from '../lib/supabase'

export default function SignupPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const inviteCode = searchParams.get('invite')

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    const { error } = await supabase.auth.signUp({ email, password, options: { data: { full_name: name } } })
    if (error) { setError(error.message); setLoading(false); return }
    navigate(inviteCode ? `/join/${inviteCode}` : '/dashboard', { replace: true })
    setLoading(false)
  }

  return (
    <div className="min-h-screen flex page-enter">
      {/* Left panel */}
      <div className="hidden lg:flex flex-col justify-between w-[480px] flex-shrink-0 p-12 relative overflow-hidden"
        style={{ background: 'linear-gradient(160deg, #F97316 0%, #EA580C 60%, #C2410C 100%)' }}>
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-72 h-72 rounded-full opacity-20" style={{ background: 'radial-gradient(circle, #fff, transparent)', transform: 'translate(40%, -40%)' }} />
          <div className="absolute bottom-0 left-0 w-56 h-56 rounded-full opacity-10" style={{ background: 'radial-gradient(circle, #fff, transparent)', transform: 'translate(-30%, 30%)' }} />
        </div>
        <Link to="/" className="relative flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center text-lg">✈️</div>
          <span className="text-xl font-bold text-white">Triply</span>
        </Link>
        <div className="relative">
          <p className="text-4xl font-extrabold text-white leading-tight mb-5">
            Your next adventure<br />starts here.
          </p>
          <p className="text-orange-100 text-base leading-relaxed mb-8">
            Create a free account and start planning group trips in minutes.
          </p>
          <div className="bg-white/10 rounded-2xl p-5">
            <div className="flex -space-x-2 mb-3">
              {['🧑','👩','🧑🏽','👩🏻','🧔'].map((a, i) => (
                <div key={i} className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center text-base ring-2 ring-orange-500">{a}</div>
              ))}
            </div>
            <p className="text-white text-sm font-medium">Join 2,400+ groups planning trips together</p>
            <p className="text-orange-200 text-xs mt-0.5">Free forever · No credit card needed</p>
          </div>
        </div>
        <p className="relative text-orange-200 text-sm">© 2025 Triply</p>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center px-6 py-12 bg-white">
        <div className="w-full max-w-sm">
          <Link to="/" className="lg:hidden flex items-center gap-2 mb-10">
            <div className="w-8 h-8 rounded-xl flex items-center justify-center text-base"
              style={{ background: 'linear-gradient(135deg, #F97316, #EA580C)' }}>✈️</div>
            <span className="font-bold text-slate-900">Triply</span>
          </Link>

          <h1 className="text-2xl font-extrabold text-slate-900 mb-1">Create your account</h1>
          <p className="text-slate-500 text-sm mb-8">Free forever. No credit card needed.</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="rounded-xl px-4 py-3 text-sm text-red-600 bg-red-50 border border-red-200 flex items-center gap-2">
                ⚠️ {error}
              </div>
            )}
            {[
              { label: 'Full name', type: 'text', value: name, onChange: e => setName(e.target.value), placeholder: 'Alex Johnson' },
              { label: 'Email', type: 'email', value: email, onChange: e => setEmail(e.target.value), placeholder: 'you@example.com' },
              { label: 'Password', type: 'password', value: password, onChange: e => setPassword(e.target.value), placeholder: 'Min. 6 characters', minLength: 6 },
            ].map(f => (
              <div key={f.label}>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">{f.label}</label>
                <input
                  type={f.type} value={f.value} onChange={f.onChange} required placeholder={f.placeholder} minLength={f.minLength}
                  className="w-full rounded-xl px-4 py-3 text-slate-900 placeholder-slate-300 text-sm border border-slate-200 outline-none transition-all focus:border-orange-400 focus:ring-4 focus:ring-orange-50 bg-white"
                />
              </div>
            ))}
            <button type="submit" disabled={loading}
              className="w-full font-semibold rounded-xl py-3.5 text-sm text-white transition-all disabled:opacity-60 hover:shadow-lg hover:shadow-orange-200 hover:-translate-y-0.5"
              style={{ background: 'linear-gradient(135deg, #F97316, #EA580C)' }}>
              {loading ? 'Creating account…' : 'Get started free →'}
            </button>
          </form>

          <p className="text-center text-xs text-slate-400 mt-4">
            By signing up you agree to our Terms & Privacy Policy.
          </p>

          <div className="relative my-5">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-100" /></div>
            <div className="relative flex justify-center"><span className="bg-white px-3 text-xs text-slate-400">already have an account?</span></div>
          </div>

          <Link to="/login"
            className="w-full block text-center font-semibold rounded-xl py-3 text-sm text-slate-700 border border-slate-200 hover:border-slate-300 hover:bg-slate-50 transition-all">
            Sign in instead
          </Link>
        </div>
      </div>
    </div>
  )
}
