// @ts-nocheck
// Saves and restores a user's certification-track progress so a track resumes on any device.
// Storage: the Learning_Progress tab (Email, Track, UpdatedAt, Data) with one row per user and track.
// The track page (public/learning/track.js) calls this with the client-asserted CRM email, the same
// identity model every other route in this app uses.
import { NextResponse } from 'next/server'
import { google } from 'googleapis'

function getSheets() {
  const auth = new google.auth.GoogleAuth({
    credentials: {
      client_email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
      private_key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
    },
    scopes: ['https://www.googleapis.com/auth/spreadsheets'],
  })
  return google.sheets({ version: 'v4', auth })
}

const SID = () => process.env.GOOGLE_SHEETS_ID
const TAB = 'Learning_Progress'
const RANGE = `'${TAB}'!A2:D200000`
const MAX_CELL = 45000 // Sheets allows 50,000 characters per cell

let ensured = false
async function ensureSheet(sheets) {
  if (ensured) return
  const meta = await sheets.spreadsheets.get({ spreadsheetId: SID() })
  const exists = meta.data.sheets.some(s => s.properties.title === TAB)
  if (!exists) {
    await sheets.spreadsheets.batchUpdate({
      spreadsheetId: SID(),
      requestBody: { requests: [{ addSheet: { properties: { title: TAB } } }] },
    })
    await sheets.spreadsheets.values.update({
      spreadsheetId: SID(), range: `'${TAB}'!A1:D1`, valueInputOption: 'RAW',
      requestBody: { values: [['Email', 'Track', 'UpdatedAt', 'Data']] },
    })
  }
  ensured = true
}

async function findRow(sheets, email, track) {
  const res = await sheets.spreadsheets.values.get({ spreadsheetId: SID(), range: RANGE })
  const rows = res.data.values || []
  for (let i = rows.length - 1; i >= 0; i--) {
    const r = rows[i]
    if ((r[0] || '').toLowerCase() === email && r[1] === track) return { row: i + 2, data: r[3] || '' }
  }
  return null
}

const okEmail = e => typeof e === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e) && e.length < 200
const okTrack = t => typeof t === 'string' && /^[a-z0-9]+(-[a-z0-9]+)*$/.test(t)

export async function POST(req) {
  try {
    const body = await req.json()
    const email = String(body.email || '').trim().toLowerCase()
    const track = body.track
    if (!okEmail(email) || !okTrack(track)) return NextResponse.json({ error: 'Bad request' }, { status: 400 })
    const sheets = getSheets()
    await ensureSheet(sheets)

    if (body.action === 'get') {
      const found = await findRow(sheets, email, track)
      let data = null
      if (found && found.data) { try { data = JSON.parse(found.data) } catch { data = null } }
      return NextResponse.json({ data })
    }

    if (body.action === 'put') {
      const data = body.data
      if (!data || typeof data !== 'object' || data.v !== 1) return NextResponse.json({ error: 'Bad data' }, { status: 400 })
      let json = JSON.stringify(data)
      if (json.length > MAX_CELL) { delete data.last; json = JSON.stringify(data) }
      if (json.length > MAX_CELL) return NextResponse.json({ error: 'Progress too large' }, { status: 413 })
      const updatedAt = new Date(data.updatedAt || Date.now()).toISOString()
      const found = await findRow(sheets, email, track)
      if (found) {
        await sheets.spreadsheets.values.update({
          spreadsheetId: SID(), range: `'${TAB}'!A${found.row}:D${found.row}`, valueInputOption: 'RAW',
          requestBody: { values: [[email, track, updatedAt, json]] },
        })
      } else {
        await sheets.spreadsheets.values.append({
          spreadsheetId: SID(), range: `'${TAB}'!A:D`, valueInputOption: 'RAW', insertDataOption: 'INSERT_ROWS',
          requestBody: { values: [[email, track, updatedAt, json]] },
        })
      }
      return NextResponse.json({ ok: true })
    }

    return NextResponse.json({ error: 'Unknown action' }, { status: 400 })
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
