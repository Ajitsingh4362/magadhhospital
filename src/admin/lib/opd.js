// OPD token numbers (supabase/migrations/20261227000000_opd_tokens.sql). The
// database keeps the line; this file asks it and sends the WhatsApp messages.
import { useCallback, useEffect, useRef, useState } from 'react'
import { supabase } from './supabase'
import { isoDate } from './dates'
import { hasCached, useCachedState } from './pageCache'
import { sendWhatsApp } from './whatsapp'
import { appointmentConfirmationMsg, opdNearMsg, opdTokenMsg } from './whatsappMessages'

// The table or a function is not there: the database step was not run yet
const notReady = (error) => ['42P01', '42883', 'PGRST205', 'PGRST202'].includes(error?.code)
export const NOT_READY = 'OPD tokens are not switched on yet. Run supabase/migrations/20261227000000_opd_tokens.sql in Supabase first.'

async function rpc(name, params) {
  const { data, error } = await supabase.rpc(name, params)
  if (error) throw new Error(notReady(error) ? NOT_READY : error.message)
  return data
}

const loadToday = () => supabase.from('opd_tokens').select('*').eq('day', isoDate()).order('number')

/** Today's tokens, asked again every few seconds while the page is on screen. */
export function useTokens(everyMs) {
  const [tokens, setTokens] = useCachedState('opd-tokens', [])
  const [state, setState] = useState(() => (hasCached('opd-tokens') ? 'ok' : 'loading')) // loading | ok | off | error
  const asked = useRef(0)

  const reload = useCallback(async () => {
    const mine = ++asked.current
    const { data, error } = await loadToday()
    if (mine !== asked.current) return // a newer question is on its way
    if (error) { setState((s) => (notReady(error) ? 'off' : s === 'ok' ? 'ok' : 'error')); return }
    setTokens(data)
    setState('ok')
  }, [setTokens])

  useEffect(() => {
    let timer
    let open = true
    const loop = async () => {
      clearTimeout(timer)
      if (document.visibilityState === 'visible') await reload()
      if (open) timer = setTimeout(loop, everyMs)
    }
    const shown = () => { if (document.visibilityState === 'visible') loop() }
    loop()
    document.addEventListener('visibilitychange', shown)
    return () => { open = false; clearTimeout(timer); document.removeEventListener('visibilitychange', shown) }
  }, [everyMs, reload])

  return { tokens, state, reload }
}

const FAILED = {
  changed: 'The line was just changed on another device. Look at the number and tap again if needed.',
  name: 'Please enter the name.',
  no_booking: 'This booking no longer exists.',
  no_patient: 'This patient no longer exists.',
}

/** One step in the line; returns the patients whose number is near now. */
export async function callToken(action, nowId, tokenId) {
  const res = await rpc('opd_call', { p_action: action, p_now: nowId || null, p_token: tokenId || null })
  if (!res.ok) throw new Error(FAILED[res.error] || 'That did not work. Please try again.')
  return res
}

/** Tells them on WhatsApp; returns the numbers that could not be reached. */
export async function sendNear({ near, number }) {
  const sent = await Promise.all(near.filter((t) => t.phone).map(async (t) => {
    const res = await sendWhatsApp({ number: t.phone, name: t.name, type: 'opd_token_near', message: opdNearMsg({ number: t.number, now: number }) })
    return res.ok ? null : t.number
  }))
  return sent.filter(Boolean)
}

export async function giveToken(person) {
  const res = await rpc('opd_give_token', person)
  if (!res.ok) throw new Error(FAILED[res.error] || 'The token could not be given. Please try again.')
  return res
}

export const sendToken = (t, open = false) =>
  sendWhatsApp({ number: t.phone, name: t.name, type: 'opd_token', open, message: opdTokenMsg(t) })

/**
 * Confirms a booking, gives it a token for its day and tells the patient both in
 * one WhatsApp message. Used wherever a booking can be confirmed.
 * Resolves once confirmed; `sent` is the message, still on its way.
 */
export async function confirmBooking(appt, doctor) {
  const { error } = await supabase.from('appointments').update({ status: 'confirmed' }).eq('id', appt.id)
  if (error) throw new Error(error.message)
  // No day chosen, or tokens not switched on: confirmed without a number
  const token = await rpc('opd_give_token', { p_appointment_id: appt.id }).then((r) => (r.ok ? r.token : null), () => null)
  const sent = appt.phone
    ? sendWhatsApp({ number: appt.phone, message: appointmentConfirmationMsg({ ...appt, doctor, token }), type: 'appointment_confirmation', name: appt.name, appointment_id: appt.id })
    : Promise.resolve({ ok: true })
  return { token, sent }
}

/** Cancelled or pending again: its number leaves the line. */
export async function unconfirmBooking(id, status) {
  const { error } = await supabase.from('appointments').update({ status }).eq('id', id)
  if (error) throw new Error(error.message)
  await rpc('opd_drop_booking', { p_appointment_id: id }).catch(() => {})
}
