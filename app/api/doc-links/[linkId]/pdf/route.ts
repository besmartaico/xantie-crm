// @ts-nocheck
import { getLinkById } from '@/lib/docLinks'
import { downloadPdfFromDrive } from '@/lib/googleDrive'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

// Public: the template PDF behind this link, and only that one. The link id is the
// only key, so a visitor cannot reach any other Drive file through this route.
export async function GET(_req, ctx) {
  try {
    const { linkId } = await ctx.params
    const found = await getLinkById(linkId)
    if (!found || found.record.enabled === false) {
      return new Response(JSON.stringify({ error: 'Link not available' }), { status: 404, headers: { 'Content-Type': 'application/json' } })
    }
    const buf = await downloadPdfFromDrive(found.record.documentId)
    return new Response(buf, {
      status: 200,
      headers: { 'Content-Type': 'application/pdf', 'Cache-Control': 'private, max-age=60' },
    })
  } catch(e) {
    console.error('GET /api/doc-links/[id]/pdf error:', e)
    return new Response(JSON.stringify({ error: 'Something went wrong on our side. Please try again in a moment.' }), { status: 500, headers: { 'Content-Type': 'application/json' } })
  }
}
