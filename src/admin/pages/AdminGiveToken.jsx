// Reception: a patient has come, give the next number. The mobile number finds
// today's booking or the old patient; a new person only needs a name.
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { CircleCheck, Circle } from 'lucide-react'
import { supabase } from '../lib/supabase'
import { isoDate } from '../lib/dates'
import { fetchPatientIndex } from '../lib/patientIndex'
import { presets } from '../lib/presets'
import { hasNotifier } from '../lib/whatsapp'
import { giveToken, NOT_READY, sendToken, useTokens } from '../lib/opd'

const digits = (s) => (s || '').replace(/\D/g, '')
const key = (phone) => digits(phone).slice(-10)
const same = (a, b) => a.trim().toLowerCase() === b.trim().toLowerCase()

export default function AdminGiveToken() {
  const { tokens, state, reload } = useTokens(10000)
  const reasons = presets().services
  const [phone, setPhone] = useState('')
  const [known, setKnown] = useState({ patients: [], bookings: [] })
  const [chosen, setChosen] = useState('') // id of a found person; 'new' = somebody else
  const [name, setName] = useState('')
  const [reason, setReason] = useState('')
  const [all, setAll] = useState(false)
  const [send, setSend] = useState(true)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [done, setDone] = useState(null) // { token, isNew, message }

  useEffect(() => {
    let open = true
    Promise.all([
      fetchPatientIndex(),
      supabase.from('appointments').select('id, name, phone, service, status, patient_id').eq('preferred_date', isoDate()).in('status', ['pending', 'confirmed']),
    ]).then(([patients, { data }]) => { if (open) setKnown({ patients, bookings: data || [] }) })
    return () => { open = false }
  }, [])

  // People with this number: today's bookings first, then patients not among them
  const mobile = digits(phone)
  const full = mobile.length === 10
  const bookings = full ? known.bookings.filter((b) => key(b.phone) === mobile) : []
  const patients = full ? known.patients.filter((p) => key(p.phone) === mobile && !bookings.some((b) => b.patient_id === p.id || same(b.name, p.name))) : []
  const found = [
    ...bookings.map((b) => ({ id: b.id, name: b.name, info: `Booked for today${b.service ? ` · ${b.service}` : ''}`, booking: b })),
    ...patients.map((p) => ({ id: p.id, name: p.name, info: `Old patient · ${p.patient_code}`, patient: p })),
  ]
  const pick = found.find((f) => f.id === chosen) || (chosen !== 'new' && found[0]) || null
  const next = tokens.reduce((max, t) => Math.max(max, t.number), 0) + 1
  const waiting = tokens.filter((t) => t.status === 'waiting').length
  const chosenReason = reason || pick?.booking?.service || reasons[0]

  async function give() {
    if (mobile && !full) { setError('The mobile number must have 10 digits.'); return }
    if (!pick && !name.trim()) { setError('Please enter the name.'); return }
    setBusy(true)
    setError('')
    try {
      const { token, new: isNew } = await giveToken(pick?.booking
        ? { p_appointment_id: pick.booking.id, p_today: true, p_reason: reason || null }
        : { p_name: pick ? pick.name : name, p_phone: mobile, p_reason: chosenReason, p_patient_id: pick?.patient?.id || null })
      if (pick?.booking?.status === 'pending') await supabase.from('appointments').update({ status: 'confirmed' }).eq('id', pick.booking.id)
      setDone({ token, isNew, message: '' })
      setBusy(false)
      reload()
      if (!send || !hasNotifier() || !token.phone || !isNew) return
      setDone({ token, isNew, message: 'Sending on WhatsApp...' })
      const res = await sendToken(token)
      setDone((d) => (d?.token.id === token.id ? { ...d, message: res.ok ? 'Sent on WhatsApp.' : `WhatsApp message not sent: ${res.error}`, bad: !res.ok } : d))
    } catch (err) {
      setError(err.message)
      setBusy(false)
    }
  }

  function another() {
    setDone(null); setPhone(''); setName(''); setChosen(''); setReason(''); setAll(false)
  }

  if (state === 'off') return <div className="admin-panel"><p className="admin-empty">{NOT_READY}</p></div>

  if (done) {
    return (
      <div className="admin-panel tk-form">
        <div className="admin-panel-header"><h1>Give Token</h1></div>
        <section className="tk-slip" role="status">
          <small>{done.isNew ? 'Token given to' : 'Already has a token today'}</small>
          <b>{done.token.name}</b>
          <strong>{done.token.number}</strong>
          {done.message && <span className={done.bad ? 'bad' : ''}>{done.message}</span>}
        </section>
        <button type="button" className="m-btn m-btn-main tk-full" onClick={another}>Give another token</button>
        <Link to="/admin/tokens" replace className="m-btn tk-full">Go to OPD Tokens</Link>
      </div>
    )
  }

  return (
    <form className="admin-panel tk-form" noValidate onSubmit={(e) => { e.preventDefault(); give() }}>
      <div className="admin-panel-header"><h1>Give Token</h1></div>
      <section className="tk-slip">
        <small>Next free number</small>
        <strong>{state === 'loading' ? '–' : next}</strong>
        <span>{new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })} · {waiting} waiting now</span>
      </section>

      <label className="m-label" htmlFor="tk-phone">Mobile number</label>
      <input id="tk-phone" className="tk-input" type="tel" inputMode="numeric" autoComplete="off" maxLength={15} value={phone} placeholder="10 digits"
        onChange={(e) => { setPhone(e.target.value); setChosen(''); setError('') }} />

      {found.length > 0 && (
        <div className="tk-found" role="group" aria-label="Who is it?">
          {found.map((f) => (
            <button key={f.id} type="button" aria-pressed={pick?.id === f.id} className={pick?.id === f.id ? 'on' : ''} onClick={() => setChosen(f.id)}>
              {pick?.id === f.id ? <CircleCheck size={24} /> : <Circle size={24} />}<span><b>{f.name}</b><small>{f.info}</small></span>
            </button>
          ))}
          <button type="button" aria-pressed={!pick} className={!pick ? 'on' : ''} onClick={() => setChosen('new')}>
            {!pick ? <CircleCheck size={24} /> : <Circle size={24} />}<span><b>Somebody else</b><small>Same mobile number, new person</small></span>
          </button>
        </div>
      )}

      {!pick && (
        <>
          <label className="m-label" htmlFor="tk-name">Name</label>
          <input id="tk-name" className="tk-input" autoComplete="off" maxLength={100} value={name} placeholder="Patient's name" onChange={(e) => { setName(e.target.value); setError('') }} />
        </>
      )}

      <p className="m-label">Reason for visit</p>
      <div className="m-choice m-choice-wrap tk-reasons">
        {[...new Set([...(all ? reasons : reasons.slice(0, 5)), chosenReason])].map((r) => (
          <button key={r} type="button" className={chosenReason === r ? 'on' : ''} aria-pressed={chosenReason === r} onClick={() => setReason(r)}>{r}</button>
        ))}
        {!all && <button type="button" onClick={() => setAll(true)}>More...</button>}
      </div>

      {hasNotifier() && (
        <label className="m-box tk-sw">
          <span><b>Send token on WhatsApp</b><small>With a link to see the running number</small></span>
          <input type="checkbox" role="switch" checked={send} onChange={(e) => setSend(e.target.checked)} />
        </label>
      )}
      {error && <p className="m-error" role="alert">{error}</p>}
      <button type="submit" className="m-btn m-btn-main tk-full" disabled={busy}>{busy ? 'Please wait...' : 'Give token'}</button>
    </form>
  )
}
