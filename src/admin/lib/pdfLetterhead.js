import { getTenant } from './tenantStore'

// Shared helpers for the clinic's PDFs (patient report, invoice). jsPDF's
// built-in fonts can't shape Hindi: callers draw Hindi text as a picture.

export const W = 210
export const H = 297
export const M = 12

export const INK = [31, 35, 64]
export const MUTED = [95, 100, 120]
const LINE = [170, 176, 196]

export const fmtDate = (d, opts = { day: '2-digit', month: 'short', year: 'numeric' }) =>
  d ? new Date(d).toLocaleDateString('en-IN', opts) : ''

export async function loadJsPDF() {
  if (!window.jspdf) {
    await new Promise((resolve, reject) => {
      const script = document.createElement('script')
      script.src = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js'
      script.onload = resolve
      script.onerror = reject
      document.head.appendChild(script)
    })
  }
  return window.jspdf.jsPDF
}

export async function loadImage(url) {
  try {
    const blob = await (await fetch(url)).blob()
    return await new Promise((res) => {
      const r = new FileReader()
      r.onload = () => res(r.result)
      r.readAsDataURL(blob)
    })
  } catch (_) {
    return null
  }
}

export const loadLogo = () => loadImage(getTenant()?.logo_url || '/images/logo.png')

// jsPDF needs the image format; read it from the data URL
const imgFormat = (dataUrl) => (/^data:image\/png/i.test(dataUrl || '') ? 'PNG' : 'JPEG')

// Fits the logo inside a size x size box without stretching it
export function drawLogo(doc, logo, x, y, size) {
  if (!logo) return
  const { width, height } = doc.getImageProperties(logo)
  const k = size / Math.max(width, height)
  const w = width * k, h = height * k
  doc.addImage(logo, imgFormat(logo), x + (size - w) / 2, y + (size - h) / 2, w, h)
}

// Small drawing helpers bound to one jsPDF document
export function drawer(doc) {
  const font = (style, size) => { doc.setFont('helvetica', style); doc.setFontSize(size) }
  const text = (s, x, y, color, style, size, opts = {}) => {
    if (s === undefined || s === null || s === '') return
    doc.setTextColor(...color); font(style, size); doc.text(String(s), x, y, opts)
  }
  const wrap = (s, x, y, w, color, style, size, lh) => {
    if (!s) return y
    doc.setTextColor(...color); font(style, size)
    const lines = doc.splitTextToSize(String(s), w)
    doc.text(lines, x, y)
    return y + lines.length * lh
  }
  const fill = (x, y, w, h, c) => { doc.setFillColor(...c); doc.rect(x, y, w, h, 'F') }
  const line = (x1, y1, x2, y2, c = LINE, w = 0.25) => { doc.setDrawColor(...c); doc.setLineWidth(w); doc.line(x1, y1, x2, y2) }
  return { font, text, wrap, fill, line }
}
