// @ts-nocheck
// Shared helpers for signing records stored in Vercel Blob.
// Used by /api/sign-requests/[requestId] (email-based flow) and
// /api/doc-links/[linkId]/submit (public shareable-link flow) so both
// produce the same record shape and the same signed PDF.
import { put, list } from '@vercel/blob'
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib'
import { downloadPdfFromDrive } from '@/lib/googleDrive'

export const BLOB_PREFIX = 'sign-requests/'

export function newRequestId() {
  return 'r_' + Date.now().toString(36) + '_' + Math.random().toString(36).substr(2, 9)
}

export async function getRequestById(id) {
  const { blobs } = await list({ prefix: `${BLOB_PREFIX}${id}`, limit: 100 })
  const match = blobs.find(b => b.pathname === `${BLOB_PREFIX}${id}.json`)
  if (!match) return null
  const res = await fetch(match.url)
  const data = await res.json()
  return { record: data, blobUrl: match.url }
}

export function addEvent(record, type, message) {
  if (!Array.isArray(record.events)) record.events = []
  record.events.push({ at: new Date().toISOString(), type, message: message || '' })
}

export async function saveRequest(record) {
  const json = JSON.stringify(record)
  await put(`${BLOB_PREFIX}${record.id}.json`, json, {
    access: 'public',
    contentType: 'application/json',
    addRandomSuffix: false,
    allowOverwrite: true,
  })
}

export function dataUrlToBytes(dataUrl) {
  const idx = dataUrl.indexOf(',')
  if (idx === -1) return null
  return Buffer.from(dataUrl.substring(idx + 1), 'base64')
}

// Sender address for Resend: RESEND_FROM_EMAIL (set in Vercel), else the same
// no-reply mailbox the email-based signing flow already uses.
export function fromAddress() {
  return process.env.RESEND_FROM_EMAIL || 'noreply@xantie.com'
}

// Public app origin for links in emails: APP_URL (set in Vercel), else production.
export function appBase() {
  return (process.env.APP_URL || 'https://crm.xantie.com').replace(/\/$/, '')
}

// Minimal HTML escaping for user-typed strings placed in email bodies.
export function escapeHtml(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;')
}

// Draw record.values onto the template PDF and upload the result to Blob.
export async function generateSignedPdf(record, filenameSuffix) {
  const origBytes = await downloadPdfFromDrive(record.documentId)
  const pdfDoc = await PDFDocument.load(origBytes)
  const pages = pdfDoc.getPages()
  const helveticaFont = await pdfDoc.embedFont(StandardFonts.Helvetica)

  for (const field of record.fields) {
    const val = record.values[field.id]
    if (!val) continue
    const pageIdx = (field.page || 1) - 1
    if (pageIdx < 0 || pageIdx >= pages.length) continue
    const page = pages[pageIdx]
    const { height: pageH } = page.getSize()
    const fx = field.x
    const fy = pageH - field.y - field.height
    const fw = field.width
    const fh = field.height

    if (field.type === 'signature' || field.type === 'initials') {
      const bytes = dataUrlToBytes(val)
      if (!bytes) continue
      let img
      try { img = await pdfDoc.embedPng(bytes) } catch { try { img = await pdfDoc.embedJpg(bytes) } catch { img = null } }
      if (!img) continue
      page.drawImage(img, { x: fx, y: fy, width: fw, height: fh })
    } else if (field.type === 'checkbox') {
      // Draw a checkmark with two vector strokes (avoids standard-font glyph limits).
      const t = Math.max(1.2, Math.min(fw, fh) * 0.12)
      const p1 = { x: fx + fw * 0.22, y: fy + fh * 0.50 }
      const p2 = { x: fx + fw * 0.42, y: fy + fh * 0.28 }
      const p3 = { x: fx + fw * 0.80, y: fy + fh * 0.74 }
      page.drawLine({ start: p1, end: p2, thickness: t, color: rgb(0, 0, 0) })
      page.drawLine({ start: p2, end: p3, thickness: t, color: rgb(0, 0, 0) })
    } else {
      // Text/date: shrink to fit the box width, then center vertically.
      const text = String(val)
      const maxW = Math.max(2, fw - 6)
      let fontSize = Math.min(fh * 0.7, 14)
      const measured = helveticaFont.widthOfTextAtSize(text, fontSize)
      if (measured > maxW) fontSize = Math.max(4, fontSize * (maxW / measured))
      page.drawText(text, {
        x: fx + 3,
        y: fy + (fh - fontSize) / 2 + fontSize * 0.18,
        size: fontSize,
        font: helveticaFont,
        color: rgb(0, 0, 0),
      })
    }
  }

  const signedBytes = await pdfDoc.save()
  const dateStr = new Date().toISOString().split('T')[0]
  const safeName = (record.signerName || 'signer').replace(/[^a-zA-Z0-9-_ ]/g, '').trim() || 'signer'
  const origName = (record.documentName || 'document.pdf').replace(/\.pdf$/i, '')
  const filename = `${origName} - ${safeName} - ${dateStr}${filenameSuffix||''}.pdf`

  const blob = await put(filename, signedBytes, {
    access: 'public',
    contentType: 'application/pdf',
    addRandomSuffix: true,
  })

  return { url: blob.url, pathname: blob.pathname, filename, bytes: signedBytes }
}
