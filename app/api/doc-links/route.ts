// @ts-nocheck
import { NextResponse } from 'next/server'
import { MASTER_ADMIN, norm } from '@/lib/documentMeta'
import { newLinkId, saveLink, listLinks, listSubmissions, linkPath, linkUrl } from '@/lib/docLinks'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

// Normalize legacy assignees: 'user' or missing means recipient 1 ('r1').
function normalizeFields(rawFields) {
  return (Array.isArray(rawFields) ? rawFields : []).map(f => {
    const a = f.assignee
    if (!a || a === 'user') return { ...f, assignee: 'r1' }
    return f
  })
}

function adminSummary(r) {
  return {
    id: r.id,
    documentId: r.documentId,
    documentName: r.documentName,
    createdBy: r.createdBy || '',
    createdAt: r.createdAt,
    updatedAt: r.updatedAt || null,
    enabled: r.enabled !== false,
    notifyEmail: r.notifyEmail || '',
    requireEmail: !!r.requireEmail,
    prefilledCount: Object.keys(r.values || {}).length,
    submissionCount: r.submissionCount || 0,
    path: linkPath(r.id),
    url: linkUrl(r.id),
  }
}

// Admin: list links, optionally for one template. ?documentId=…&submissions=1
export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url)
    const documentId = searchParams.get('documentId') || ''
    const withSubs = searchParams.get('submissions') === '1'
    const links = await listLinks(documentId)
    const out = await Promise.all(links.map(async r => {
      const s = adminSummary(r)
      if (withSubs) s.submissions = await listSubmissions(r.id)
      return s
    }))
    return NextResponse.json({ links: out })
  } catch(e) {
    console.error('GET /api/doc-links error:', e)
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}

// Admin: create a public link for a template.
// Body: { documentId, documentName, fields, adminPreValues, createdBy, notifyEmail, requireEmail }
export async function POST(req) {
  try {
    const body = await req.json()
    if (!body.documentId) return NextResponse.json({ error: 'Missing documentId' }, { status: 400 })
    const fields = normalizeFields(body.fields)
    if (fields.length === 0) return NextResponse.json({ error: 'Place at least one field before creating a link' }, { status: 400 })
    if (!fields.some(f => f.assignee !== 'admin')) {
      return NextResponse.json({ error: 'This template has only admin fields; a public link needs at least one field for the person filling it in.' }, { status: 400 })
    }

    const createdBy = norm(body.createdBy)
    const notifyEmail = norm(body.notifyEmail) || createdBy || MASTER_ADMIN
    const now = new Date().toISOString()
    const record = {
      id: newLinkId(),
      documentId: body.documentId,
      documentName: body.documentName || '',
      fields,
      values: body.adminPreValues || {},
      createdBy,
      createdAt: now,
      updatedAt: now,
      notifyEmail,
      requireEmail: body.requireEmail !== false,
      enabled: true,
    }
    await saveLink(record)
    return NextResponse.json({ success: true, link: adminSummary(record) })
  } catch(e) {
    console.error('POST /api/doc-links error:', e)
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
