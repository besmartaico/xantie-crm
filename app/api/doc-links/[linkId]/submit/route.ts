// @ts-nocheck
import { NextResponse } from 'next/server'
import { Resend } from 'resend'
import { MASTER_ADMIN } from '@/lib/documentMeta'
import { getLinkById, saveSubmissionMarker } from '@/lib/docLinks'
import { newRequestId, saveRequest, addEvent, generateSignedPdf, escapeHtml, fromAddress, appBase } from '@/lib/signRequests'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'
export const maxDuration = 60

const MAX_NAME = 120
const MAX_TEXT = 2000
const MAX_DATA_URL = 1500000 // ~1.5 MB per signature image
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Public: someone with the link submits their filled-in copy.
// Body: { name, email, values, consent }
// Result: a sign-request record (same shape as the email flow) saved to Blob, a
// PDF in Blob, an email to the link's notify address, and a copy to the signer.
export async function POST(req, ctx) {
  try {
    const { linkId } = await ctx.params
    const found = await getLinkById(linkId)
    if (!found) return NextResponse.json({ error: 'This link is not valid.' }, { status: 404 })
    const link = found.record
    if (link.enabled === false) return NextResponse.json({ error: 'This link has been turned off by the sender.' }, { status: 410 })

    const body = await req.json()
    const name = String(body.name || '').trim().slice(0, MAX_NAME)
    const email = String(body.email || '').trim().toLowerCase().slice(0, 254)
    if (!name) return NextResponse.json({ error: 'Please enter your name.' }, { status: 400 })
    if (link.requireEmail && !email) return NextResponse.json({ error: 'Please enter your email address.' }, { status: 400 })
    if (email && !EMAIL_RE.test(email)) return NextResponse.json({ error: 'That email address does not look right.' }, { status: 400 })

    const fields = Array.isArray(link.fields) ? link.fields : []
    const signerFields = fields.filter(f => f.assignee !== 'admin')
    const allowed = new Map(signerFields.map(f => [f.id, f]))
    const incoming = (body.values && typeof body.values === 'object') ? body.values : {}
    const myValues = {}
    for (const [k, v] of Object.entries(incoming)) {
      const f = allowed.get(k)
      if (!f || typeof v !== 'string' || !v) continue
      if (f.type === 'signature' || f.type === 'initials') {
        if (!v.startsWith('data:image/') || v.length > MAX_DATA_URL) continue
        myValues[k] = v
      } else if (f.type === 'checkbox') {
        myValues[k] = 'checked'
      } else {
        myValues[k] = v.slice(0, MAX_TEXT)
      }
    }
    const missing = signerFields.filter(f => !f.optional && !myValues[f.id])
    if (missing.length > 0) {
      return NextResponse.json({ error: 'Please fill in all required fields. ' + missing.length + ' remaining.' }, { status: 400 })
    }

    const now = new Date().toISOString()
    const ipHeader = req.headers.get('x-forwarded-for') || req.headers.get('x-real-ip') || ''
    const ip = (ipHeader.split(',')[0] || '').trim()
    const values = { ...(link.values || {}), ...myValues }
    const adminPending = fields.some(f => f.assignee === 'admin' && !f.optional && !values[f.id])

    // Legacy single-signer record shape, so the Sign Requests list, log page and
    // finish page all treat it like any other completed signing.
    const record = {
      id: newRequestId(),
      documentId: link.documentId,
      documentName: link.documentName || '',
      fields,
      linkId: link.id,
      signerName: name,
      signerEmail: email,
      createdBy: link.createdBy || '',
      createdAt: now,
      status: adminPending ? 'pending_admin_post' : 'complete',
      values,
      signedPdfUrl: null,
      partialPdfUrl: null,
      completedAt: null,
      userSignedAt: now,
      signerConsent: body.consent && body.consent.agreed ? {
        agreed: true,
        agreedAt: body.consent.agreedAt || now,
        disclosureVersion: body.consent.disclosure || '',
        userAgent: String(body.consent.userAgent || '').slice(0, 500),
        ip: ip || null,
      } : null,
      events: [],
    }
    addEvent(record, 'created', 'Submitted through public link by ' + name + (email ? ' (' + email + ')' : ''))
    const prefilledCount = Object.keys(link.values || {}).length
    if (prefilledCount > 0) addEvent(record, 'admin_prefilled', 'Link creator pre-filled ' + prefilledCount + ' field' + (prefilledCount === 1 ? '' : 's'))
    if (record.signerConsent) addEvent(record, 'consent_given', 'Signer consented to electronic signature' + (ip ? ' (IP: ' + ip + ')' : ''))
    const filledCount = Object.keys(myValues).length
    addEvent(record, 'signer_signed', 'Signer submitted ' + filledCount + ' field' + (filledCount === 1 ? '' : 's'))

    // Build the PDF now: final if nothing is left for the admin, partial otherwise.
    let pdf = null
    try {
      pdf = await generateSignedPdf(record, adminPending ? '-partial-signer' : '')
      if (adminPending) {
        record.partialPdfUrl = pdf.url
        addEvent(record, 'partial_pdf_generated', 'Partial PDF generated (admin fields still pending): ' + pdf.filename)
      } else {
        record.signedPdfUrl = pdf.url
        record.completedAt = now
        addEvent(record, 'final_pdf_generated', 'Final PDF generated: ' + pdf.filename)
      }
    } catch(e) {
      console.error('public link PDF generation failed:', e.message)
      addEvent(record, adminPending ? 'partial_pdf_failed' : 'final_pdf_failed', 'PDF generation failed: ' + (e.message || 'unknown'))
    }
    addEvent(record, 'status_changed', 'Status changed to ' + record.status)
    await saveRequest(record)
    try {
      await saveSubmissionMarker(link.id, { requestId: record.id, name, email, at: now, status: record.status })
    } catch(e) { console.warn('submission marker failed:', e.message) }

    // Email the link creator (default: the master admin) and, if complete, the signer.
    const notifyEmail = link.notifyEmail || link.createdBy || MASTER_ADMIN
    if (process.env.RESEND_API_KEY) {
      const resend = new Resend(process.env.RESEND_API_KEY)
      const from = fromAddress()
      const base = appBase()
      const attachments = pdf ? [{ filename: pdf.filename, content: Buffer.from(pdf.bytes).toString('base64') }] : []
      const safeName = escapeHtml(name)
      const safeEmail = escapeHtml(email || 'not provided')
      const safeDoc = escapeHtml(record.documentName || 'Document')
      const logUrl = `${base}/admin/sign-requests/${record.id}`
      const finishUrl = `${base}/admin/sign-requests/${record.id}/finish`
      try {
        await resend.emails.send({
          from,
          to: [notifyEmail],
          subject: (adminPending ? 'Needs your fields: ' : 'Completed: ') + (record.documentName || 'Document') + ' — ' + name,
          html: `
            <div style="font-family:system-ui,sans-serif;max-width:560px;margin:0 auto;padding:24px;color:#0a0a0a">
              <h2 style="margin:0 0 12px">${adminPending ? 'A document was submitted and needs your fields' : 'A document was completed through your link'}</h2>
              <p><strong>${safeDoc}</strong></p>
              <ul>
                <li><strong>Name:</strong> ${safeName}</li>
                <li><strong>Email:</strong> ${safeEmail}</li>
                <li><strong>Submitted:</strong> ${new Date(now).toLocaleString('en-US')}</li>
              </ul>
              ${adminPending
                ? `<p>Fill your remaining admin fields to finalize it.</p><p style="margin:24px 0"><a href="${finishUrl}" style="background:#f97316;color:#0a0a0a;padding:12px 20px;border-radius:8px;text-decoration:none;font-weight:700;display:inline-block">Complete signing →</a></p>`
                : `<p>${pdf ? 'The completed PDF is attached and stored in the CRM.' : 'The submission is stored in the CRM; the PDF could not be generated, open the log for details.'}</p>`}
              <p>${pdf ? `<a href="${pdf.url}" style="background:#8DC63F;color:#0a0a0a;padding:10px 18px;border-radius:8px;text-decoration:none;font-weight:700;display:inline-block">View PDF</a> &nbsp; ` : ''}<a href="${logUrl}" style="color:#6b7280">Open in CRM</a></p>
              <p style="color:#9ca3af;font-size:12px">Xantie CRM Documents · public link</p>
            </div>`,
          text: `${record.documentName || 'Document'} was ${adminPending ? 'submitted (needs your admin fields)' : 'completed'} by ${name} (${email || 'no email'}) on ${new Date(now).toLocaleString('en-US')}.\n${pdf ? 'PDF: ' + pdf.url + '\n' : ''}CRM: ${logUrl}`,
          attachments,
        })
        addEvent(record, 'admin_emailed_final', 'Notification emailed to ' + notifyEmail)
      } catch(e) {
        console.error('public link notify failed:', e.message)
        addEvent(record, 'admin_notify_failed', 'Failed to notify ' + notifyEmail + ': ' + (e.message || 'unknown'))
      }
      if (!adminPending && email && pdf) {
        try {
          await resend.emails.send({
            from,
            to: [email],
            subject: `Your copy: ${record.documentName || 'Document'}`,
            html: `
              <div style="font-family:system-ui,sans-serif;max-width:560px;margin:0 auto;padding:24px;color:#0a0a0a">
                <h2 style="margin:0 0 12px">Thank you, ${safeName}</h2>
                <p>Your completed copy of <strong>${safeDoc}</strong> is attached.</p>
                <p style="margin:24px 0"><a href="${pdf.url}" style="background:#8DC63F;color:#0a0a0a;padding:12px 20px;border-radius:8px;text-decoration:none;font-weight:700;display:inline-block">Download PDF</a></p>
                <hr style="border:none;border-top:1px solid #e5e7eb;margin:24px 0">
                <p style="color:#9ca3af;font-size:12px">Xantie</p>
              </div>`,
            text: `Thank you, ${name}. Your completed copy of ${record.documentName || 'the document'} is attached.\nDownload: ${pdf.url}`,
            attachments,
          })
          addEvent(record, 'signer_emailed_final', 'Copy emailed to ' + email)
        } catch(e) {
          addEvent(record, 'final_email_failed', 'Failed to email signer copy: ' + (e.message || 'unknown'))
        }
      }
      try { await saveRequest(record) } catch(e) { console.warn('failed to save post-email events:', e.message) }
    }

    return NextResponse.json({
      success: true,
      requestId: record.id,
      status: record.status,
      signedPdfUrl: record.signedPdfUrl,
      partialPdfUrl: record.partialPdfUrl,
    })
  } catch(e) {
    console.error('POST /api/doc-links/[id]/submit error:', e)
    return NextResponse.json({ error: 'Something went wrong on our side. Please try again in a moment.' }, { status: 500 })
  }
}
