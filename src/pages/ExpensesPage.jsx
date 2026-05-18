import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useAuth } from '../contexts/AuthContext'

const MEMBER_COLORS = ['#F97316','#8B5CF6','#06B6D4','#10B981','#EC4899','#EF4444']

export default function ExpensesPage() {
  const { tripId } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [expenses, setExpenses] = useState([])
  const [members, setMembers] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [loading, setLoading] = useState(true)
  const [description, setDescription] = useState('')
  const [amount, setAmount] = useState('')
  const [paidBy, setPaidBy] = useState(user.id)
  const [splitType, setSplitType] = useState('equal')
  const [customSplits, setCustomSplits] = useState({})
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    Promise.all([
      supabase.from('expenses').select('*').eq('trip_id', tripId).order('created_at', { ascending: false }),
      supabase.from('trip_members').select('user_id, users:user_id(email, raw_user_meta_data)').eq('trip_id', tripId),
    ]).then(([{ data: expData }, { data: memData }]) => {
      setExpenses(expData || [])
      setMembers((memData || []).map((m, i) => ({
        id: m.user_id,
        name: m.users?.raw_user_meta_data?.full_name || m.users?.email || m.user_id,
        color: MEMBER_COLORS[i % MEMBER_COLORS.length],
      })))
      setLoading(false)
    })
  }, [tripId])

  const memberName = id => members.find(m => m.id === id)?.name || id
  const memberColor = id => members.find(m => m.id === id)?.color || '#94A3B8'

  async function handleAddExpense(e) {
    e.preventDefault()
    setSaving(true)
    setError('')
    let splits = {}
    if (splitType === 'equal') {
      const share = parseFloat(amount) / members.length
      members.forEach(m => { splits[m.id] = parseFloat(share.toFixed(2)) })
    } else splits = customSplits
    const { error } = await supabase.from('expenses').insert({ trip_id: tripId, paid_by: paidBy, description, amount: parseFloat(amount), split_type: splitType, splits })
    if (error) { setError(error.message) } else {
      const { data } = await supabase.from('expenses').select('*').eq('trip_id', tripId).order('created_at', { ascending: false })
      setExpenses(data || [])
      setShowForm(false); setDescription(''); setAmount(''); setSplitType('equal'); setCustomSplits({})
    }
    setSaving(false)
  }

  const total = expenses.reduce((s, e) => s + e.amount, 0)

  const inputCls = "w-full rounded-xl px-4 py-3 text-slate-900 placeholder-slate-300 text-sm border border-slate-200 outline-none transition-all focus:border-orange-400 focus:ring-4 focus:ring-orange-50 bg-white"

  return (
    <div className="min-h-screen bg-slate-50 page-enter">
      <nav className="bg-white border-b border-slate-100 sticky top-0 z-20">
        <div className="max-w-lg mx-auto px-6 h-14 flex items-center justify-between">
          <button onClick={() => navigate(`/trips/${tripId}`)} className="text-slate-400 hover:text-slate-700 text-sm transition-colors">← Back</button>
          <span className="font-semibold text-slate-900 text-sm">Expenses</span>
          <span className="text-orange-500 font-bold text-sm">${total.toFixed(2)}</span>
        </div>
      </nav>

      <div className="max-w-lg mx-auto px-6 py-6">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          {[
            { label: 'Total spent', value: `$${total.toFixed(2)}`, color: '#F97316', bg: '#FFF7ED', border: '#FFEDD5' },
            { label: 'Expenses', value: expenses.length, color: '#8B5CF6', bg: '#F5F3FF', border: '#EDE9FE' },
            { label: 'Members', value: members.length, color: '#06B6D4', bg: '#ECFEFF', border: '#CFFAFE' },
          ].map(s => (
            <div key={s.label} className="rounded-2xl p-3.5 text-center border" style={{ background: s.bg, borderColor: s.border }}>
              <div className="text-lg font-extrabold" style={{ color: s.color }}>{s.value}</div>
              <div className="text-xs text-slate-500 mt-0.5">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Add button */}
        <button onClick={() => setShowForm(v => !v)}
          className="w-full font-semibold rounded-xl py-3 text-sm mb-5 transition-all"
          style={showForm
            ? { background: '#F8FAFC', border: '1.5px solid #E2E8F0', color: '#64748B' }
            : { background: 'linear-gradient(135deg, #F97316, #EA580C)', color: 'white', boxShadow: '0 4px 20px rgba(249,115,22,0.2)' }}>
          {showForm ? '✕ Cancel' : '+ Log expense'}
        </button>

        {/* Add form */}
        {showForm && (
          <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm mb-5">
            <h3 className="font-bold text-slate-900 mb-4">New expense</h3>
            <form onSubmit={handleAddExpense} className="space-y-4">
              {error && <div className="rounded-xl px-3 py-2.5 text-sm text-red-600 bg-red-50 border border-red-200">{error}</div>}
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Description</label>
                <input type="text" value={description} onChange={e => setDescription(e.target.value)} required placeholder="Dinner at the beach" className={inputCls} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Amount ($)</label>
                  <input type="number" value={amount} onChange={e => setAmount(e.target.value)} required min="0.01" step="0.01" placeholder="0.00" className={inputCls} />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Paid by</label>
                  <select value={paidBy} onChange={e => setPaidBy(e.target.value)} className={inputCls}>
                    {members.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Split</label>
                <div className="flex gap-2">
                  {['equal', 'custom'].map(t => (
                    <button key={t} type="button" onClick={() => setSplitType(t)}
                      className="flex-1 py-2.5 rounded-xl text-xs font-semibold transition-all"
                      style={{
                        background: splitType === t ? '#FFF7ED' : '#F8FAFC',
                        border: `1.5px solid ${splitType === t ? '#F97316' : '#E2E8F0'}`,
                        color: splitType === t ? '#EA580C' : '#64748B',
                      }}>
                      {t === 'equal' ? '⚖️ Equal' : '✏️ Custom'}
                    </button>
                  ))}
                </div>
              </div>
              {splitType === 'custom' && (
                <div className="space-y-2">
                  {members.map(m => (
                    <div key={m.id} className="flex items-center gap-3">
                      <span className="text-slate-600 text-sm flex-1">{m.name}</span>
                      <input type="number" min="0" step="0.01" value={customSplits[m.id] || ''} onChange={e => setCustomSplits(p => ({ ...p, [m.id]: parseFloat(e.target.value) || 0 }))}
                        placeholder="0.00" className="w-28 rounded-xl px-3 py-2 text-slate-900 text-sm border border-slate-200 outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-50" />
                    </div>
                  ))}
                </div>
              )}
              <button type="submit" disabled={saving}
                className="w-full font-semibold rounded-xl py-3 text-sm text-white disabled:opacity-60"
                style={{ background: 'linear-gradient(135deg, #F97316, #EA580C)' }}>
                {saving ? 'Adding…' : 'Add expense'}
              </button>
            </form>
          </div>
        )}

        {/* List */}
        {loading ? (
          <div className="flex justify-center py-12"><div className="w-6 h-6 border-2 border-orange-500 border-t-transparent rounded-full animate-spin" /></div>
        ) : expenses.length === 0 ? (
          <div className="text-center py-14 rounded-2xl border-2 border-dashed border-slate-200">
            <div className="text-4xl mb-3">💸</div>
            <p className="text-slate-500 text-sm">No expenses logged yet</p>
          </div>
        ) : (
          <div className="space-y-2.5">
            {expenses.map(exp => (
              <div key={exp.id} className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold text-white flex-shrink-0"
                    style={{ background: memberColor(exp.paid_by) }}>
                    {memberName(exp.paid_by).charAt(0).toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-slate-900 text-sm">{exp.description}</div>
                    <div className="text-slate-400 text-xs mt-0.5">{memberName(exp.paid_by)} paid</div>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {Object.entries(exp.splits || {}).map(([uid, share]) => (
                        <span key={uid} className="text-xs bg-slate-100 text-slate-500 rounded-lg px-2 py-0.5">
                          {memberName(uid).split(' ')[0]}: ${Number(share).toFixed(2)}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="font-extrabold text-orange-500">${exp.amount.toFixed(2)}</div>
                </div>
              </div>
            ))}
          </div>
        )}

        {expenses.length > 0 && (
          <button onClick={() => navigate(`/trips/${tripId}/settle`)}
            className="w-full mt-5 font-semibold rounded-xl py-3 text-sm text-white transition-all hover:shadow-lg hover:shadow-orange-100"
            style={{ background: 'linear-gradient(135deg, #F97316, #EA580C)' }}>
            View settlement →
          </button>
        )}
      </div>
    </div>
  )
}
