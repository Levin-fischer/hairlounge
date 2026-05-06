import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import axios from 'axios'

const STATUS = {
  ANGEFRAGT:  { label: 'Angefragt',  textColor: 'text-amber-400',   bg: 'bg-amber-400/10',   border: 'border-amber-400/30' },
  BESTAETIGT: { label: 'Bestätigt',  textColor: 'text-emerald-400', bg: 'bg-emerald-400/10', border: 'border-emerald-400/30' },
  ABGESAGT:   { label: 'Abgesagt',   textColor: 'text-red-400',     bg: 'bg-red-400/10',     border: 'border-red-400/30' },
}

const fmt = (dateStr) =>
  new Date(dateStr + 'T00:00:00').toLocaleDateString('de-CH', {
    weekday: 'short', day: '2-digit', month: '2-digit', year: 'numeric',
  })

const fmtTime = (t) => String(t).slice(0, 5)

function LoginPage({ onLogin }) {
  const [pw, setPw] = useState('')
  const [err, setErr] = useState('')
  const [loading, setLoading] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setErr('')
    const creds = btoa(`admin:${pw}`)
    try {
      await axios.get('/api/admin/bookings', { headers: { Authorization: `Basic ${creds}` } })
      localStorage.setItem('hl_admin', creds)
      onLogin(creds)
    } catch {
      setErr('Falsches Passwort.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-sm"
      >
        <p className="display-font text-3xl gold-text tracking-widest mb-1">HAIR LOUNGE</p>
        <p className="text-[#4b5563] text-xs tracking-[0.2em] uppercase mb-10">Administration</p>

        <form onSubmit={submit} className="bg-[#111111] border border-[#252525] rounded-2xl p-8 flex flex-col gap-5">
          <div>
            <label className="text-[10px] font-semibold text-[#6b7280] tracking-[0.15em] uppercase block mb-2">
              Passwort
            </label>
            <input
              type="password"
              value={pw}
              onChange={e => setPw(e.target.value)}
              autoFocus
              className="w-full bg-[#0a0a0a] border border-[#252525] rounded-xl px-4 py-3 text-[#f5f5f5] text-sm focus:outline-none focus:border-[#C9A96E]/50 transition-colors"
              placeholder="••••••••"
            />
          </div>
          {err && <p className="text-red-400 text-sm">{err}</p>}
          <button
            type="submit"
            disabled={loading}
            className="btn-gold py-3.5 rounded-xl text-sm font-bold tracking-wider disabled:opacity-50"
          >
            {loading ? 'Lädt...' : 'ANMELDEN'}
          </button>
        </form>
      </motion.div>
    </div>
  )
}

function BookingCard({ b, creds, onUpdate, onDelete }) {
  const cfg = STATUS[b.status]
  const [delConfirm, setDelConfirm] = useState(false)

  const patchStatus = async (status) => {
    const res = await axios.patch(`/api/admin/bookings/${b.id}/status`,
      { status },
      { headers: { Authorization: `Basic ${creds}` } }
    )
    onUpdate(res.data)
  }

  const remove = async () => {
    await axios.delete(`/api/admin/bookings/${b.id}`, { headers: { Authorization: `Basic ${creds}` } })
    onDelete(b.id)
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.3 }}
      className="bg-[#111111] border border-[#252525] rounded-2xl p-6 flex flex-col gap-4"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[#f5f5f5] font-semibold text-base">{b.vorname} {b.nachname}</p>
          <p className="text-[#C9A96E] text-sm font-medium mt-0.5">{b.serviceName}</p>
        </div>
        <span className={`text-[10px] font-bold tracking-[0.15em] uppercase px-2.5 py-1 rounded-full border ${cfg.textColor} ${cfg.bg} ${cfg.border}`}>
          {cfg.label}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-x-4 gap-y-2">
        <Info label="Datum"   value={fmt(b.datum)} />
        <Info label="Uhrzeit" value={fmtTime(b.uhrzeit) + ' Uhr'} gold />
        <Info label="Telefon" value={b.telefon} />
        <Info label="E-Mail"  value={b.email} />
      </div>

      {b.nachricht && (
        <p className="text-[#6b7280] text-xs leading-relaxed border-t border-[#1a1a1a] pt-3">
          {b.nachricht}
        </p>
      )}

      <div className="flex gap-2 pt-1 border-t border-[#1a1a1a]">
        {b.status === 'ANGEFRAGT' && (
          <button
            onClick={() => patchStatus('BESTAETIGT')}
            className="flex-1 py-2 text-xs font-semibold rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20 transition-colors"
          >
            Bestätigen
          </button>
        )}
        {(b.status === 'ANGEFRAGT' || b.status === 'BESTAETIGT') && (
          <button
            onClick={() => patchStatus('ABGESAGT')}
            className="flex-1 py-2 text-xs font-semibold rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 hover:bg-red-500/20 transition-colors"
          >
            Absagen
          </button>
        )}
        {delConfirm ? (
          <>
            <button
              onClick={remove}
              className="px-3 py-2 text-xs font-semibold rounded-lg bg-red-600 text-white hover:bg-red-700 transition-colors"
            >
              Sicher?
            </button>
            <button
              onClick={() => setDelConfirm(false)}
              className="px-3 py-2 text-xs rounded-lg border border-[#252525] text-[#6b7280] hover:text-[#f5f5f5] transition-colors"
            >
              Nein
            </button>
          </>
        ) : (
          <button
            onClick={() => setDelConfirm(true)}
            className="px-3 py-2 text-xs rounded-lg border border-[#252525] text-[#6b7280] hover:border-red-500/40 hover:text-red-400 transition-colors ml-auto"
          >
            Löschen
          </button>
        )}
      </div>
    </motion.div>
  )
}

function Info({ label, value, gold }) {
  return (
    <div>
      <p className="text-[10px] text-[#4b5563] uppercase tracking-[0.1em] mb-0.5">{label}</p>
      <p className={`text-sm font-medium ${gold ? 'text-[#C9A96E]' : 'text-[#9ca3af]'}`}>{value}</p>
    </div>
  )
}

const FILTERS = ['Alle', 'Angefragt', 'Bestätigt', 'Abgesagt']
const FILTER_MAP = { Angefragt: 'ANGEFRAGT', Bestätigt: 'BESTAETIGT', Abgesagt: 'ABGESAGT' }

function AdminPanel({ creds, onLogout }) {
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('Alle')

  const load = useCallback(async () => {
    try {
      const res = await axios.get('/api/admin/bookings', { headers: { Authorization: `Basic ${creds}` } })
      setBookings(res.data)
    } catch (e) {
      if (e.response?.status === 401) onLogout()
    } finally {
      setLoading(false)
    }
  }, [creds, onLogout])

  useEffect(() => { load() }, [load])

  const visible = filter === 'Alle'
    ? bookings
    : bookings.filter(b => b.status === FILTER_MAP[filter])

  const count = (s) => bookings.filter(b => b.status === s).length

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#f5f5f5]">
      <header className="border-b border-[#1a1a1a] px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <span className="display-font text-xl gold-text tracking-widest">HAIR LOUNGE</span>
          <span className="text-[#4b5563] text-xs hidden sm:block">/ Admin</span>
        </div>
        <button
          onClick={onLogout}
          className="text-xs text-[#6b7280] border border-[#252525] px-4 py-2 rounded-full hover:text-[#f5f5f5] hover:border-[#4b5563] transition-colors"
        >
          Abmelden
        </button>
      </header>

      <div className="max-w-5xl mx-auto px-6 py-10">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-bold text-[#f5f5f5]">Buchungen</h1>
          <button onClick={load} className="text-xs text-[#6b7280] hover:text-[#C9A96E] transition-colors">
            Aktualisieren
          </button>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-10">
          <StatCard label="Offen"      value={count('ANGEFRAGT')}  color="text-amber-400" />
          <StatCard label="Bestätigt"  value={count('BESTAETIGT')} color="text-emerald-400" />
          <StatCard label="Abgesagt"   value={count('ABGESAGT')}   color="text-red-400" />
        </div>

        <div className="flex gap-2 mb-8 flex-wrap">
          {FILTERS.map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-5 py-2 rounded-full text-xs font-medium transition-all ${
                filter === f
                  ? 'bg-[#C9A96E] text-[#0a0a0a] font-semibold'
                  : 'border border-[#252525] text-[#6b7280] hover:border-[#C9A96E]/40 hover:text-[#f5f5f5]'
              }`}
            >
              {f}
              {f !== 'Alle' && (
                <span className="ml-1.5 opacity-60">
                  {bookings.filter(b => b.status === FILTER_MAP[f]).length}
                </span>
              )}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="grid sm:grid-cols-2 gap-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-56 bg-[#111111] rounded-2xl animate-pulse" />
            ))}
          </div>
        ) : visible.length === 0 ? (
          <div className="text-center py-20 text-[#4b5563]">
            <p className="text-lg mb-2">Keine Buchungen</p>
            <p className="text-sm">Für diesen Filter sind keine Einträge vorhanden.</p>
          </div>
        ) : (
          <motion.div layout className="grid sm:grid-cols-2 gap-4">
            <AnimatePresence mode="popLayout">
              {visible.map(b => (
                <BookingCard
                  key={b.id}
                  b={b}
                  creds={creds}
                  onUpdate={updated => setBookings(prev => prev.map(x => x.id === updated.id ? updated : x))}
                  onDelete={id => setBookings(prev => prev.filter(x => x.id !== id))}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </div>
  )
}

function StatCard({ label, value, color }) {
  return (
    <div className="bg-[#111111] border border-[#252525] rounded-xl p-5 text-center">
      <p className={`text-3xl font-bold ${color} mb-1`}>{value}</p>
      <p className="text-[#6b7280] text-xs">{label}</p>
    </div>
  )
}

export default function AdminPage() {
  useEffect(() => { document.title = 'Hair Lounge | Admin' }, [])
  const [creds, setCreds] = useState(() => localStorage.getItem('hl_admin'))

  const logout = () => {
    localStorage.removeItem('hl_admin')
    setCreds(null)
  }

  if (!creds) return <LoginPage onLogin={setCreds} />
  return <AdminPanel creds={creds} onLogout={logout} />
}
