// @ts-nocheck
'use client'
// Public fill-and-sign page for a shareable document link (/fill/<linkId>).
// No CRM sign-in. The visitor enters their name (and email), fills every
// non-admin field, signs, and submits. Scoped to the one template behind the link.
import { useEffect, useState } from 'react'
import dynamic from 'next/dynamic'
import FieldModal from '@/components/FieldModal'

const CONSENT_DISCLOSURE_VERSION = 'esign-disclosure-v1'
const SignPdfViewer = dynamic(() => import('@/components/SignPdfViewer'), { ssr: false })

const inp = { width:'100%', background:'#111', border:'1px solid #252525', borderRadius:'8px', padding:'11px 13px', color:'#fff', fontSize:'15px', outline:'none', boxSizing:'border-box' }
const lbl = { display:'block', color:'#6b7280', fontSize:'11px', fontWeight:600, marginBottom:'6px', textTransform:'uppercase', letterSpacing:'0.07em' }

function isSigner(f) { return f.assignee !== 'admin' }
function isNameLabel(label) { return /^(full |your |printed |print |signer |legal |employee |contractor |candidate )?name$/i.test((label || '').trim()) }
function isEmailLabel(label) { return /^(your |e-?mail )?(e-?mail)( address)?$/i.test((label || '').trim()) }

function Shell({ children }) {
  return (
    <div style={{minHeight:'100vh',background:'#0a0a0a',display:'flex',alignItems:'center',justifyContent:'center',padding:'24px',color:'#fff'}}>
      <div style={{background:'#141414',border:'1px solid #1e1e1e',borderRadius:'16px',padding:'32px',maxWidth:'520px',width:'100%'}}>{children}</div>
    </div>
  )
}

export default function PublicFillPage({ params }) {
  const [resolvedParams, setResolvedParams] = useState(null)
  const [link, setLink] = useState(null)
  const [pdfBlobUrl, setPdfBlobUrl] = useState('')
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [step, setStep] = useState('intro')          // 'intro' | 'fill'
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [introError, setIntroError] = useState('')
  const [values, setValues] = useState({})
  const [activeField, setActiveField] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const [submitResult, setSubmitResult] = useState(null)
  const [submitError, setSubmitError] = useState('')
  const [consentChecked, setConsentChecked] = useState(false)
  const [showDisclosure, setShowDisclosure] = useState(false)

  useEffect(() => { Promise.resolve(params).then(p => setResolvedParams(p)) }, [])
  useEffect(() => { if (resolvedParams) load() }, [resolvedParams])

  async function load() {
    setLoading(true); setLoadError('')
    try {
      const id = resolvedParams.linkId
      const res = await fetch('/api/doc-links/' + encodeURIComponent(id), { cache: 'no-store' })
      const data = await res.json()
      if (!res.ok || data.error) { setLoadError(res.status >= 500 ? 'Something went wrong loading this document. Please try again in a moment.' : (data.error || 'Unable to load this link')); setLoading(false); return }
      setLink(data)
      if (data.values) setValues(data.values)
      const pdfRes = await fetch('/api/doc-links/' + encodeURIComponent(id) + '/pdf')
      if (pdfRes.ok) {
        const buf = await pdfRes.arrayBuffer()
        setPdfBlobUrl(URL.createObjectURL(new Blob([buf], { type: 'application/pdf' })))
      }
    } catch(e) { setLoadError(e.message || 'Network error') }
    setLoading(false)
  }

  function startFilling() {
    const n = name.trim()
    const em = email.trim()
    if (!n) { setIntroError('Please enter your name.'); return }
    if (link.requireEmail && !em) { setIntroError('Please enter your email address.'); return }
    if (em && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) { setIntroError('That email address does not look right.'); return }
    setIntroError('')
    // Pre-fill obvious name / email text fields; the person can still change them.
    setValues(prev => {
      const next = { ...prev }
      link.fields.forEach(f => {
        if (!isSigner(f) || f.type !== 'text' || next[f.id]) return
        if (isNameLabel(f.label)) next[f.id] = n
        else if (em && isEmailLabel(f.label)) next[f.id] = em
      })
      return next
    })
    setStep('fill')
    try { window.scrollTo(0, 0) } catch(e) {}
  }

  function setFieldValueAndGroup(field, val) {
    setValues(prev => {
      const next = {...prev, [field.id]: val}
      if (field.group && link) {
        link.fields.forEach(f => {
          if (f.id !== field.id && f.type === field.type && f.group && f.group === field.group && isSigner(f)) next[f.id] = val
        })
      }
      return next
    })
  }
  function applyToAll(field, val) {
    if (!link) return
    setValues(prev => {
      const next = {...prev}
      link.fields.filter(f => f.type === field.type && isSigner(f)).forEach(f => { next[f.id] = val })
      return next
    })
  }
  function toggleCheckbox(field) {
    setValues(prev => ({ ...prev, [field.id]: prev[field.id] ? '' : 'checked' }))
  }

  async function submit() {
    if (!link) return
    if (!consentChecked) { setSubmitError('Please consent to the use of electronic signatures before submitting.'); return }
    const mine = link.fields.filter(isSigner)
    const required = mine.filter(f => !f.optional)
    const unfilled = required.filter(f => !values[f.id])
    if (unfilled.length > 0) {
      setSubmitError('Please fill in all ' + required.length + ' required field' + (required.length===1?'':'s') + ' before submitting. ' + unfilled.length + ' remaining.')
      return
    }
    const diff = {}
    mine.forEach(f => { if (values[f.id]) diff[f.id] = values[f.id] })
    setSubmitting(true); setSubmitError('')
    try {
      const consent = {
        agreed: true,
        agreedAt: new Date().toISOString(),
        userAgent: typeof navigator !== 'undefined' ? navigator.userAgent : '',
        disclosure: CONSENT_DISCLOSURE_VERSION,
      }
      const res = await fetch('/api/doc-links/' + encodeURIComponent(resolvedParams.linkId) + '/submit', {
        method:'POST', headers:{'Content-Type':'application/json'},
        body: JSON.stringify({ name: name.trim(), email: email.trim(), values: diff, consent })
      })
      const data = await res.json()
      if (!res.ok || !data.success) { setSubmitError(data.error || 'Submission failed'); setSubmitting(false); return }
      setSubmitResult(data)
    } catch(e) {
      setSubmitError(e.message || 'Network error')
      setSubmitting(false)
    }
  }

  if (!resolvedParams) return null

  if (loading) {
    return <Shell><div style={{color:'#6b7280',textAlign:'center'}}>Loading document…</div></Shell>
  }
  if (loadError) {
    return (
      <Shell>
        <div style={{textAlign:'center'}}>
          <h1 style={{fontSize:'18px',fontWeight:700,margin:'0 0 8px'}}>This link is not available</h1>
          <p style={{color:'#9ca3af',fontSize:'14px',margin:0}}>{loadError}</p>
        </div>
      </Shell>
    )
  }

  if (submitResult) {
    const complete = submitResult.status === 'complete'
    const downloadUrl = submitResult.signedPdfUrl || submitResult.partialPdfUrl
    return (
      <Shell>
        <div style={{textAlign:'center'}}>
          <div style={{fontSize:'48px',marginBottom:'12px'}}>✓</div>
          <h1 style={{fontSize:'22px',fontWeight:700,margin:'0 0 8px',color:'#8DC63F'}}>Thank you, {name.trim()}!</h1>
          <p style={{color:'#9ca3af',fontSize:'14px',margin:'0 0 14px'}}>
            {complete
              ? (email.trim() ? 'Your completed document has been submitted. A copy has been emailed to you.' : 'Your completed document has been submitted.')
              : 'Your part has been submitted. You will receive the finished copy once the remaining fields are completed by the sender.'}
          </p>
          {downloadUrl && (
            <a href={downloadUrl} target="_blank" rel="noopener" style={{background:'#8DC63F',color:'#0a0a0a',border:'none',borderRadius:'8px',padding:'10px 20px',fontSize:'13px',fontWeight:700,textDecoration:'none',display:'inline-block'}}>
              {complete ? 'Download your copy' : 'Download what you signed'}
            </a>
          )}
        </div>
      </Shell>
    )
  }

  if (step === 'intro') {
    const mine = link.fields.filter(isSigner)
    const sigCount = mine.filter(f => f.type === 'signature' || f.type === 'initials').length
    return (
      <Shell>
        <p style={{color:'#6b7280',fontSize:'11px',fontWeight:700,textTransform:'uppercase',letterSpacing:'0.08em',margin:'0 0 6px'}}>Xantie · Document to complete</p>
        <h1 style={{fontSize:'22px',fontWeight:700,margin:'0 0 8px'}}>{link.documentName || 'Document'}</h1>
        <p style={{color:'#9ca3af',fontSize:'13px',margin:'0 0 20px',lineHeight:1.5}}>
          Enter your details, then fill in {mine.length} field{mine.length===1?'':'s'}{sigCount ? ' and sign' : ''} on the document. When you submit, your completed copy goes to the sender{link.requireEmail ? ' and to your email' : ''}.
        </p>
        <div style={{marginBottom:'14px'}}>
          <label style={lbl}>Your name</label>
          <input autoFocus value={name} onChange={e=>setName(e.target.value)} onKeyDown={e=>{ if (e.key==='Enter') startFilling() }} placeholder="First and last name" style={inp}/>
        </div>
        <div style={{marginBottom:'18px'}}>
          <label style={lbl}>Your email{link.requireEmail ? '' : ' (optional)'}</label>
          <input type="email" value={email} onChange={e=>setEmail(e.target.value)} onKeyDown={e=>{ if (e.key==='Enter') startFilling() }} placeholder="you@example.com" style={inp}/>
        </div>
        {introError && <div style={{background:'rgba(248,113,113,0.08)',border:'1px solid rgba(248,113,113,0.3)',color:'#f87171',borderRadius:'8px',padding:'10px 14px',marginBottom:'14px',fontSize:'13px'}}>{introError}</div>}
        <button onClick={startFilling} style={{width:'100%',background:'#8DC63F',color:'#0a0a0a',border:'none',borderRadius:'8px',padding:'12px 22px',fontSize:'14px',fontWeight:700,cursor:'pointer'}}>Continue to document →</button>
      </Shell>
    )
  }

  const mine = link.fields.filter(isSigner)
  const requiredFields = mine.filter(f => !f.optional)
  const filledCount = requiredFields.filter(f => values[f.id]).length
  const adminPrefilledIds = link.fields.filter(f => !isSigner(f) && values[f.id]).map(f => f.id)
  // Show my fields plus any admin field that already carries a value; hide empty admin boxes.
  const visibleFields = link.fields.filter(f => isSigner(f) || values[f.id])
  const disabled = submitting || !consentChecked

  return (
    <div style={{minHeight:'100vh',background:'#0a0a0a',color:'#fff'}}>
      <div style={{maxWidth:'1100px',margin:'0 auto',padding:'24px 16px'}}>
        <div style={{marginBottom:'18px'}}>
          <h1 style={{fontSize:'22px',fontWeight:700,margin:0}}>{link.documentName || 'Document'}</h1>
          <p style={{color:'#6b7280',fontSize:'13px',margin:'4px 0 0'}}>
            Hi {name.trim()}, click each highlighted field to fill it in. The label above each box tells you what to enter.
            <button type="button" onClick={()=>setStep('intro')} style={{background:'none',border:'none',color:'#8DC63F',padding:'0 0 0 8px',fontSize:'12px',cursor:'pointer',textDecoration:'underline'}}>Change name/email</button>
          </p>
        </div>

        <div style={{background:'#141414',border:'1px solid '+(consentChecked?'#8DC63F66':'#1e1e1e'),borderRadius:'12px',padding:'14px 16px',marginBottom:'14px'}}>
          <label style={{display:'flex',gap:'12px',cursor:'pointer',alignItems:'flex-start'}}>
            <input type="checkbox" checked={consentChecked} onChange={e=>setConsentChecked(e.target.checked)}
              style={{marginTop:'3px',width:'18px',height:'18px',accentColor:'#8DC63F',cursor:'pointer',flexShrink:0}}/>
            <div style={{flex:1,fontSize:'13px',color:'#d1d5db',lineHeight:1.5}}>
              I agree that my electronic signature is the legal equivalent of my manual/handwritten signature on this document and that I am legally bound by it. I have read the <button type="button" onClick={(ev)=>{ev.preventDefault();setShowDisclosure(true)}} style={{background:'none',border:'none',color:'#8DC63F',padding:0,fontSize:'13px',cursor:'pointer',textDecoration:'underline'}}>Electronic Records and Signatures Disclosure</button>.
            </div>
          </label>
        </div>

        <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:'14px',flexWrap:'wrap',gap:'10px'}}>
          <div style={{fontSize:'12px',color:'#9ca3af'}}>
            <span>Your progress: </span>
            <strong style={{color:'#8DC63F'}}>{filledCount} of {requiredFields.length} required filled</strong>
            {mine.length > requiredFields.length && <span style={{color:'#6b7280'}}> · {mine.length - requiredFields.length} optional</span>}
          </div>
          <button onClick={submit} disabled={disabled} title={!consentChecked ? 'Please check the consent box first' : ''}
            style={{background:disabled?'#2a2a2a':'#8DC63F',color:disabled?'#4b5563':'#0a0a0a',border:'none',borderRadius:'8px',padding:'12px 22px',fontSize:'14px',fontWeight:700,cursor:disabled?'not-allowed':'pointer'}}>{submitting?'Submitting…':'Submit completed document'}</button>
        </div>

        {submitError && <div style={{background:'rgba(248,113,113,0.08)',border:'1px solid rgba(248,113,113,0.3)',color:'#f87171',borderRadius:'8px',padding:'10px 14px',marginBottom:'14px',fontSize:'13px'}}>{submitError}</div>}

        {!pdfBlobUrl && <div style={{color:'#f87171',textAlign:'center',padding:'48px'}}>The document could not be loaded. Please refresh the page or contact the sender.</div>}
        {pdfBlobUrl && (
          <div style={{maxHeight:'calc(100vh - 280px)',display:'flex'}}>
            <SignPdfViewer fileUrl={pdfBlobUrl} fields={visibleFields} values={values}
              onClickField={(f) => { if (!isSigner(f)) return; if (f.type==='checkbox') toggleCheckbox(f); else setActiveField(f) }}
              readOnlyFieldIds={adminPrefilledIds}/>
          </div>
        )}
      </div>

      {showDisclosure && (
        <div style={{position:'fixed',inset:0,background:'rgba(0,0,0,0.8)',zIndex:1500,display:'flex',alignItems:'center',justifyContent:'center',padding:'12px'}} onClick={()=>setShowDisclosure(false)}>
          <div style={{background:'#141414',border:'1px solid #252525',borderRadius:'16px',padding:'24px',width:'620px',maxWidth:'100%',maxHeight:'85vh',overflowY:'auto',color:'#d1d5db'}} onClick={e=>e.stopPropagation()}>
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:'14px',gap:'12px'}}>
              <h3 style={{fontSize:'18px',fontWeight:700,margin:0,color:'#fff'}}>Electronic Records and Signatures Disclosure</h3>
              <button onClick={()=>setShowDisclosure(false)} style={{background:'none',border:'none',color:'#6b7280',fontSize:'22px',cursor:'pointer',lineHeight:1,padding:'0 4px'}}>✕</button>
            </div>
            <div style={{fontSize:'13px',lineHeight:1.6}}>
              <p>Please read this disclosure carefully. By checking the consent box and submitting your signature, you agree to the terms below.</p>
              <h4 style={{color:'#fff',fontSize:'14px',marginTop:'18px',marginBottom:'6px'}}>1. Consent to use electronic records and signatures</h4>
              <p>You agree to receive the document referenced in this link electronically and to sign it using an electronic signature. Your electronic signature has the same legal effect as a handwritten signature under the U.S. ESIGN Act (15 U.S.C. § 7001 et seq.) and applicable state versions of the Uniform Electronic Transactions Act (UETA).</p>
              <h4 style={{color:'#fff',fontSize:'14px',marginTop:'18px',marginBottom:'6px'}}>2. Right to a paper copy</h4>
              <p>You may request a paper copy of any document signed electronically by contacting the sender of this link. We may charge reasonable copying costs.</p>
              <h4 style={{color:'#fff',fontSize:'14px',marginTop:'18px',marginBottom:'6px'}}>3. Withdrawing consent</h4>
              <p>You may withdraw your consent to receive electronic records by notifying the sender in writing before you sign. Withdrawing consent after signing does not invalidate the signed document.</p>
              <h4 style={{color:'#fff',fontSize:'14px',marginTop:'18px',marginBottom:'6px'}}>4. Required hardware and software</h4>
              <p>To view and sign documents you need: a current version of a major web browser (Chrome, Firefox, Safari, or Edge), an active internet connection, and the ability to view PDF files.</p>
              <h4 style={{color:'#fff',fontSize:'14px',marginTop:'18px',marginBottom:'6px'}}>5. Updating contact information</h4>
              <p>You are responsible for giving the sender a current email address so we can deliver electronic records.</p>
              <h4 style={{color:'#fff',fontSize:'14px',marginTop:'18px',marginBottom:'6px'}}>6. Audit trail</h4>
              <p>An audit trail is recorded for each submission, including the IP address, browser, timestamps for each action, and a copy of the consent text you agreed to. This audit trail can be produced as evidence of your signature.</p>
              <h4 style={{color:'#fff',fontSize:'14px',marginTop:'18px',marginBottom:'6px'}}>7. Acknowledgement</h4>
              <p>By checking the consent box, you acknowledge that you have read this disclosure, that you can access and read this disclosure on the device you are using, and that you consent to conducting business electronically.</p>
            </div>
            <div style={{display:'flex',justifyContent:'flex-end',marginTop:'20px'}}>
              <button onClick={()=>setShowDisclosure(false)} style={{background:'#8DC63F',color:'#0a0a0a',border:'none',borderRadius:'8px',padding:'10px 18px',fontSize:'13px',fontWeight:700,cursor:'pointer'}}>Close</button>
            </div>
          </div>
        </div>
      )}

      {activeField && <FieldModal field={activeField} fields={link.fields} scopeFn={isSigner} currentValue={values[activeField.id]} onClose={()=>setActiveField(null)} onSave={(val, applyAll)=>{
        if (applyAll) applyToAll(activeField, val)
        else setFieldValueAndGroup(activeField, val)
        setActiveField(null)
      }}/>}
    </div>
  )
}
