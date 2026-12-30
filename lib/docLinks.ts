// @ts-nocheck
// Public shareable links for document templates, stored in Vercel Blob next to
// sign requests (no Sheets reads on the public path, so the shared Sheets quota
// is untouched).
//   doc-links/<linkId>.json                 the link record
//   doc-links/<linkId>/sub-<requestId>.json one small marker per completed submission
import { put, list } from '@vercel/blob'
import crypto from 'crypto'

export const LINK_PREFIX = 'doc-links/'

export function newLinkId() {
  // 18 random bytes → 24 url-safe chars. The id is the only secret in the URL.
  return 'l_' + crypto.randomBytes(18).toString('base64url')
}

export function isValidLinkId(id) {
  return typeof id === 'string' && /^l_[A-Za-z0-9_-]{20,40}$/.test(id)
}

export async function getLinkById(linkId) {
  if (!isValidLinkId(linkId)) return null
  const { blobs } = await list({ prefix: `${LINK_PREFIX}${linkId}.json`, limit: 10 })
  const match = blobs.find(b => b.pathname === `${LINK_PREFIX}${linkId}.json`)
  if (!match) return null
  const record = await freshJson(match.url)
  return { record, blobUrl: match.url }
}

export async function saveLink(record) {
  await put(`${LINK_PREFIX}${record.id}.json`, JSON.stringify(record), {
    access: 'public',
    contentType: 'application/json',
    addRandomSuffix: false,
    allowOverwrite: true,
    cacheControlMaxAge: 60, // minimum allowed; keeps "turn off" effective within a minute
  })
}

// Read a blob's JSON, bypassing any edge cache of an overwritten record.
async function freshJson(url) {
  const res = await fetch(url + (url.includes('?') ? '&' : '?') + 'v=' + Date.now(), { cache: 'no-store' })
  return res.json()
}

// One marker per submission; written by the public submit route. Each submit
// writes only its own marker so parallel submissions never clobber each other.
export async function saveSubmissionMarker(linkId, marker) {
  await put(`${LINK_PREFIX}${linkId}/sub-${marker.requestId}.json`, JSON.stringify(marker), {
    access: 'public',
    contentType: 'application/json',
    addRandomSuffix: false,
    allowOverwrite: true,
  })
}

export async function listSubmissions(linkId) {
  const { blobs } = await list({ prefix: `${LINK_PREFIX}${linkId}/sub-`, limit: 1000 })
  const out = await Promise.all(blobs.map(async b => {
    try { return await (await fetch(b.url, { cache: 'no-store' })).json() } catch(e) { return null }
  }))
  return out.filter(Boolean).sort((a, b) => new Date(b.at).getTime() - new Date(a.at).getTime())
}

// All link records (parents only), optionally filtered to one template.
export async function listLinks(documentId) {
  const { blobs } = await list({ prefix: LINK_PREFIX, limit: 1000 })
  const parents = blobs.filter(b => /^doc-links\/[^/]+\.json$/.test(b.pathname))
  const counts = {}
  blobs.forEach(b => {
    const m = b.pathname.match(/^doc-links\/([^/]+)\/sub-(.+)\.json$/)
    if (m) counts[m[1]] = (counts[m[1]] || 0) + 1
  })
  const records = await Promise.all(parents.map(async b => {
    try { return await freshJson(b.url) } catch(e) { return null }
  }))
  return records
    .filter(r => r && r.id && (!documentId || r.documentId === documentId))
    .map(r => ({ ...r, submissionCount: counts[r.id] || 0 }))
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
}

export function linkPath(linkId) { return '/fill/' + linkId }
export function linkUrl(linkId) {
  const base = process.env.APP_URL || 'https://crm.xantie.com'
  return base.replace(/\/$/, '') + linkPath(linkId)
}

// The shape the public page is allowed to see: one template, its fields, and the
// values the link creator pre-filled. Nothing about who created it or other docs.
export function publicView(record) {
  return {
    id: record.id,
    documentName: record.documentName || '',
    fields: Array.isArray(record.fields) ? record.fields : [],
    values: record.values || {},
    requireEmail: !!record.requireEmail,
    enabled: record.enabled !== false,
  }
}
