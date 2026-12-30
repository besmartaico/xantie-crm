// @ts-nocheck
'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { COURSES, TRACKS, PLATFORMS } from '@/lib/learning'

const cardStyle = {
  background: '#141414',
  border: '1px solid #1e1e1e',
  borderRadius: '12px',
  padding: '20px 22px',
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
  cursor: 'pointer',
  transition: 'border-color 0.15s',
}

const chipStyle = {
  display: 'inline-block',
  background: 'rgba(141,198,63,0.1)',
  border: '1px solid rgba(141,198,63,0.3)',
  borderRadius: '999px',
  padding: '2px 10px',
  fontSize: '11px',
  fontWeight: 700,
  color: '#8DC63F',
  textTransform: 'uppercase',
  letterSpacing: '0.06em',
}

const sectionChip = {
  display: 'inline-block',
  background: '#1a1a1a',
  border: '1px solid #252525',
  borderRadius: '6px',
  padding: '3px 9px',
  fontSize: '12px',
  color: '#9ca3af',
}

const groupHead = {
  fontSize: '12px',
  fontWeight: 700,
  color: '#6b7280',
  textTransform: 'uppercase',
  letterSpacing: '0.08em',
  margin: '18px 0 10px',
}

// Readiness for a track, read from the same localStorage the track page writes (track-<slug>).
function readProgress(slug) {
  try {
    const p = JSON.parse(localStorage.getItem('track-' + slug) || 'null')
    if (!p || p.v !== 1) return null
    const seen = Object.keys(p.q || {}).length
    const passes = (p.exams || []).filter(e => e.pass).length
    return { seen, xp: p.xp || 0, passes, started: seen > 0 || !!(p.study && p.study.d) }
  } catch { return null }
}

export default function LearningPage() {
  const router = useRouter()
  const [progress, setProgress] = useState({})

  useEffect(() => {
    const p = {}
    TRACKS.forEach(t => { const r = readProgress(t.slug); if (r) p[t.slug] = r })
    setProgress(p)
  }, [])

  function Card({ item }) {
    const prog = progress[item.slug]
    const isTrack = item.kind === 'track'
    return (
      <div
        style={cardStyle}
        onClick={() => router.push('/admin/learning/' + item.slug)}
        onMouseEnter={e => { e.currentTarget.style.borderColor = '#8DC63F' }}
        onMouseLeave={e => { e.currentTarget.style.borderColor = '#1e1e1e' }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px' }}>
          <span style={chipStyle}>{isTrack ? `${item.vendor} certification` : 'Interview prep'}</span>
          <span style={{ fontSize: '11px', color: '#4b5563' }}>Added {item.addedOn}</span>
        </div>
        <h2 style={{ margin: 0, fontSize: '17px', fontWeight: 700, color: '#fff' }}>{item.title}</h2>
        <p style={{ margin: 0, color: '#d1d5db', fontSize: '13px', lineHeight: 1.6 }}>{item.summary}</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {item.sections.map(s => <span key={s} style={sectionChip}>{s}</span>)}
        </div>
        <div style={{ marginTop: 'auto', paddingTop: '6px', display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
          <button
            onClick={e => { e.stopPropagation(); router.push('/admin/learning/' + item.slug) }}
            style={{ background: '#8DC63F', color: '#0a0a0a', border: 'none', borderRadius: '8px', padding: '9px 16px', fontSize: '13px', fontWeight: 700, cursor: 'pointer' }}
          >
            {prog && prog.started ? 'Continue →' : (isTrack ? 'Start track →' : 'Open course →')}
          </button>
          {prog && prog.started && (
            <span style={{ fontSize: '12px', color: '#9ca3af' }}>
              {prog.xp} XP · {prog.seen} questions seen{prog.passes ? ` · ${prog.passes} mock pass${prog.passes > 1 ? 'es' : ''}` : ''}
            </span>
          )}
        </div>
      </div>
    )
  }

  return (
    <div>
      <div style={{ marginBottom: '8px' }}>
        <h1 style={{ fontSize: '22px', fontWeight: 700, margin: 0 }}>Learning</h1>
        <p style={{ color: '#6b7280', fontSize: '13px', margin: '4px 0 0', maxWidth: '72ch' }}>
          Certification tracks follow each vendor's official exam outline, with a study path, spaced review and timed mock exams; your progress is saved to your account and picks up where you left off on any device. Interview prep courses are quiz games, flashcards, deep dives and scenario drills.
        </p>
      </div>

      {PLATFORMS.map(platform => {
        const tracks = TRACKS.filter(t => t.topic === platform)
        const courses = COURSES.filter(c => c.topic === platform)
        if (!tracks.length && !courses.length) return null
        return (
          <section key={platform} style={{ marginTop: '22px' }}>
            <h2 style={{ fontSize: '18px', fontWeight: 700, margin: 0, color: '#fff', borderBottom: '1px solid #1e1e1e', paddingBottom: '8px' }}>{platform}</h2>
            {tracks.length > 0 && (
              <>
                <div style={groupHead}>Certification tracks</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '14px' }}>
                  {tracks.map(t => <Card key={t.slug} item={t} />)}
                </div>
              </>
            )}
            {courses.length > 0 && (
              <>
                <div style={groupHead}>Interview prep</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '14px' }}>
                  {courses.map(c => <Card key={c.slug} item={c} />)}
                </div>
              </>
            )}
          </section>
        )
      })}
    </div>
  )
}
