// @ts-nocheck
import { NextResponse } from 'next/server'
import { norm } from '@/lib/documentMeta'
import { getLinkById, saveLink, publicView, linkPath, linkUrl } from '@/lib/docLinks'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

// Public: what the fill page needs. No CRM sign-in; scoped to this one link.
export async function GET(_req, ctx) {
  try {
    const { linkId } = await ctx.params
    const found = await getLinkById(linkId)
    if (!found) return NextResponse.json({ error: 'This link is not valid.' }, { status: 404 })
    if (found.record.enabled === false) {
      return NextResponse.json({ error: 'This link has been turned off by the sender.' }, { status: 410 })
    }
    return NextResponse.json(publicView(found.record), { headers: { 'Cache-Control': 'no-store' } })
  } catch(e) {
    console.error('GET /api/doc-links/[id] error:', e)
    return NextResponse.json({ error: 'Something went wrong on our side. Please try again in a moment.' }, { status: 500 })
  }
}

// Admin: turn the link on/off, change where completions are emailed, toggle email requirement.
// Body: { enabled?, notifyEmail?, requireEmail?, email (who is making the change) }
export async function PATCH(req, ctx) {
  try {
    const { linkId } = await ctx.params
    const body = await req.json()
    const found = await getLinkById(linkId)
    if (!found) return NextResponse.json({ error: 'Link not found' }, { status: 404 })
    const record = found.record
    const now = new Date().toISOString()
    if ('enabled' in body) {
      record.enabled = !!body.enabled
      if (record.enabled) { record.disabledAt = null } else { record.disabledAt = now; record.disabledBy = norm(body.email) }
    }
    if ('notifyEmail' in body) {
      const n = norm(body.notifyEmail)
      if (n) record.notifyEmail = n
    }
    if ('requireEmail' in body) record.requireEmail = !!body.requireEmail
    record.updatedAt = now
    await saveLink(record)
    return NextResponse.json({ success: true, enabled: record.enabled !== false, notifyEmail: record.notifyEmail, requireEmail: !!record.requireEmail, path: linkPath(record.id), url: linkUrl(record.id) })
  } catch(e) {
    console.error('PATCH /api/doc-links/[id] error:', e)
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
