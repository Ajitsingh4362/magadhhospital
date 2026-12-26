// Today's OPD line: who is with the doctor, "Call next", and who is waiting.
// The same page on the phone and on the computer. See lib/opd.js.
import { useCallback, useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, Ellipsis, MonitorPlay, Phone, Ticket, Undo2, UserX } from 'lucide-react'
import { supabase } from '../lib/supabase'
import { isoDate } from '../lib/dates'
import { hasNotifier } from '../lib/whatsapp'
import { callToken, giveToken, NOT_READY, sendNear, sendToken, useTokens } from '../lib/opd'

const LISTS = [['waiting', 'Waiting'], ['skipped', 'Skipped'], ['seen', 'Seen']]
const EMPTY = { waiting: 'Nobody is waiting.', skipped: 'Nobody was skipped.', seen: 'Nobody was seen yet today.' }

export default function AdminTokens() {
  const { tokens, state, reload } = useTokens(5000)
  const [list, setList] = useState('waiting')
  const [open, setOpen] = useState(null) // the row whose menu is open
  const [busy, setBusy] = useState('')
  const [note, setNote] = useState(null) // { text, bad }
  const [bookings, setBookings] = useState([])
  const navigate = useNavigate()

  const now = tokens.find((t) => t.status === 'now')
  const waiting = tokens.filter((t) => t.status === 'waiting')
  const started = Boolean(now) || tokens.some((t) => ['seen', 'skipped'].includes(t.status))
  const shown = tokens.filter((t) => t.status === list)
  const count = (status) => tokens.filter((t) => t.status === status).length

  // Bookings confirmed for today before tokens existed, or whose token failed
  const loadBookings = useCallback(async () => {
    const { data } = await supabase.from('appointments').select('id, name, phone').eq('preferred_date', isoDate()).eq('status', 'confirmed').order('created_at')
    setBookings(data || [])
  }, [])
  useEffect(() => {
    loadBookings()
  }, [loadBookings])
  const without = state === 'ok' ? bookings.filter((b) => !tokens.some((t) => t.appointment_id === b.id)) : []

  async function run(name, work) {
    setBusy(name)
    setNote(null)
    setOpen(null)
    try { await work() } catch (err) { setNote({ text: err.message, bad: true }) }
    await reload()
    setBusy('')
  }

  const step = (action, token) => run(action, async () => {
    const res = await callToken(action, now?.id, token?.id)
    // The line has moved; the messages may take a while and nobody waits for them
    if (res.near.length) {
      sendNear(res).then((failed) => {
        if (failed.length) setNote({ text: `WhatsApp could not tell number ${failed.join(' and ')} that they are near.`, bad: true })
      })
    }
  })

  const again = (t) => run('again', async () => {
    const res = await sendToken(t, true)
    if (!res.ok) throw new Error(`The message was not sent: ${res.error}`)
    setNote({ text: `Token ${t.number} sent to ${t.name}.` })
  })

  const giveAll = () => run('all', async () => {
    let failed = 0
    for (const [i, b] of without.entries()) {
      setNote({ text: `Giving tokens: ${i + 1} of ${without.length}...` })
      const { token } = await giveToken({ p_appointment_id: b.id })
      if (hasNotifier() && token.phone && !(await sendToken(token)).ok) failed++
    }
    setNote(failed ? { text: `Tokens given, but ${failed} WhatsApp message${failed > 1 ? 's were' : ' was'} not sent.`, bad: true } : { text: 'Tokens given.' })
  })

  function remove(t) {
    if (window.confirm(`Remove token ${t.number} of ${t.name}?\n\nThe number will not be called.`)) step('remove', t)
  }
  function callNow(t) {
    if (!now || window.confirm(`Call number ${t.number} now?\n\nNumber ${now.number} is marked as seen.`)) step('call', t)
  }

  if (state === 'off') return <div className="admin-panel"><p className="admin-empty">{NOT_READY}</p></div>
  if (state === 'loading') return <div className="admin-panel"><p className="admin-empty">Loading...</p></div>
  if (state === 'error') return <div className="admin-panel"><p className="admin-empty">Could not load the tokens. <button type="button" className="tk-link" onClick={reload}>Try again</button></p></div>

  const off = Boolean(busy)
  return (
    <div className="admin-panel tk-page">
      <div className="admin-panel-header">
        <h1>OPD Tokens</h1>
      </div>

      <div className="tk-side">
        <section className="m-hero tk-hero" aria-live="polite">
          <small>{now ? 'Now with the doctor' : started ? 'Nobody is with the doctor' : 'OPD not started yet'}</small>
          <div className="tk-now">
            <strong>{now ? now.number : '–'}</strong>
            {now && <p><b>{now.name}</b>{now.reason || 'OPD'}</p>}
          </div>
          <button type="button" className="tk-next" disabled={off || (!now && !waiting.length)} onClick={() => step('next')}>
            {waiting.length ? <>{started ? 'Call next' : 'Start with'}: {waiting[0].number} <ArrowRight size={22} strokeWidth={2.4} /></> : now ? `Number ${now.number} is done` : 'Nobody is waiting'}
          </button>
          <div className="tk-two">
            <button type="button" disabled={off || !started} onClick={() => step('back')}><Undo2 size={18} />Go back</button>
            <button type="button" disabled={off || !now} onClick={() => step('skip')}><UserX size={18} />Not here, skip</button>
          </div>
        </section>
        <Link to="/admin/tokens/new" className="tk-give"><Ticket size={21} />Give token</Link>
        <a href="/opd-tv" target="_blank" rel="noreferrer" className="tk-tv"><MonitorPlay size={19} />Open the waiting hall screen</a>
      </div>

      <div className="tk-main">
        {note && <p className={note.bad ? 'm-error tk-note' : 'm-msg tk-note'} role="status">{note.text}</p>}
        {without.length > 0 && (
          <div className="tk-without">
            <span><b>{without.length} confirmed booking{without.length > 1 ? 's' : ''} for today without a token</b>{without.slice(0, 3).map((b) => b.name).join(', ')}{without.length > 3 ? '...' : ''}</span>
            <button type="button" disabled={off} onClick={giveAll}>{busy === 'all' ? 'Please wait' : 'Give tokens'}</button>
          </div>
        )}
        <div className="m-seg">
          {LISTS.map(([key, label]) => (
            <button key={key} type="button" className={list === key ? 'on' : ''} aria-pressed={list === key} onClick={() => { setList(key); setOpen(null) }}>{label} {count(key)}</button>
          ))}
        </div>
        {!shown.length && <p className="admin-empty">{EMPTY[list]}</p>}
        <div className="m-cards">
          {shown.map((t) => (
            <div key={t.id} className="m-card tk-row">
              <span className="tk-n">{t.number}</span>
              <div className="m-card-main"><div className="m-card-text"><b>{t.name}</b><small>{t.reason || 'OPD'}{t.appointment_id ? ' · booked' : ''}</small></div></div>
              {t.phone && <a className="m-round" href={`tel:${t.phone}`} aria-label={`Call ${t.name} on the phone`}><Phone size={19} /></a>}
              <button type="button" className="tk-dots" aria-label={`More for token ${t.number}`} aria-expanded={open === t.id} onClick={() => setOpen(open === t.id ? null : t.id)}><Ellipsis size={22} /></button>
              {open === t.id && (
                <div className="tk-menu">
                  {t.status !== 'seen' && <button type="button" className="main" disabled={off} onClick={() => callNow(t)}>Call now</button>}
                  {t.status === 'skipped' && <button type="button" disabled={off} onClick={() => step('wait', t)}>Back in the line</button>}
                  {t.patient_id
                    ? <button type="button" onClick={() => navigate(`/admin/patients/${t.patient_id}`)}>Open profile</button>
                    : <button type="button" onClick={() => navigate(`/admin/patients/new?${new URLSearchParams({ name: t.name, phone: t.phone || '', service: t.reason || '', ...(t.appointment_id ? { appointment_id: t.appointment_id } : {}) })}`)}>Add as patient</button>}
                  {t.status !== 'seen' && t.phone && <button type="button" disabled={off} onClick={() => again(t)}>Send on WhatsApp</button>}
                  {t.status !== 'seen' && <button type="button" className="bad" disabled={off} onClick={() => remove(t)}>Remove token</button>}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
