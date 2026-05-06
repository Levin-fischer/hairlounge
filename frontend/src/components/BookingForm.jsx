import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import axios from 'axios'

const DAYS_CLOSED = [0, 1] // Sunday=0, Monday=1

function formatDate(d) {
  return d.toISOString().split('T')[0]
}

function getTomorrow() {
  const d = new Date()
  d.setDate(d.getDate() + 1)
  return d
}

function skipClosed(d) {
  while (DAYS_CLOSED.includes(d.getDay())) {
    d.setDate(d.getDate() + 1)
  }
  return d
}

export default function BookingForm({ preselectedService, preselectedServiceId }) {
  const [services, setServices] = useState([])
  const [times, setTimes] = useState([])
  const [timesLoading, setTimesLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})
  const [apiError, setApiError] = useState('')

  const defaultDate = formatDate(skipClosed(getTomorrow()))
  const [form, setForm] = useState({
    vorname: '',
    nachname: '',
    email: '',
    telefon: '',
    serviceId: '',
    datum: defaultDate,
    uhrzeit: '',
    nachricht: '',
  })

  useEffect(() => {
    axios.get('/api/services').then(res => setServices(res.data)).catch(() => {})
  }, [])

  useEffect(() => {
    if (preselectedService) {
      setForm(f => ({ ...f, serviceId: String(preselectedService.id) }))
    } else if (preselectedServiceId) {
      setForm(f => ({ ...f, serviceId: String(preselectedServiceId) }))
    }
  }, [preselectedService, preselectedServiceId])

  useEffect(() => {
    const handler = (e) => {
      setForm(f => ({ ...f, serviceId: String(e.detail.id) }))
    }
    window.addEventListener('selectService', handler)
    return () => window.removeEventListener('selectService', handler)
  }, [])

  useEffect(() => {
    if (!form.datum) return
    setTimesLoading(true)
    setForm(f => ({ ...f, uhrzeit: '' }))
    axios.get(`/api/bookings/available-times?date=${form.datum}`)
      .then(res => setTimes(res.data))
      .catch(() => setTimes([]))
      .finally(() => setTimesLoading(false))
  }, [form.datum])

  const validate = () => {
    const e = {}
    if (!form.vorname.trim()) e.vorname = 'Vorname ist erforderlich'
    if (!form.nachname.trim()) e.nachname = 'Nachname ist erforderlich'
    if (!form.email.trim()) e.email = 'E-Mail ist erforderlich'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Bitte gib eine gültige E-Mail-Adresse ein'
    if (!form.telefon.trim()) e.telefon = 'Telefonnummer ist erforderlich'
    if (!form.serviceId) e.serviceId = 'Bitte wähle einen Service'
    if (!form.datum) e.datum = 'Datum ist erforderlich'
    if (!form.uhrzeit) e.uhrzeit = 'Bitte wähle eine Uhrzeit'
    return e
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(f => ({ ...f, [name]: value }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
    setApiError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const validErrors = validate()
    if (Object.keys(validErrors).length > 0) {
      setErrors(validErrors)
      return
    }
    setLoading(true)
    setApiError('')
    try {
      await axios.post('/api/bookings', {
        ...form,
        serviceId: Number(form.serviceId),
        datum: form.datum,
        uhrzeit: form.uhrzeit + ':00',
      })
      setSubmitted(true)
    } catch (err) {
      const msg = err.response?.data?.message || err.response?.data || 'Ein Fehler ist aufgetreten. Bitte versuche es nochmal.'
      setApiError(typeof msg === 'string' ? msg : 'Ein Fehler ist aufgetreten.')
    } finally {
      setLoading(false)
    }
  }

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-16 px-6"
      >
        <div className="w-20 h-20 rounded-full bg-[#C9A96E]/10 border border-[#C9A96E]/30 flex items-center justify-center text-4xl mx-auto mb-6">
          ✓
        </div>
        <h3 className="display-font text-4xl text-[#C9A96E] mb-4">BUCHUNG ERHALTEN!</h3>
        <p className="text-[#9ca3af] text-base max-w-md mx-auto leading-relaxed mb-8">
          Danke für deine Buchung. Dein Termin wurde erfolgreich angefragt. Du erhältst in Kürze eine Bestätigung.
        </p>
        <button
          onClick={() => { setSubmitted(false); setForm({ ...form, uhrzeit: '', nachricht: '' }) }}
          className="btn-outline px-8 py-3 rounded-full text-sm cursor-pointer"
        >
          Weiteren Termin buchen
        </button>
      </motion.div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="grid md:grid-cols-2 gap-5">
        <div>
          <label htmlFor="vorname">Vorname *</label>
          <input
            id="vorname"
            name="vorname"
            value={form.vorname}
            onChange={handleChange}
            placeholder="Max"
            className={errors.vorname ? 'border-red-500/60' : ''}
          />
          {errors.vorname && <p className="text-red-400 text-xs mt-1">{errors.vorname}</p>}
        </div>
        <div>
          <label htmlFor="nachname">Nachname *</label>
          <input
            id="nachname"
            name="nachname"
            value={form.nachname}
            onChange={handleChange}
            placeholder="Muster"
            className={errors.nachname ? 'border-red-500/60' : ''}
          />
          {errors.nachname && <p className="text-red-400 text-xs mt-1">{errors.nachname}</p>}
        </div>
        <div>
          <label htmlFor="email">E-Mail *</label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="max@mail.ch"
            className={errors.email ? 'border-red-500/60' : ''}
          />
          {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
        </div>
        <div>
          <label htmlFor="telefon">Telefonnummer *</label>
          <input
            id="telefon"
            name="telefon"
            value={form.telefon}
            onChange={handleChange}
            placeholder="079 123 45 67"
            className={errors.telefon ? 'border-red-500/60' : ''}
          />
          {errors.telefon && <p className="text-red-400 text-xs mt-1">{errors.telefon}</p>}
        </div>
        <div className="md:col-span-2">
          <label htmlFor="serviceId">Service *</label>
          <select
            id="serviceId"
            name="serviceId"
            value={form.serviceId}
            onChange={handleChange}
            className={errors.serviceId ? 'border-red-500/60' : ''}
          >
            <option value="">Service auswählen</option>
            {services.map(s => (
              <option key={s.id} value={s.id}>
                {s.name} — CHF {s.preis.toFixed(0)} ({s.dauerInMinuten} min)
              </option>
            ))}
          </select>
          {errors.serviceId && <p className="text-red-400 text-xs mt-1">{errors.serviceId}</p>}
        </div>
        <div>
          <label htmlFor="datum">Datum *</label>
          <input
            id="datum"
            name="datum"
            type="date"
            value={form.datum}
            min={formatDate(getTomorrow())}
            onChange={handleChange}
            className={errors.datum ? 'border-red-500/60' : ''}
          />
          {errors.datum && <p className="text-red-400 text-xs mt-1">{errors.datum}</p>}
        </div>
        <div>
          <label htmlFor="uhrzeit">Uhrzeit *</label>
          {timesLoading ? (
            <div className="bg-[#1a1a1a] border border-[#252525] rounded-lg h-[46px] animate-pulse" />
          ) : (
            <select
              id="uhrzeit"
              name="uhrzeit"
              value={form.uhrzeit}
              onChange={handleChange}
              disabled={times.length === 0}
              className={errors.uhrzeit ? 'border-red-500/60' : ''}
            >
              <option value="">
                {times.length === 0 ? 'Kein freier Termin an diesem Tag' : 'Uhrzeit wählen'}
              </option>
              {times.map(t => (
                <option key={t} value={t.substring(0, 5)}>
                  {t.substring(0, 5)} Uhr
                </option>
              ))}
            </select>
          )}
          {errors.uhrzeit && <p className="text-red-400 text-xs mt-1">{errors.uhrzeit}</p>}
        </div>
        <div className="md:col-span-2">
          <label htmlFor="nachricht">Nachricht (optional)</label>
          <textarea
            id="nachricht"
            name="nachricht"
            value={form.nachricht}
            onChange={handleChange}
            rows={3}
            placeholder="Besondere Wünsche oder Anmerkungen..."
            style={{ resize: 'vertical' }}
          />
        </div>
      </div>

      <AnimatePresence>
        {apiError && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-5 p-4 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm"
          >
            {apiError}
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="submit"
        disabled={loading}
        className="btn-gold w-full py-4 rounded-full text-sm font-bold tracking-wider mt-6 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {loading ? 'Wird gesendet...' : 'TERMIN BUCHEN'}
      </button>

      <p className="text-center text-[#6b7280] text-xs mt-4">
        * Pflichtfelder. Mit dem Absenden akzeptierst du unsere Bedingungen.
      </p>
    </form>
  )
}
