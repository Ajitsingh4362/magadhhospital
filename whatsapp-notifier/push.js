// push.js
// "New appointment" notifications on the phones and computers where an admin
// turned alerts on (admin panel -> Alerts). They arrive even when the admin
// panel is closed.
//
// - The devices and the signing keys are kept in the whatsapp_auth table (this
//   service's own key/value store) under keys starting with "push-". Logging
//   WhatsApp out keeps them, see clearAll() in supabaseAuthState.js.
// - A new booking is noticed at once through Supabase Realtime, and at the
//   latest by the check every 20 seconds (Realtime connections can drop).
// - Every booking is announced once, also after a restart: it is claimed in
//   whatsapp_notification_log first.

const crypto = require('crypto')
const webpush = require('web-push')

const CHECK_EVERY_MS = 20 * 1000
const LOOK_BACK_MS = 2 * 60 * 60 * 1000 // bookings made while the service was down
const KEEP_FOR_S = 12 * 60 * 60 // how long the push service holds it for a phone that is off
const ANY_DAY = '2000-01-01' // "once ever" in whatsapp_notification_log

// Only the browsers' own push services, so nobody can make this server call other addresses
const PUSH_HOSTS = /(^|\.)(fcm\.googleapis\.com|push\.apple\.com|push\.services\.mozilla\.com|notify\.windows\.com)$/

const wait = (ms) => new Promise((r) => setTimeout(r, ms))
const keyFor = (endpoint) => `push-sub-${crypto.createHash('sha256').update(endpoint).digest('hex').slice(0, 40)}`

function validSubscription(s, allowedHosts = PUSH_HOSTS) {
  try {
    const url = new URL(s.endpoint)
    return url.protocol === 'https:' && allowedHosts.test(url.hostname) && s.endpoint.length < 1000 &&
      /^[\w-]{80,100}$/.test(s.keys.p256dh) && /^[\w-]{16,32}$/.test(s.keys.auth)
  } catch (_) { return false }
}

function createPush({ supabase, db, ensureSignedIn, claimNotificationSlot, website, send = webpush.sendNotification }) {
  const store = () => supabase.from('whatsapp_auth')
  let vapid = null

  // Made on the first start and kept: a new pair would silence every device
  async function keys() {
    if (vapid) return vapid
    await ensureSignedIn()
    const read = async () => {
      const { data, error } = await store().select('value').eq('key', 'push-vapid').maybeSingle()
      if (error) throw new Error(`Could not read the notification keys: ${error.message}`)
      return data?.value || null
    }
    let pair = await read()
    if (!pair) {
      const { error } = await store().insert({ key: 'push-vapid', value: webpush.generateVAPIDKeys() })
      pair = await read() // the saved one, also if another copy of this service was first
      if (!pair) throw new Error(`Could not save the notification keys: ${error?.message || 'not found after saving'}`)
    }
    vapid = pair
    return vapid
  }

  async function devices() {
    const { data, error } = await store().select('key, value').like('key', 'push-sub-%')
    if (error) throw new Error(`Could not read the alert devices: ${error.message}`)
    return data || []
  }

  async function sendTo(row, payload) {
    const { publicKey, privateKey } = await keys()
    for (let attempt = 1; ; attempt++) {
      try {
        await send({ endpoint: row.value.endpoint, keys: row.value.keys }, JSON.stringify(payload), {
          vapidDetails: { subject: `https://${website}`, publicKey, privateKey },
          TTL: KEEP_FOR_S, urgency: 'high', timeout: 10000,
        })
        return true
      } catch (err) {
        if (err.statusCode === 404 || err.statusCode === 410) { // alerts turned off or app removed
          await store().delete().eq('key', row.key)
          console.log('Alerts: removed a device that is gone')
          return false
        }
        if (attempt === 3) {
          console.error('Alerts: could not notify a device:', err.statusCode || '', err.message)
          return false
        }
        await wait(1500 * attempt)
      }
    }
  }

  const announced = new Set()
  let checking = null
  async function check() {
    await ensureSignedIn()
    const since = new Date(Date.now() - LOOK_BACK_MS).toISOString()
    const { data, error } = await supabase.from('appointments')
      .select('id, name, service, preferred_date, preferred_time, created_at')
      .eq('status', 'pending').gte('created_at', since).order('created_at', { ascending: false }).limit(20)
    if (error) throw new Error(error.message)
    const fresh = (data || []).filter((a) => !announced.has(a.id)).reverse()
    if (!fresh.length) return
    const to = await devices()
    for (const a of fresh) {
      if (to.length) {
        const mine = await claimNotificationSlot('appointment', a.id, 'admin_alert', ANY_DAY)
        if (mine) {
          const results = await Promise.all(to.map((d) => sendTo(d, {
            type: 'appointment', id: a.id, name: a.name, service: a.service,
            date: a.preferred_date, time: a.preferred_time, at: a.created_at,
          })))
          console.log(`Alerts: new booking sent to ${results.filter(Boolean).length} of ${to.length} device(s)`)
        }
      }
      announced.add(a.id)
    }
    if (announced.size > 2000) [...announced].slice(0, 1000).forEach((id) => announced.delete(id))
  }
  // One at a time; a booking that arrives during a check gets its own check after it
  function checkSoon() {
    checking = (checking || Promise.resolve()).then(check).catch((err) => console.error('Alerts: check failed:', err.message))
    return checking
  }

  async function start() {
    let busy = false
    setInterval(async () => {
      if (busy) return
      busy = true
      await checkSoon()
      busy = false
    }, CHECK_EVERY_MS)
    for (;;) { // the login may need a few tries right after a start
      try { await keys(); break } catch (err) { console.error('Alerts:', err.message); await wait(15000) }
    }
    checkSoon()
    db.channel('appointment-alerts')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'appointments' }, () => { checkSoon() })
      .subscribe()
  }

  // requireMember: any login of this clinic, checked by the database itself
  function routes(app, { requireMember, limiter }) {
    const route = (fn) => (req, res) => fn(req, res).catch((err) => {
      console.error('Alerts:', err.message)
      res.status(500).json({ ok: false, error: 'The alert service could not do that. Please try again.' })
    })

    app.get('/push/key', limiter, route(async (req, res) => { res.json({ ok: true, key: (await keys()).publicKey }) }))

    app.post('/push/subscribe', limiter, requireMember, route(async (req, res) => {
      const { subscription, session } = req.body || {}
      if (!validSubscription(subscription)) return res.status(400).json({ ok: false, error: 'This browser sent an unknown kind of subscription.' })
      const { endpoint, keys: { p256dh, auth } } = subscription
      const { error } = await store().upsert({
        key: keyFor(endpoint), updated_at: new Date().toISOString(),
        value: { endpoint, keys: { p256dh, auth }, session: typeof session === 'string' ? session.slice(0, 60) : null },
      })
      if (error) throw new Error(error.message)
      res.json({ ok: true })
    }))

    // This device (endpoint), or a device that was logged out from the Devices page (session)
    app.post('/push/unsubscribe', limiter, requireMember, route(async (req, res) => {
      const { endpoint, session } = req.body || {}
      const gone = (await devices()).filter((d) => (endpoint && d.value.endpoint === endpoint) || (session && d.value.session === session))
      for (const d of gone) {
        const { error } = await store().delete().eq('key', d.key)
        if (error) throw new Error(error.message)
      }
      res.json({ ok: true, removed: gone.length })
    }))

    // Sent a few seconds later, so there is time to lock the phone
    app.post('/push/test', limiter, requireMember, route(async (req, res) => {
      const device = (await devices()).find((d) => d.value.endpoint === req.body?.endpoint)
      if (!device) return res.status(404).json({ ok: false, error: 'Alerts are not on for this device.' })
      res.json({ ok: true })
      await wait(5000)
      await sendTo(device, { type: 'test', id: `test-${Date.now()}`, at: new Date().toISOString() })
    }))
  }

  return { start, routes, check: checkSoon }
}

module.exports = { createPush, validSubscription }
