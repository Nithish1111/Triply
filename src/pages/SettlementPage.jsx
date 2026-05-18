import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'

function computeSettlements(expenses, members) {
  const balances = {}
  members.forEach(m => { balances[m.id] = 0 })
  expenses.forEach(exp => {
    balances[exp.paid_by] = (balances[exp.paid_by] || 0) + exp.amount
    Object.entries(exp.splits || {}).forEach(([uid, share]) => {
      balances[uid] = (balances[uid] || 0) - Number(share)
    })
  })
  const creditors = [], debtors = []
  Object.entries(balances).forEach(([id, bal]) => {
    if (bal > 0.01) creditors.push({ id, amount: bal })
    else if (bal < -0.01) debtors.push({ id, amount: -bal })
  })
  creditors.sort((a, b) => b.amount - a.amount)
  debtors.sort((a, b) => b.amount - a.amount)
  const txs = []
  let i = 0, j = 0
  while (i < debtors.length && j < creditors.length) {
    const amount = Math.min(debtors[i].amount, creditors[j].amount)
    txs.push({ from: debtors[i].id, to: creditors[j].id, amount: parseFloat(amount.toFixed(2)) })
    debtors[i].amount -= amount
    creditors[j].amount -= amount
    if (debtors[i].amount < 0.01) i++
    if (creditors[j].amount < 0.01) j++
  }
  return txs
}

const MEMBER_COLORS = ['#F97316','#8B5CF6','#06B6D4','#10B981','#EC4899','#EF4444']

export default function SettlementPage() {
  const { tripId } = useParams()
  const navigate = useNavigate()
  const [transactions, setTransactions] = useState([])
  const [members, setMembers] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      supabase.from('expenses').select('*').eq('trip_id', tripId),
      supabase.from('trip_members').select('user_id, users:user_id(email, raw_user_meta_data)').eq('trip_id', tripId),
    ]).then(([{ data: expData }, { data: memData }]) => {
      const memberList = (memData || []).map((m, i) => ({
        id: m.user_id,
        name: m.users?.raw_user_meta_data?.full_name || m.users?.email || m.user_id,
        color: MEMBER_COLORS[i % MEMBER_COLORS.length],
      }))
      setMembers(memberList)
      setTransactions(computeSettlements(expData || [], memberList))
      setLoading(false)
    })
  }, [tripId])

  const getMember = id => members.find(m => m.id === id) || { name: id, color: '#94A3B8' }

  return (
    <div className="min-h-screen bg-slate-50 page-enter">
      <nav className="bg-white border-b border-slate-100 sticky top-0 z-20">
        <div className="max-w-lg mx-auto px-6 h-14 flex items-center gap-3">
          <button onClick={() => navigate(`/trips/${tripId}/expenses`)} className="text-slate-400 hover:text-slate-700 text-sm transition-colors">← Back</button>
          <span className="font-semibold text-slate-900 text-sm">Settle up</span>
        </div>
      </nav>

      <div className="max-w-lg mx-auto px-6 py-8">
        <div className="mb-7">
          <h1 className="text-2xl font-extrabold text-slate-900 mb-1">Settlement</h1>
          <p className="text-slate-400 text-sm">Fewest transfers needed to balance everyone</p>
        </div>

        {loading ? (
          <div className="flex justify-center py-12">
            <div className="w-6 h-6 border-2 border-orange-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : transactions.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border-2 border-emerald-100" style={{ background: '#F0FDF4' }}>
            <div className="text-5xl mb-3">✅</div>
            <p className="text-xl font-extrabold text-slate-900 mb-1">All settled up!</p>
            <p className="text-slate-400 text-sm">No payments needed</p>
          </div>
        ) : (
          <div className="space-y-3">
            {transactions.map((tx, i) => {
              const from = getMember(tx.from)
              const to = getMember(tx.to)
              return (
                <div key={i} className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
                  <div className="flex items-center gap-3 mb-4">
                    {/* From */}
                    <div className="flex items-center gap-2.5 flex-1 min-w-0">
                      <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white flex-shrink-0"
                        style={{ background: from.color }}>
                        {from.name.charAt(0).toUpperCase()}
                      </div>
                      <div className="min-w-0">
                        <div className="font-semibold text-slate-900 text-sm truncate">{from.name}</div>
                        <div className="text-xs text-slate-400">sends payment</div>
                      </div>
                    </div>

                    <div className="flex flex-col items-center gap-0.5">
                      <div className="text-slate-300 text-lg">→</div>
                    </div>

                    {/* To */}
                    <div className="flex items-center gap-2.5 flex-1 min-w-0 justify-end">
                      <div className="min-w-0 text-right">
                        <div className="font-semibold text-slate-900 text-sm truncate">{to.name}</div>
                        <div className="text-xs text-slate-400">receives</div>
                      </div>
                      <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white flex-shrink-0"
                        style={{ background: to.color }}>
                        {to.name.charAt(0).toUpperCase()}
                      </div>
                    </div>
                  </div>
                  <div className="bg-orange-50 border border-orange-100 rounded-xl py-3 text-center">
                    <span className="text-2xl font-extrabold text-orange-500">${tx.amount.toFixed(2)}</span>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
