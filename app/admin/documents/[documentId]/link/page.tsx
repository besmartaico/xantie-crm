// @ts-nocheck
'use client'
// Admin: create and manage public shareable links for one template.
// A link is reusable by many people; each completion becomes a sign request.
import { useEffect, useState } from 'react'
import dynamic from 'next/dynamic'
import FieldModal from '@/components/FieldModal'

const SignPdfViewer = dynamic(() => import('@/components/SignPdfViewer'), { ssr: false })

const inp = { width:'100%', background:'#111', border:'1px solid #252525', borderRadius:'8px', padding:'10px 13px', color:'#fff', fontSize:'14px', outline:'none', boxSizing:'border-box' }
const ghostBtn = { background:'#1e1e1e', color:'#9ca3af', border:'1px solid #252525', borderRadius:'8px', padding:'7px 12px', fontSize:'12px', fontWeight:600, textDecoration:'none', cursor:'pointer' }

function normAssignee(a) { return a === 'admin' ? 'admin' : ((!a || a === 'user') ? 'r1' : a) }
function fmtDate(iso) {
  if (!iso) return ''
  const d = new Date(iso)
  if (isNaN(d.getTime())) return iso
  return d.toLocaleString('en-US', { year:'numeric', month:'short', day:'numeric', hour:'2-digit', minute:'2-digit' })
}
function fullUrl(path) {
  try { return window.location.origin + path } catch(e) { return path }
}

export default function PublicLinkPage({ params }) {
  const [resolvedParams, setResolvedParams] = useState(null)
  const [me, setMe] = useState({ name:'', email:'' })
  const [docName, setDocName] = useState('')
  const [fields, setFields] = useState([])
  const [pdfBlobUrl, setPdfBlobUrl] = useState('')
  const [loading, setLoading] = useState(true)
  const [links, setLinks] = useState([])
  const [linksLoading, setLinksLoading] = useState(true)
  const [busyId, setBusyId] = useState(null)
  const [copiedId, setCopiedId] = useState(null)
  const [openSubs, setOpenSubs] = useState({})
  const [banner, setBanner] = useState('')

  // Create form
  const [showCreate, setShowCreate] = useState(false)
  const [values, setValues] = useState({})
  const [activeField, setActiveField] = useState(null)
  const [notifyEmail, setNotifyEmail] = useState('')
  const [requireEmail, setRequireEmail] = useState(true)
  const [creating, setCreating] = useState(false)
  const [createError, setCreateError] = useState('')

  useEffect(() => {
    const u = JSON.parse(sessionStorage.getItem('xantie_user') || '{}')
    if (u.role !== 'admin') { window.location.href = '/admin/dashboard'; return }
    setMe(u)
    setNotifyEmail((u.email || '').toLowerCase())
    Promise.resolve(params).then(p => setResolvedParams(p))
  }, [])

  useEffect(() => {
    if (!resolvedParams) return
    load(); loadLinks()
  }, [resolvedParams])

  async function load() {
    setLoading(true)
    try {
      const data = await (await fetch('/api/documents/' + resolvedParams.documentId + '/fields')).json()
      setDocName(data.name || '')
      setFields((data.fields || []).map(f => ({ ...f, assignee: normAssignee(f.assignee) })))
      const pdfRes = await fetch('/api/documents/raw/' + resolvedParams.documentId)
      if (pdfRes.ok) {
        const buf = await pdfRes.arrayBuffer()
        setPdfBlobUrl(URL.createObjectURL(new Blob([buf], { type: 'application/pdf' })))
      }
    } catch(e) {}
    setLoading(false)
  }

  async function loadLinks() {
    setLinksLoading(true)
    try {
      const data = await (await fetch('/api/doc-links?documentId=' + encodeURIComponent(resolvedParams.documentId) + '&submissions=1', { cache: 'no-store' })).json()
      setLinks(Array.isArray(data.links) ? data.links : [])
    } catch(e) {}
    setLinksLoading(false)
  }

  async function copy(link) {
    try { await navigator.clipboard.writeText(fullUrl(link.path)) ; setCopiedId(link.id); setTimeout(() => setCopiedId(null), 1800) } catch(e) {}
  }

  async function toggle(link) {
    setBusyId(link.id)
    try {
      const res = await fetch('/api/doc-links/' + encodeURIComponent(link.id), {
        method:'PATCH', headers:{'Content-Type':'application/json'},
        body: JSON.stringify({ enabled: !link.enabled, email: me.email || '' })
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok || !data.success) setBanner(data.error || 'Could not update the link')
      else setLinks(prev => prev.map(l => l.id === link.id ? { ...l, enabled: data.enabled } : l))
    } catch(e) { setBanner(e.message || 'Network error') }
    setBusyId(null)
  }

  function setFieldValueAndGroup(field, val) {
    setValues(prev => {
      const next = {...prev, [field.id]: val}
      if (field.group) {
        fields.forEach(f => {
          if (f.id !== field.id && f.type === field.type && f.group && f.group === field.group && f.assignee === 'admin') next[f.id] = val
        })
      }
      return next
    })
  }
  function applyToAll(field, val) {
    setValues(prev => {
      const next = {...prev}
      fields.filter(f => f.type === field.type && f.assignee === 'admin').forEach(f => { next[f.id] = val })
      return next
    })
  }
  function toggleCheckbox(field) {
    setValues(prev => ({ ...prev, [field.id]: prev[field.id] ? '' : 'checked' }))
  }

  async function createLink() {
    setCreating(true); setCreateError('')
    try {
      const res = await fetch('/api/doc-links', {
        method:'POST', headers:{'Content-Type':'application/json'},
        body: JSON.stringify({
          documentId: resolvedParams.documentId,
          documentName: docName,
          fields,
          adminPreValues: values,
          createdBy: (me.email || '').toLowerCase(),
          notifyEmail: notifyEmail.trim().toLowerCase(),
          requireEmail,
        })
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok || !data.success) { setCreateError(data.error || 'Failed to create link'); setCreating(false); return }
      setShowCreate(false); setValues({})
      setBanner('Link created. Copy it below and send it to anyone who needs to complete this document.')
      await loadLinks()
      setLinks(prev => prev.some(l => l.id === data.link.id) ? prev : [{ ...data.link, submissions: [] }, ...prev])
      try { await navigator.clipboard.writeText(fullUrl(data.link.path)); setCopiedId(data.link.id); setTimeout(() => setCopiedId(null), 1800) } catch(e) {}
    } catch(e) { setCreateError(e.message || 'Network error') }
    setCreating(false)
  }

  if (!resolvedParams) return null

  const adminFields = fields.filter(f => f.assignee === 'admin')
  const signerFields = fields.filter(f => f.assignee !== 'admin')
  const adminFilledCount = adminFields.filter(f => values[f.id]).length
  const requiredAdminLeft = adminFields.filter(f => !f.optional && !values[f.id]).length

  return (
    <div>
      <div style={{marginBottom:'18px'}}>
        <a href={'/admin/documents/' + resolvedParams.documentId} style={{color:'#9ca3af',fontSize:'13px',textDecoration:'none'}}>← Back to document</a>
        <h1 style={{fontSize:'22px',fontWeight:700,margin:'4px 0 0'}}>Public link · {docName || 'Document'}</h1>
        <p style={{color:'#6b7280',fontSize:'13px',margin:'4px 0 0',lineHeight:1.5}}>
          One link, any number of people. Whoever opens it enters their name, fills in the {signerFields.length} recipient field{signerFields.length===1?'':'s'}, signs and submits. Each completion is emailed to you and stored under Sign Requests and Signed PDFs. No CRM sign-in is needed to open the link.
        </p>
      </div>

      {banner && <div style={{background:'rgba(141,198,63,0.08)',border:'1px solid rgba(141,198,63,0.3)',color:'#8DC63F',borderRadius:'8px',padding:'10px 14px',marginBottom:'14px',fontSize:'13px',display:'flex',justifyContent:'space-between',gap:'10px'}}><span>{banner}</span><button onClick={()=>setBanner('')} style={{background:'none',border:'none',color:'#8DC63F',cursor:'pointer'}}>✕</button></div>}

      {!loading && fields.length === 0 && (
        <div style={{background:'rgba(251,191,36,0.06)',border:'1px solid rgba(251,191,36,0.3)',borderRadius:'10px',padding:'14px 18px',marginBottom:'18px'}}>
          <p style={{color:'#fbbf24',margin:'0 0 8px',fontSize:'13px',fontWeight:600}}>No fields placed yet</p>
          <p style={{color:'#9ca3af',fontSize:'12px',margin:0}}>Place signature, text or date fields first. <a href={'/admin/documents/' + resolvedParams.documentId + '/place-fields'} style={{color:'#8DC63F'}}>Place fields →</a></p>
        </div>
      )}

      {/* Existing links */}
      <div style={{background:'#141414',border:'1px solid #1e1e1e',borderRadius:'12px',padding:'16px',marginBottom:'16px'}}>
        <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',gap:'10px',flexWrap:'wrap',marginBottom:'12px'}}>
          <h3 style={{fontSize:'13px',fontWeight:700,color:'#9ca3af',textTransform:'uppercase',letterSpacing:'0.06em',margin:0}}>Links for this document{links.length ? ' · ' + links.length : ''}</h3>
          {!showCreate && fields.length > 0 && (
            <button onClick={()=>{setShowCreate(true);setCreateError('')}} style={{background:'#8DC63F',color:'#0a0a0a',border:'none',borderRadius:'8px',padding:'9px 16px',fontSize:'13px',fontWeight:700,cursor:'pointer'}}>+ Create public link</button>
          )}
        </div>
        {linksLoading && <div style={{color:'#6b7280',fontSize:'13px'}}>Loading links…</div>}
        {!linksLoading && links.length === 0 && <p style={{color:'#6b7280',fontSize:'13px',margin:0}}>No public links yet.</p>}
        <div style={{display:'flex',flexDirection:'column',gap:'10px'}}>
          {links.map(l => (
            <div key={l.id} style={{background:'#0f0f0f',border:'1px solid '+(l.enabled?'#1e1e1e':'#3a1a1a'),borderRadius:'10px',padding:'12px 14px'}}>
              <div style={{display:'flex',alignItems:'center',gap:'10px',flexWrap:'wrap',marginBottom:'8px'}}>
                <span style={{background:l.enabled?'rgba(141,198,63,0.14)':'rgba(248,113,113,0.12)',color:l.enabled?'#8DC63F':'#f87171',fontSize:'11px',fontWeight:700,padding:'3px 9px',borderRadius:'999px'}}>{l.enabled ? '● Active' : '○ Turned off'}</span>
                <span style={{fontSize:'12px',color:'#6b7280'}}>Created {fmtDate(l.createdAt)}{l.createdBy ? ' by ' + l.createdBy : ''}</span>
                <span style={{fontSize:'12px',color:'#6b7280'}}>· Completions go to <strong style={{color:'#9ca3af'}}>{l.notifyEmail}</strong></span>
                <span style={{fontSize:'12px',color:'#6b7280'}}>· Email {l.requireEmail ? 'required' : 'optional'}</span>
                {l.prefilledCount > 0 && <span style={{fontSize:'12px',color:'#f97316'}}>· {l.prefilledCount} admin field{l.prefilledCount===1?'':'s'} pre-filled</span>}
              </div>
              <div style={{display:'flex',gap:'8px',alignItems:'center',flexWrap:'wrap'}}>
                <input readOnly value={fullUrl(l.path)} onFocus={e=>e.target.select()} style={{...inp, flex:'1 1 320px', fontSize:'13px', color:l.enabled?'#fff':'#6b7280', padding:'8px 12px'}}/>
                <button onClick={()=>copy(l)} style={{...ghostBtn, background:'#8DC63F', color:'#0a0a0a', border:'none', fontWeight:700}}>{copiedId===l.id ? 'Copied ✓' : 'Copy link'}</button>
                {l.enabled && <a href={l.path} target="_blank" rel="noopener" style={ghostBtn}>Open</a>}
                <button onClick={()=>toggle(l)} disabled={busyId===l.id} style={{...ghostBtn, color:l.enabled?'#f87171':'#8DC63F', borderColor:l.enabled?'#3a1a1a':'#2a3a1a'}}>{busyId===l.id ? '…' : (l.enabled ? 'Turn off' : 'Turn on')}</button>
                <button onClick={()=>setOpenSubs(prev=>({...prev,[l.id]:!prev[l.id]}))} style={ghostBtn}>{l.submissionCount} completion{l.submissionCount===1?'':'s'} {openSubs[l.id] ? '▴' : '▾'}</button>
              </div>
              {openSubs[l.id] && (
                <div style={{marginTop:'10px',display:'flex',flexDirection:'column',gap:'6px'}}>
                  {(!l.submissions || l.submissions.length === 0) && <div style={{color:'#6b7280',fontSize:'12px'}}>Nobody has completed this link yet.</div>}
                  {(l.submissions || []).map(s => (
                    <div key={s.requestId} style={{display:'flex',justifyContent:'space-between',alignItems:'center',gap:'8px',flexWrap:'wrap',padding:'8px 12px',background:'#141414',borderRadius:'8px',fontSize:'12px'}}>
                      <span style={{color:'#d1d5db'}}><strong style={{color:'#fff'}}>{s.name}</strong>{s.email ? <span style={{color:'#6b7280'}}> ({s.email})</span> : null} · {fmtDate(s.at)}</span>
                      <span style={{display:'flex',gap:'8px',alignItems:'center'}}>
                        <span style={{color:s.status==='complete'?'#8DC63F':'#f97316',fontWeight:600}}>{s.status==='complete' ? '✓ Complete' : 'Needs admin fields'}</span>
                        <a href={'/admin/sign-requests/' + s.requestId} style={{color:'#60a5fa',textDecoration:'none'}}>Open</a>
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Create a new link */}
      {showCreate && (
        <div style={{background:'#141414',border:'1px solid rgba(141,198,63,0.35)',borderRadius:'12px',padding:'16px',marginBottom:'16px'}}>
          <h3 style={{fontSize:'13px',fontWeight:700,color:'#8DC63F',textTransform:'uppercase',letterSpacing:'0.06em',margin:'0 0 12px'}}>New public link</h3>

          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(240px,1fr))',gap:'12px',marginBottom:'14px'}}>
            <div>
              <label style={{display:'block',color:'#6b7280',fontSize:'11px',fontWeight:600,marginBottom:'6px',textTransform:'uppercase',letterSpacing:'0.07em'}}>Email completions to</label>
              <input type="email" value={notifyEmail} onChange={e=>setNotifyEmail(e.target.value)} style={inp}/>
            </div>
            <label style={{display:'flex',gap:'10px',alignItems:'center',cursor:'pointer',paddingTop:'22px'}}>
              <input type="checkbox" checked={requireEmail} onChange={e=>setRequireEmail(e.target.checked)} style={{width:'16px',height:'16px',accentColor:'#8DC63F',cursor:'pointer'}}/>
              <span style={{fontSize:'13px',color:'#d1d5db'}}>Require the person's email (they get a copy when done)</span>
            </label>
          </div>

          {adminFields.length > 0 && (
            <div style={{background:'#0f0f0f',border:'1px solid #1e1e1e',borderRadius:'10px',padding:'12px 14px',marginBottom:'14px'}}>
              <h4 style={{fontSize:'12px',fontWeight:700,color:'#9ca3af',textTransform:'uppercase',letterSpacing:'0.06em',margin:'0 0 4px'}}>Admin fields <span style={{color:'#f97316',textTransform:'none',letterSpacing:0}}>· fill once, applied to every completion</span></h4>
              <p style={{color:'#6b7280',fontSize:'11px',margin:'0 0 10px'}}>{requiredAdminLeft > 0 ? 'If you leave required admin fields blank, each completion will wait for you on the finish step before its final PDF is produced.' : 'All required admin fields are filled, so each completion will be finalized immediately.'}</p>
              <div style={{display:'flex',flexDirection:'column',gap:'8px'}}>
                {adminFields.map(f => {
                  const filled = !!values[f.id]
                  const isSig = f.type === 'signature' || f.type === 'initials'
                  return (
                    <div key={f.id} style={{display:'flex',alignItems:'center',justifyContent:'space-between',gap:'10px',padding:'8px 12px',background:'#141414',borderRadius:'8px',flexWrap:'wrap'}}>
                      <div style={{minWidth:0,flex:'1 1 200px'}}>
                        <span style={{fontSize:'13px',color:'#fff',fontWeight:600}}>{f.label || f.type}</span>
                        <span style={{fontSize:'11px',color:'#6b7280',marginLeft:'8px'}}>{f.type} · page {f.page}{f.optional?' · optional':''}</span>
                        {filled && <div style={{fontSize:'12px',color:'#8DC63F',marginTop:'2px',overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{isSig ? '✓ added' : (f.type==='checkbox' ? '✓ checked' : values[f.id])}</div>}
                      </div>
                      <div style={{display:'flex',gap:'6px',flexShrink:0}}>
                        {f.type==='checkbox' ? (
                          <button onClick={()=>toggleCheckbox(f)} style={{background:filled?'#8DC63F':'#f97316',color:'#0a0a0a',border:'none',borderRadius:'6px',padding:'6px 12px',fontSize:'12px',fontWeight:700,cursor:'pointer'}}>{filled?'Checked ✓':'Check'}</button>
                        ) : (
                          <button onClick={()=>setActiveField(f)} style={{background:filled?'#1e1e1e':'#f97316',color:filled?'#9ca3af':'#0a0a0a',border:filled?'1px solid #252525':'none',borderRadius:'6px',padding:'6px 12px',fontSize:'12px',fontWeight:700,cursor:'pointer'}}>{filled?'Edit':'Fill'}</button>
                        )}
                        {filled && <button onClick={()=>setValues(prev=>{ const n={...prev}; delete n[f.id]; return n })} style={{background:'none',border:'1px solid #252525',color:'#6b7280',borderRadius:'6px',padding:'6px 10px',fontSize:'12px',cursor:'pointer'}}>Clear</button>}
                      </div>
                    </div>
                  )
                })}
              </div>
              <div style={{fontSize:'12px',color:'#9ca3af',marginTop:'10px'}}>Admin fields filled: <strong style={{color:'#f97316'}}>{adminFilledCount} of {adminFields.length}</strong></div>
            </div>
          )}

          {createError && <div style={{background:'rgba(248,113,113,0.08)',border:'1px solid rgba(248,113,113,0.3)',color:'#f87171',borderRadius:'8px',padding:'10px 14px',marginBottom:'14px',fontSize:'13px'}}>{createError}</div>}

          <div style={{display:'flex',gap:'10px',flexWrap:'wrap'}}>
            <button onClick={createLink} disabled={creating || signerFields.length === 0} style={{background:'#8DC63F',color:'#0a0a0a',border:'none',borderRadius:'8px',padding:'11px 20px',fontSize:'14px',fontWeight:700,cursor:creating?'wait':'pointer',opacity:(creating||signerFields.length===0)?0.6:1}}>{creating ? 'Creating…' : 'Create link'}</button>
            <button onClick={()=>{setShowCreate(false);setCreateError('')}} disabled={creating} style={{background:'#252525',border:'none',color:'#9ca3af',borderRadius:'8px',padding:'11px 16px',fontSize:'13px',cursor:'pointer'}}>Cancel</button>
          </div>
          {signerFields.length === 0 && fields.length > 0 && <p style={{color:'#fbbf24',fontSize:'12px',margin:'10px 0 0'}}>This template only has admin fields, so there is nothing for a visitor to fill in.</p>}

          {adminFields.length > 0 && !loading && pdfBlobUrl && (
            <div style={{maxHeight:'calc(100vh - 380px)',display:'flex',marginTop:'14px'}}>
              <SignPdfViewer fileUrl={pdfBlobUrl} fields={fields} values={values} onClickField={(f)=>{ if (f.assignee !== 'admin') return; if (f.type==='checkbox') toggleCheckbox(f); else setActiveField(f) }} restrictedAssignee="admin"/>
            </div>
          )}
        </div>
      )}

      {activeField && <FieldModal field={activeField} fields={fields} restrictedAssignee="admin" currentValue={values[activeField.id]} onClose={()=>setActiveField(null)} onSave={(val, applyAll)=>{
        if (applyAll) applyToAll(activeField, val)
        else setFieldValueAndGroup(activeField, val)
        setActiveField(null)
      }}/>}
    </div>
  )
}
