import { Link } from 'react-router-dom'
import { useEffect } from 'react'

/* ─── Reusable section wrapper ─── */
function Section({ children, className = '', style = {} }) {
  return (
    <section className={`section-fade ${className}`} style={style}>
      {children}
    </section>
  )
}

/* ─── Pill label ─── */
function Pill({ children }) {
  return (
    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-orange-600 mb-6"
      style={{ background: '#FFF7ED', border: '1.5px solid #FFEDD5' }}>
      {children}
    </div>
  )
}

/* ─── App mockup built in HTML ─── */
function AppMockup() {
  const trips = [
    { name: 'Japan 2025', dest: '📍 Tokyo, Japan', members: ['A','S','M','K'], color: '#F97316' },
    { name: 'Bali Trip', dest: '🗳️ Voting in progress', members: ['J','R','L'], color: '#8B5CF6' },
  ]
  return (
    <div className="relative w-full select-none" style={{ perspective: '1200px' }}>
      {/* Glow */}
      <div className="absolute inset-x-0 bottom-0 h-32 pointer-events-none"
        style={{ background: 'linear-gradient(to top, white, transparent)', zIndex: 10 }} />

      {/* Browser chrome */}
      <div className="relative rounded-2xl overflow-hidden shadow-2xl"
        style={{ border: '1.5px solid #E2E8F0', transform: 'rotateX(4deg) rotateY(-2deg)', transformOrigin: 'center bottom' }}>

        {/* Browser bar */}
        <div className="flex items-center gap-2 px-4 py-3 border-b border-slate-100" style={{ background: '#F8FAFC' }}>
          <div className="flex gap-1.5">
            {['#FC5753','#FDBC40','#33C748'].map(c => <div key={c} className="w-3 h-3 rounded-full" style={{ background: c }} />)}
          </div>
          <div className="flex-1 mx-3 bg-white rounded-lg px-3 py-1.5 flex items-center gap-2 border border-slate-200">
            <div className="w-3 h-3 rounded-full" style={{ background: 'linear-gradient(135deg,#F97316,#EA580C)' }} />
            <span className="text-xs text-slate-400 font-mono">triply.app/dashboard</span>
          </div>
        </div>

        {/* App content */}
        <div className="bg-white p-5" style={{ minHeight: '380px' }}>
          {/* App nav */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg flex items-center justify-center text-sm"
                style={{ background: 'linear-gradient(135deg,#F97316,#EA580C)' }}>✈️</div>
              <span className="font-bold text-slate-900 text-sm">Triply</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-orange-100 flex items-center justify-center text-xs font-bold text-orange-600">A</div>
              <span className="text-xs text-slate-400 hidden sm:block">Alex</span>
            </div>
          </div>

          <div className="text-lg font-extrabold text-slate-900 mb-1">Hey, Alex 👋</div>
          <div className="text-xs text-slate-400 mb-5">Where are you headed next?</div>

          {/* Create trip card */}
          <div className="rounded-xl p-4 mb-4 flex items-center gap-3"
            style={{ background: 'linear-gradient(135deg,#F97316,#EA580C)', boxShadow: '0 4px 16px rgba(249,115,22,0.3)' }}>
            <div className="w-9 h-9 rounded-lg bg-white/20 flex items-center justify-center text-base font-bold text-white">+</div>
            <div>
              <div className="text-white font-bold text-sm">Plan a new trip</div>
              <div className="text-orange-100 text-xs">Invite your crew</div>
            </div>
          </div>

          {/* Trip list */}
          <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Your trips</div>
          <div className="space-y-2">
            {trips.map(t => (
              <div key={t.name} className="flex items-center gap-3 p-3 rounded-xl border border-slate-100 hover:border-orange-200 transition-colors cursor-pointer"
                style={{ background: '#FAFAFA' }}>
                <div className="w-9 h-9 rounded-lg flex items-center justify-center text-sm font-bold text-white flex-shrink-0"
                  style={{ background: t.color }}>{t.name.charAt(0)}</div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-slate-900 text-sm truncate">{t.name}</div>
                  <div className="text-xs text-slate-400">{t.dest}</div>
                </div>
                <div className="flex -space-x-1.5">
                  {t.members.map((m, i) => (
                    <div key={i} className="w-5 h-5 rounded-full bg-orange-100 flex items-center justify-center text-[9px] font-bold text-orange-600 ring-1 ring-white">{m}</div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Floating cards */}
      <div className="absolute -left-6 top-24 bg-white rounded-2xl shadow-xl p-3.5 border border-slate-100 z-20 hidden md:block"
        style={{ minWidth: '180px' }}>
        <div className="text-xs text-slate-400 mb-1.5">Settlement ready 🎉</div>
        <div className="font-bold text-slate-900 text-sm">Alex → Sam</div>
        <div className="text-xl font-extrabold text-orange-500 mt-0.5">$47.00</div>
      </div>

      <div className="absolute -right-6 top-16 bg-white rounded-2xl shadow-xl p-3.5 border border-slate-100 z-20 hidden md:block">
        <div className="text-xs text-slate-400 mb-2">Top vote</div>
        <div className="flex items-center gap-2">
          <span className="text-2xl">🗼</span>
          <div>
            <div className="font-bold text-slate-900 text-sm">Paris</div>
            <div className="flex gap-0.5 mt-1">
              {[1,2,3,4].map(i => <div key={i} className="w-4 h-1.5 rounded-full bg-orange-500" />)}
              <div className="w-4 h-1.5 rounded-full bg-slate-200" />
            </div>
          </div>
        </div>
      </div>

      <div className="absolute -right-4 bottom-20 bg-white rounded-2xl shadow-xl p-3.5 border border-slate-100 z-20 hidden lg:block">
        <div className="flex items-center gap-2 text-xs">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-slate-500">5 members voted</span>
        </div>
      </div>
    </div>
  )
}

/* ─── NAV ─── */
function NavBar() {
  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm" style={{ borderBottom: '1px solid #F1F5F9' }}>
      <div className="max-w-7xl mx-auto px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl flex items-center justify-center text-sm"
            style={{ background: 'linear-gradient(135deg,#F97316,#EA580C)' }}>✈️</div>
          <span className="font-extrabold text-slate-900 text-xl tracking-tight">Triply</span>
        </div>
        <div className="hidden md:flex items-center gap-10">
          {[['Features','#features'],['How it works','#how-it-works'],['Destinations','#destinations']].map(([label, href]) => (
            <a key={label} href={href} className="text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors">{label}</a>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <Link to="/login" className="hidden sm:block text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors px-4 py-2">
            Sign in
          </Link>
          <Link to="/signup"
            className="text-sm font-bold text-white px-5 py-2.5 rounded-xl transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-orange-200"
            style={{ background: 'linear-gradient(135deg,#F97316,#EA580C)' }}>
            Get started free
          </Link>
        </div>
      </div>
    </nav>
  )
}

/* ─── HERO ─── */
function HeroSection() {
  return (
    <section style={{ background: 'linear-gradient(180deg, #FFF7ED 0%, #ffffff 60%)' }} className="pt-20 pb-0 overflow-hidden">
      <div className="max-w-7xl mx-auto px-8">
        {/* Top badge */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold text-orange-600"
            style={{ background: 'white', border: '1.5px solid #FFEDD5', boxShadow: '0 2px 12px rgba(249,115,22,0.1)' }}>
            <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
            Free for all groups — now in beta
          </div>
        </div>

        {/* Headline */}
        <div className="text-center max-w-5xl mx-auto mb-8">
          <h1 className="font-extrabold text-slate-900 leading-[1.05] tracking-tight mb-6"
            style={{ fontSize: 'clamp(48px, 7vw, 96px)' }}>
            Group trips,<br />
            <span style={{ background: 'linear-gradient(135deg,#F97316,#EA580C)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              finally easy.
            </span>
          </h1>
          <p className="text-slate-500 leading-relaxed mx-auto" style={{ fontSize: 'clamp(16px, 1.8vw, 22px)', maxWidth: '520px' }}>
            Vote on destinations, split every expense, and settle up — all in one place. Free forever.
          </p>
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
          <Link to="/signup"
            className="w-full sm:w-auto text-center font-bold text-white px-10 py-4 rounded-2xl text-base transition-all hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-orange-200"
            style={{ background: 'linear-gradient(135deg,#F97316,#EA580C)', boxShadow: '0 8px 32px rgba(249,115,22,0.35)' }}>
            Start planning for free →
          </Link>
          <Link to="/login"
            className="w-full sm:w-auto text-center font-semibold text-slate-600 px-10 py-4 rounded-2xl text-base bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50 transition-all">
            Sign in to existing trip
          </Link>
        </div>

        {/* Trust row */}
        <div className="flex items-center justify-center gap-8 mb-16 flex-wrap">
          {[['⚡','2 min setup'],['🔒','Private budgets'],['✅','Free forever'],['👥','Unlimited members']].map(([icon, text]) => (
            <div key={text} className="flex items-center gap-2 text-sm text-slate-400">
              <span>{icon}</span><span>{text}</span>
            </div>
          ))}
        </div>

        {/* App mockup */}
        <div className="max-w-3xl mx-auto px-4 sm:px-12">
          <AppMockup />
        </div>
      </div>
    </section>
  )
}

/* ─── STATS ─── */
function StatsSection() {
  return (
    <Section style={{ background: '#0F172A' }} className="py-20">
      <div className="max-w-5xl mx-auto px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-0 md:divide-x divide-slate-700">
          {[
            { n: '2,400+', label: 'Trips planned' },
            { n: '14,000+', label: 'Travelers' },
            { n: '$280k+', label: 'Expenses settled' },
            { n: '4.9 ★', label: 'Average rating' },
          ].map(s => (
            <div key={s.label} className="text-center px-6">
              <div className="font-extrabold mb-1" style={{ fontSize: '2rem', background: 'linear-gradient(135deg,#F97316,#FBBF24)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                {s.n}
              </div>
              <div className="text-slate-400 text-sm">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}

/* ─── FEATURES ─── */
function FeaturesSection() {
  const features = [
    { icon: '🗳️', title: 'Vote on destinations', desc: 'Every member swipes through destination cards privately. The group\'s top pick surfaces automatically — no more endless debates.', bg: '#FFF7ED', border: '#FFEDD5', iconBg: 'linear-gradient(135deg,#F97316,#EA580C)' },
    { icon: '💸', title: 'Split expenses instantly', desc: 'Log any expense in seconds. Split equally or custom amounts per person. Everyone always knows the running total.', bg: '#F0FDF4', border: '#D1FAE5', iconBg: 'linear-gradient(135deg,#10B981,#059669)' },
    { icon: '🤝', title: 'Auto-settle debts', desc: 'After the trip, Triply calculates the fewest bank transfers to settle everything. Clean, simple, done.', bg: '#EFF6FF', border: '#DBEAFE', iconBg: 'linear-gradient(135deg,#3B82F6,#2563EB)' },
    { icon: '🔗', title: 'One-click invites', desc: 'Share a single link. Anyone who clicks it can join the trip — no app install needed to get started.', bg: '#FDF4FF', border: '#FAE8FF', iconBg: 'linear-gradient(135deg,#A855F7,#7C3AED)' },
    { icon: '🔒', title: 'Private budgets', desc: 'Your budget range stays private. Triply uses it to surface destinations your whole group can afford.', bg: '#FFF7ED', border: '#FFEDD5', iconBg: 'linear-gradient(135deg,#F97316,#DC2626)' },
    { icon: '⚡', title: 'Live everything', desc: 'Votes, expenses, and member activity update in real-time for everyone. No refresh, no FOMO.', bg: '#FFFBEB', border: '#FEF3C7', iconBg: 'linear-gradient(135deg,#F59E0B,#D97706)' },
  ]

  return (
    <Section id="features" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-20">
          <Pill>Features</Pill>
          <h2 className="font-extrabold text-slate-900 tracking-tight mb-5" style={{ fontSize: 'clamp(32px, 4vw, 56px)' }}>
            Everything your group needs
          </h2>
          <p className="text-slate-400 text-lg max-w-lg mx-auto">
            One link. One app. From "where should we go?" to "here's what you owe."
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map(f => (
            <div key={f.title}
              className="rounded-3xl p-7 border transition-all hover:-translate-y-1 hover:shadow-xl"
              style={{ background: f.bg, borderColor: f.border }}>
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl mb-5 shadow-md"
                style={{ background: f.iconBg }}>
                {f.icon}
              </div>
              <h3 className="font-bold text-slate-900 text-lg mb-2">{f.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}

/* ─── HOW IT WORKS ─── */
function HowItWorksSection() {
  const steps = [
    { n: '01', title: 'Create a trip', desc: 'Name it, set rough dates, and share the invite link. Takes 60 seconds.', icon: '📝', preview: (
      <div className="rounded-2xl overflow-hidden border border-slate-100 shadow-sm">
        <div className="p-4" style={{ background: 'linear-gradient(135deg,#F97316,#EA580C)' }}>
          <div className="text-white font-bold text-sm mb-0.5">New trip</div>
          <div className="text-orange-100 text-xs">Give it a name and dates</div>
        </div>
        <div className="p-4 bg-white space-y-3">
          <div className="h-9 rounded-xl bg-slate-100 flex items-center px-3 text-xs text-slate-400">Summer Europe Tour</div>
          <div className="grid grid-cols-2 gap-2">
            <div className="h-9 rounded-xl bg-slate-100 flex items-center px-3 text-xs text-slate-400">Jun 12</div>
            <div className="h-9 rounded-xl bg-slate-100 flex items-center px-3 text-xs text-slate-400">Jun 28</div>
          </div>
          <div className="h-10 rounded-xl flex items-center justify-center text-white text-xs font-bold"
            style={{ background: 'linear-gradient(135deg,#F97316,#EA580C)' }}>Create & get invite link →</div>
        </div>
      </div>
    )},
    { n: '02', title: 'Everyone votes', desc: 'Members swipe on destination cards. The most-loved destination wins.', icon: '🗳️', preview: (
      <div className="rounded-2xl overflow-hidden border border-slate-100 shadow-sm bg-white p-4">
        <div className="text-xs font-semibold text-slate-400 mb-3">Vote on destinations</div>
        <div className="rounded-2xl overflow-hidden mb-3 flex items-center justify-center text-4xl"
          style={{ height: '100px', background: 'linear-gradient(135deg,#8B5CF6,#6D28D9)' }}>🗼</div>
        <div className="text-center mb-3">
          <div className="font-bold text-slate-900">Paris</div>
          <div className="text-xs text-slate-400">France · Culture</div>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div className="h-10 rounded-xl bg-red-50 border border-red-100 flex items-center justify-center text-lg">👎</div>
          <div className="h-10 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-lg">❤️</div>
        </div>
      </div>
    )},
    { n: '03', title: 'Track & settle', desc: 'Log expenses during the trip. Settle all debts with minimal transfers at the end.', icon: '💰', preview: (
      <div className="rounded-2xl overflow-hidden border border-slate-100 shadow-sm bg-white p-4 space-y-2">
        <div className="text-xs font-semibold text-slate-400 mb-1">Settlement</div>
        {[['Alex','Sam','$47.00','#F97316'],['Jordan','Riley','$23.50','#8B5CF6']].map(([f, t, amt, c]) => (
          <div key={f} className="flex items-center gap-2 p-2.5 rounded-xl border border-slate-100" style={{ background: '#FAFAFA' }}>
            <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white" style={{ background: c }}>{f[0]}</div>
            <div className="flex-1 text-xs text-slate-600"><span className="font-semibold">{f}</span> owes <span className="font-semibold">{t}</span></div>
            <div className="font-bold text-sm" style={{ color: c }}>{amt}</div>
          </div>
        ))}
        <div className="h-8 rounded-xl flex items-center justify-center text-white text-xs font-bold"
          style={{ background: 'linear-gradient(135deg,#F97316,#EA580C)' }}>All settled ✓</div>
      </div>
    )},
  ]

  return (
    <Section id="how-it-works" style={{ background: '#FAFAFA' }} className="py-32">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-20">
          <Pill>How it works</Pill>
          <h2 className="font-extrabold text-slate-900 tracking-tight mb-5" style={{ fontSize: 'clamp(32px, 4vw, 56px)' }}>
            Idea to adventure<br />in three steps
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <div key={step.title} className="relative">
              {i < 2 && (
                <div className="hidden md:block absolute top-8 left-full w-full h-px z-10"
                  style={{ background: 'repeating-linear-gradient(90deg,#FED7AA 0,#FED7AA 8px,transparent 8px,transparent 18px)', transform: 'translateX(-50%)' }} />
              )}
              <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm hover:shadow-lg transition-all h-full flex flex-col">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-lg font-extrabold text-white shadow-md"
                    style={{ background: 'linear-gradient(135deg,#F97316,#EA580C)' }}>
                    {step.n}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-slate-900">{step.title}</h3>
                    <p className="text-slate-400 text-xs mt-0.5">{step.desc}</p>
                  </div>
                </div>
                {step.preview}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}

/* ─── DESTINATIONS ─── */
function DestinationsSection() {
  const dests = [
    { city: 'Tokyo', country: 'Japan', tag: 'City', emoji: '🏙️', colors: ['#EC4899','#BE185D'] },
    { city: 'Bali', country: 'Indonesia', tag: 'Beach', emoji: '🌴', colors: ['#0EA5E9','#0369A1'] },
    { city: 'Paris', country: 'France', tag: 'Culture', emoji: '🗼', colors: ['#8B5CF6','#6D28D9'] },
    { city: 'Queenstown', country: 'New Zealand', tag: 'Adventure', emoji: '🎿', colors: ['#10B981','#047857'] },
    { city: 'Barcelona', country: 'Spain', tag: 'City Break', emoji: '🌅', colors: ['#F97316','#DC2626'] },
    { city: 'Santorini', country: 'Greece', tag: 'Relaxing', emoji: '🌊', colors: ['#06B6D4','#0891B2'] },
  ]

  return (
    <Section id="destinations" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <Pill>Destinations</Pill>
            <h2 className="font-extrabold text-slate-900 tracking-tight" style={{ fontSize: 'clamp(32px, 4vw, 56px)' }}>
              Where will<br />you go?
            </h2>
          </div>
          <p className="text-slate-400 text-base max-w-xs">
            10+ curated destinations in the voting deck, with new ones added regularly.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {dests.map((d, i) => (
            <div key={d.city}
              className={`relative rounded-3xl overflow-hidden group cursor-pointer transition-all hover:-translate-y-1 hover:shadow-2xl ${i === 0 ? 'row-span-2' : ''}`}>
              {/* Gradient bg */}
              <div className="w-full h-full flex items-center justify-center"
                style={{ background: `linear-gradient(145deg,${d.colors[0]},${d.colors[1]})`, minHeight: i === 0 ? '340px' : '160px' }}>
                <span className="text-7xl drop-shadow-xl group-hover:scale-110 transition-transform duration-300">{d.emoji}</span>
              </div>
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <span className="inline-block text-xs font-bold text-white/80 bg-white/20 backdrop-blur-sm rounded-full px-2.5 py-0.5 mb-1.5">{d.tag}</span>
                <div className="font-extrabold text-white text-base leading-tight">{d.city}</div>
                <div className="text-white/60 text-xs">{d.country}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}

/* ─── TESTIMONIALS ─── */
function TestimonialsSection() {
  const testimonials = [
    { quote: "We were 8 people trying to plan Japan. Triply turned weeks of WhatsApp chaos into a 10-minute setup. Genuinely life-changing for group travel.", name: 'Sarah K.', role: 'Organised a 2-week Japan trip', avatar: '👩' },
    { quote: "The settlement calculator alone is worth it. No more awkward 'who owes who' spreadsheets at the end of a trip.", name: 'Marcus T.', role: 'Backpacked Southeast Asia', avatar: '🧑' },
    { quote: "My friend group could never agree on anything. Triply's voting made everyone feel heard and we actually committed to a destination.", name: 'Priya M.', role: 'Euro trip with 5 friends', avatar: '👩🏽' },
  ]

  return (
    <Section style={{ background: '#FAFAFA' }} className="py-32">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-16">
          <Pill>Testimonials</Pill>
          <h2 className="font-extrabold text-slate-900 tracking-tight" style={{ fontSize: 'clamp(28px, 3.5vw, 48px)' }}>
            Loved by group travelers
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map(t => (
            <div key={t.name} className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm hover:shadow-lg transition-all flex flex-col">
              <div className="flex gap-0.5 mb-5">
                {[1,2,3,4,5].map(i => <span key={i} className="text-orange-400 text-base">★</span>)}
              </div>
              <p className="text-slate-600 leading-relaxed flex-1 mb-6">"{t.quote}"</p>
              <div className="flex items-center gap-3 pt-5 border-t border-slate-100">
                <div className="w-11 h-11 rounded-full bg-orange-50 border-2 border-orange-100 flex items-center justify-center text-2xl">{t.avatar}</div>
                <div>
                  <div className="font-bold text-slate-900 text-sm">{t.name}</div>
                  <div className="text-slate-400 text-xs">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}

/* ─── CTA ─── */
function CTASection() {
  return (
    <Section className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-8">
        <div className="rounded-[32px] p-16 md:p-24 text-center relative overflow-hidden"
          style={{ background: 'linear-gradient(145deg,#F97316 0%,#EA580C 50%,#C2410C 100%)', boxShadow: '0 32px 80px rgba(249,115,22,0.35)' }}>
          <div className="absolute top-0 right-0 w-80 h-80 opacity-15 pointer-events-none"
            style={{ background: 'radial-gradient(circle,#fff,transparent)', transform: 'translate(30%,-30%)' }} />
          <div className="absolute bottom-0 left-0 w-64 h-64 opacity-10 pointer-events-none"
            style={{ background: 'radial-gradient(circle,#fff,transparent)', transform: 'translate(-30%,30%)' }} />
          <div className="relative">
            <div className="text-6xl mb-6">✈️</div>
            <h2 className="font-extrabold text-white tracking-tight mb-5 leading-tight"
              style={{ fontSize: 'clamp(28px, 4vw, 52px)' }}>
              Your next trip is waiting.<br />Start planning today.
            </h2>
            <p className="text-orange-100 text-lg mb-10 max-w-md mx-auto">
              Free forever. Invite your whole crew in 60 seconds.
            </p>
            <Link to="/signup"
              className="inline-flex items-center gap-2 bg-white font-extrabold px-12 py-5 rounded-2xl text-base transition-all hover:-translate-y-1 hover:shadow-2xl"
              style={{ color: '#EA580C' }}>
              Create your trip for free →
            </Link>
          </div>
        </div>
      </div>
    </Section>
  )
}

/* ─── FOOTER ─── */
function Footer() {
  return (
    <footer style={{ borderTop: '1px solid #F1F5F9' }} className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl flex items-center justify-center text-sm"
            style={{ background: 'linear-gradient(135deg,#F97316,#EA580C)' }}>✈️</div>
          <span className="font-extrabold text-slate-900 text-lg">Triply</span>
        </div>
        <p className="text-slate-400 text-sm">© 2025 Triply. Made for adventurers.</p>
        <div className="flex gap-8">
          {['Privacy','Terms','Contact'].map(l => (
            <a key={l} href="#" className="text-slate-400 hover:text-slate-600 text-sm font-medium transition-colors">{l}</a>
          ))}
        </div>
      </div>
    </footer>
  )
}

/* ─── PAGE ─── */
export default function LandingPage() {
  useEffect(() => {
    const io = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.08 }
    )
    document.querySelectorAll('.section-fade').forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <div className="bg-white overflow-x-hidden">
      <NavBar />
      <HeroSection />
      <StatsSection />
      <FeaturesSection />
      <HowItWorksSection />
      <DestinationsSection />
      <TestimonialsSection />
      <CTASection />
      <Footer />
    </div>
  )
}
