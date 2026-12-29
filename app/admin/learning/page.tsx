// @ts-nocheck
'use client'
import { useRouter } from 'next/navigation'
import { COURSES } from '@/lib/learning'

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

export default function LearningPage() {
  const router = useRouter()

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '22px', fontWeight: 700, margin: 0 }}>Learning</h1>
        <p style={{ color: '#6b7280', fontSize: '13px', margin: '4px 0 0' }}>
          Study guides, quizzes and drills for the whole team. Open a course to start; your progress is saved in this browser.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '14px' }}>
        {COURSES.map(course => (
          <div
            key={course.slug}
            style={cardStyle}
            onClick={() => router.push('/admin/learning/' + course.slug)}
            onMouseEnter={e => { e.currentTarget.style.borderColor = '#8DC63F' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = '#1e1e1e' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px' }}>
              <span style={chipStyle}>{course.topic}</span>
              <span style={{ fontSize: '11px', color: '#4b5563' }}>Added {course.addedOn}</span>
            </div>
            <h2 style={{ margin: 0, fontSize: '17px', fontWeight: 700, color: '#fff' }}>{course.title}</h2>
            <p style={{ margin: 0, color: '#d1d5db', fontSize: '13px', lineHeight: 1.6 }}>{course.summary}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              {course.sections.map(s => <span key={s} style={sectionChip}>{s}</span>)}
            </div>
            <div style={{ marginTop: 'auto', paddingTop: '6px' }}>
              <button
                onClick={e => { e.stopPropagation(); router.push('/admin/learning/' + course.slug) }}
                style={{ background: '#8DC63F', color: '#0a0a0a', border: 'none', borderRadius: '8px', padding: '9px 16px', fontSize: '13px', fontWeight: 700, cursor: 'pointer' }}
              >
                Open course →
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
