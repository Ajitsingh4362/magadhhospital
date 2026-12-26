// Patient report on the hospital's own prescription pad.
//   page 1  = the latest visit; free space is left blank to write on by pen
//   page 2+ = the rest of a long prescription, medical history, earlier visits
// The pad itself (Hindi heading, doctors, test list, notice) is one picture,
// public/images/report-pad.png, made from scripts/report-pad/pad.html. Only the
// patient's details are drawn here, so the positions below must match that page.
// Wt, B.P and D/O-S/O-W/O have no field in the admin panel: left blank for the pen.

import { W, H, INK, MUTED, fmtDate, loadJsPDF, loadImage } from './pdfLetterhead'
import { getTenant, clinicSite, portalLoginUrl } from './tenantStore'
import { portalPassword } from './patientPortal'

const PAD_IMAGE = '/images/report-pad.png'
const BLUE = [43, 47, 102]
const RED = [181, 42, 47]

// The blank writing area of the pad (mm)
const LEFT = 50
const RIGHT = 196
const TOP = 93
const BOTTOM = 215

// jsPDF's built-in fonts only know Western letters and can't join Hindi ones.
// Any text outside that set is drawn by the browser and placed as a picture.
const WESTERN = /^[\x20-\x7E\xA0-\xFF\u2013\u2014\u2018\u2019\u201C\u201D\u2022\u2026]*$/
const MM_PER_PT = 25.4 / 72
const PX_PER_PT = 300 / 72
const canvasFont = (style, size) =>
  `${style === 'bold' ? '700 ' : ''}${size * PX_PER_PT}px "Noto Sans Devanagari", "Nirmala UI", Mangal, sans-serif`

function textTools(doc) {
  const ctx = document.createElement('canvas').getContext('2d')

  const width = (s, style, size) => {
    if (WESTERN.test(s)) {
      doc.setFont('helvetica', style); doc.setFontSize(size)
      return doc.getTextWidth(s)
    }
    ctx.font = canvasFont(style, size)
    return (ctx.measureText(s).width / PX_PER_PT) * MM_PER_PT
  }

  const put = (value, x, y, { color = INK, style = 'normal', size = 10 } = {}) => {
    const s = String(value ?? '')
    if (!s.trim()) return
    if (WESTERN.test(s)) {
      doc.setFont('helvetica', style); doc.setFontSize(size); doc.setTextColor(...color)
      doc.text(s, x, y)
      return
    }
    const px = size * PX_PER_PT
    const cv = document.createElement('canvas')
    ctx.font = canvasFont(style, size)
    cv.width = Math.ceil(ctx.measureText(s).width) + 4
    cv.height = Math.ceil(px * 1.8)
    const c = cv.getContext('2d')
    c.font = canvasFont(style, size)
    c.fillStyle = `rgb(${color.join(',')})`
    c.fillText(s, 0, px * 1.2)
    const mm = (n) => (n / PX_PER_PT) * MM_PER_PT
    doc.addImage(cv.toDataURL('image/png'), 'PNG', x, y - mm(px * 1.2), mm(cv.width), mm(cv.height), undefined, 'FAST')
  }

  // Splits text into lines that fit w (mm); keeps the writer's own line breaks
  const wrap = (value, w, style = 'normal', size = 10) => {
    const out = []
    String(value ?? '').replace(/\t/g, ' ').split(/\r?\n/).forEach((para) => {
      let cur = ''
      para.split(/ +/).forEach((word) => {
        const next = cur ? cur + ' ' + word : word
        if (width(next, style, size) <= w) { cur = next; return }
        if (cur) out.push(cur)
        cur = word
        while (width(cur, style, size) > w) { // one very long word
          let n = cur.length - 1
          while (n > 1 && width(cur.slice(0, n), style, size) > w) n--
          out.push(cur.slice(0, n)); cur = cur.slice(n)
        }
      })
      out.push(cur)
    })
    return out
  }

  // One line that fits w: shrinks a little first, then cuts with "..."
  const fit = (value, x, y, w, { style = 'bold', size = 10.5, color = INK } = {}) => {
    let s = String(value ?? '').replace(/\s+/g, ' ').trim()
    if (!s) return
    let z = size
    while (z > 7.5 && width(s, style, z) > w) z -= 0.5
    if (width(s, style, z) > w) {
      while (s.length > 1 && width(s + '...', style, z) > w) s = s.slice(0, -1)
      s = s.trimEnd() + '...'
    }
    put(s, x, y, { style, size: z, color })
  }

  return { width, put, wrap, fit }
}

// doctors: the clinic's doctors, used to name the one who saw the patient
export async function generatePatientPDF({ patient, medical, consultations, doctors = [], autoPrint = false }) {
  const [jsPDF, pad] = await Promise.all([loadJsPDF(), loadImage(PAD_IMAGE)])
  if (!/^data:image\/png/.test(pad || '')) throw new Error('The report page design could not be loaded')
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' })
  const { width, put, wrap, fit } = textTools(doc)
  // Hindi text needs its font ready before it is drawn
  try { await document.fonts?.load(canvasFont('normal', 10), 'क') } catch { /* the system font is used */ }

  medical = medical || {}
  const visits = [...(consultations || [])].sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0))
  const latest = visits[0] || null
  const doctorName = (visit) => (doctors || []).find((d) => d.id === visit?.doctor_id)?.name || ''

  // Patient ID and password at the foot of every page
  const loginStrip = () => {
    if (!patient.patient_code) return
    const y = 288.6
    doc.setDrawColor(...BLUE); doc.setLineWidth(0.3)
    doc.roundedRect(12, y - 5, 186, 7.6, 1.5, 1.5, 'S')
    let x = 15
    const pair = (label, value) => {
      put(label, x, y, { size: 9, color: BLUE }); x += width(label, 'normal', 9) + 1.5
      put(value, x, y, { size: 11, style: 'bold', color: RED }); x += width(value, 'bold', 11) + 7
    }
    pair('Patient ID:', patient.patient_code)
    const pw = portalPassword(patient.phone)
    if (pw) pair('Password:', pw)
    const link = clinicSite() + '/patient-login'
    const lw = width(link, 'bold', 9)
    const label = 'See report online:'
    put(label, 195 - lw - 1.5 - width(label, 'normal', 8.5), y, { size: 8.5, color: MUTED })
    doc.setFont('helvetica', 'bold'); doc.setFontSize(9); doc.setTextColor(...BLUE)
    doc.textWithLink(link, 195 - lw, y, { url: portalLoginUrl() })
  }

  const drawPad = () => {
    doc.addImage(pad, 'PNG', 0, 0, W, H, 'pad', 'FAST')
    fit(patient.name, 27, 70.6, 102)
    fit(patient.age, 143, 70.6, 21)
    fit(patient.gender ? patient.gender[0].toUpperCase() + patient.gender.slice(1) : '', 177.5, 70.6, 20)
    fit(patient.address, 126.5, 76.8, 71, { size: 10 })
    fit(fmtDate(latest?.date || new Date()), 164, 83, 33)
    loginStrip()
  }

  drawPad()
  let y = TOP
  const newPage = () => { doc.addPage(); drawPad(); y = TOP }
  const need = (h) => { if (y + h > BOTTOM) newPage() }

  // "C/C: text", the text wrapped beside its label
  const row = (label, value, { size = 10.5, lh = 5.2 } = {}) => {
    if (!String(value ?? '').trim()) return
    const lw = Math.max(22, width(label, 'bold', size) + 2)
    wrap(String(value).trim(), RIGHT - LEFT - lw, 'normal', size).forEach((l, i) => {
      need(lh)
      if (i === 0) put(label, LEFT, y, { style: 'bold', size, color: BLUE })
      put(l, LEFT + lw, y, { size })
      y += lh
    })
    y += 1.6
  }
  const prescription = (value, { size = 11, lh = 6.4 } = {}) => {
    if (!String(value ?? '').trim()) return
    need(lh * 2 + 3)
    y += 2
    put('Rx', LEFT, y + 1, { style: 'bold', size: size + 5, color: BLUE })
    wrap(String(value).trim(), RIGHT - LEFT - 12, 'normal', size).forEach((l) => {
      if (y + lh > BOTTOM) {
        put('Medicines continue on the next page', LEFT + 12, 219, { style: 'bold', size: 9, color: RED })
        newPage()
        put('Rx (continued)', LEFT, y, { style: 'bold', size: 11, color: BLUE })
        y += 7
      }
      put(l, LEFT + 12, y, { size })
      y += lh
    })
    y += 2
  }

  // ─── Latest visit ──────────────────────────────────────
  const history = [
    medical.past_medical_history,
    medical.allergies && 'Allergy: ' + medical.allergies,
  ].filter(Boolean).join(' | ')
  row('Doctor:', doctorName(latest))
  row('C/C:', latest?.chief_complaint || medical.chief_complaint)
  row('M/H:', history)
  row('O/E:', latest?.observations)
  row('Diagnosis:', latest?.diagnosis)
  prescription(latest?.prescription)
  row('Next visit:', latest?.follow_up_date && fmtDate(latest.follow_up_date, { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' }))

  // ─── Medical history and earlier visits ────────────────
  const medItems = [
    ['Family history:', medical.family_history],
    ['Current medicines:', medical.current_medications],
    ['Blood group:', patient.blood_group],
  ].filter((r) => r[1])
  const earlier = visits.slice(1, 11)
  const small = { size: 9.5, lh: 4.7 }
  const section = (title) => {
    need(20)
    put(title, LEFT, y, { style: 'bold', size: 11, color: RED })
    doc.setDrawColor(...RED); doc.setLineWidth(0.3); doc.line(LEFT, y + 1.5, RIGHT, y + 1.5)
    y += 7.5
  }

  if (medItems.length || earlier.length) {
    newPage()
    if (medItems.length) {
      section('MEDICAL HISTORY')
      medItems.forEach(([k, v]) => row(k, v, small))
      y += 3
    }
    if (earlier.length) {
      section('EARLIER VISITS')
      earlier.forEach((c) => {
        need(18)
        put([fmtDate(c.date), doctorName(c)].filter(Boolean).join('  -  '), LEFT, y, { style: 'bold', size: 10, color: RED })
        y += 5.4
        row('C/C:', c.chief_complaint, small)
        row('O/E:', c.observations, small)
        row('Diagnosis:', c.diagnosis, small)
        prescription(c.prescription, { size: 9.5, lh: 5 })
        row('Next visit:', c.follow_up_date && fmtDate(c.follow_up_date), small)
        y += 3
      })
      if (visits.length > 11) { need(6); put(`... and ${visits.length - 11} older visits`, LEFT, y, { size: 9, color: MUTED }) }
    }
  }

  const total = doc.getNumberOfPages()
  if (total > 1) {
    for (let p = 1; p <= total; p++) {
      doc.setPage(p)
      const s = `Page ${p} of ${total}`
      put(s, RIGHT - width(s, 'normal', 8), 219, { size: 8, color: MUTED })
    }
  }

  const filename = (getTenant()?.code_prefix || 'Patient') + '-Report-' + (patient.name || 'Patient').replace(/\s+/g, '-') + '-' + new Date().toISOString().split('T')[0] + '.pdf'
  if (autoPrint) {
    const url = URL.createObjectURL(doc.output('blob'))
    const win = window.open(url, '_blank')
    if (win) win.onload = () => setTimeout(() => win.print(), 500)
  } else {
    doc.save(filename)
  }
}
