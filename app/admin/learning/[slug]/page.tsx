// @ts-nocheck
'use client'
import { useRouter, useParams } from 'next/navigation'
import { useRef } from 'react'
import { getCourse } from '@/lib/learning'

const linkBtn = {
  background: 'none',
  border: '1px solid #252525',
  borderRadius: '8px',
  padding: '7px 12px',
  fontSize: '13px',
  color: '#9ca3af',
  cursor: 'pointer',
  textDecoration: 'none',
  display: 'inline-flex',
  alignItems: 'center',
  gap: '6px',
}

export default function CoursePage() {
  const router = useRouter()
  const params = useParams()
  const slug = Array.isArray(params?.slug) ? params.slug[0] : params?.slug
  const course = getCourse(slug)
  const frame = useRef(null)

  // Tell the embedded page who is signed in so a certification track can save progress to the account.
  function handleLoad() {
    try {
      const u = JSON.parse(sessionStorage.getItem('xantie_user') || '{}')
      if (u.email && frame.current && frame.current.contentWindow)
        frame.current.contentWindow.postMessage({ type: 'xantie-user', email: u.email }, window.location.origin)
    } catch {}
  }

  if (!course) {
    return (
      <div>
        <h1 style={{ fontSize: '22px', fontWeight: 700, margin: '0 0 8px' }}>Course not found</h1>
        <p style={{ color: '#6b7280', fontSize: '13px', margin: '0 0 16px' }}>There is no course at this address.</p>
        <button onClick={() => router.push('/admin/learning')} style={linkBtn}>← Back to Learning</button>
      </div>
    )
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '10px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 }}>
          <button onClick={() => router.push('/admin/learning')} style={linkBtn}>← Learning</button>
          <div style={{ minWidth: 0 }}>
            <h1 style={{ fontSize: '20px', fontWeight: 700, margin: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{course.title}</h1>
            {course.note && <p style={{ color: '#6b7280', fontSize: '12px', margin: '2px 0 0' }}>{course.note}</p>}
          </div>
        </div>
        <a href={course.src} target="_blank" rel="noopener noreferrer" style={linkBtn}>Open full screen ↗</a>
      </div>

      <iframe
        key={course.slug}
        ref={frame}
        onLoad={handleLoad}
        src={course.src}
        title={course.title}
        style={{
          width: '100%',
          height: 'calc(100vh - 150px)',
          minHeight: '560px',
          border: '1px solid #1e1e1e',
          borderRadius: '12px',
          background: '#0a0d18',
          display: 'block',
        }}
      />
    </div>
  )
}
