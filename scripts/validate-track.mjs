// Validates a certification track page for the Learning section.
// Usage: node scripts/validate-track.mjs public/learning/<id>.html
// Exit 1 on errors. Warnings do not fail the run.
import fs from 'node:fs'
import vm from 'node:vm'

const file = process.argv[2]
if (!file) { console.error('usage: node scripts/validate-track.mjs <file.html>'); process.exit(2) }
const html = fs.readFileSync(file, 'utf8')
const errors = [], warns = []
const err = m => errors.push(m), warn = m => warns.push(m)

// Skeleton
for (const id of ['courseTitle','courseTagline','tabs','v-home','v-study','v-review','v-exam','v-guide','toc','acPop'])
  if (!new RegExp(`id="${id}"`).test(html)) err(`missing element id="${id}"`)
if (!/<link rel="stylesheet" href="engine\.css">/.test(html)) err('engine.css link missing')
if (!/<link rel="stylesheet" href="track\.css">/.test(html)) err('track.css link missing')
if (!/<script src="track\.js"><\/script>/.test(html)) err('track.js script tag missing')
if (/<article class="dd"/.test(html)) warn('hand-written <article class="dd"> found; the engine builds the guide from domains[].notes')

// Data block
const m = /<script>\s*window\.TRACK\s*=\s*([\s\S]*?)<\/script>/.exec(html)
if (!m) { err('window.TRACK block not found'); report() }
let T
try { const ctx = { window: {} }; vm.runInNewContext('window.TRACK=' + m[1], ctx); T = ctx.window.TRACK } catch (e) { err('TRACK block does not parse: ' + e.message); report() }

const str = (v, n, min = 1) => typeof v === 'string' && v.trim().length >= min
if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(T.id || '')) err('id must be kebab-case')
if (!str(T.title)) err('title missing')
if (!str(T.vendor)) err('vendor missing'); if (!str(T.platform)) err('platform missing')
if (!str(T.tagline)) warn('tagline missing'); if (!str(T.intro, 'intro', 80)) warn('intro short or missing')

// Exam facts
const EX = T.exam || {}
for (const k of ['code','name','url','questions','passing','cost','format']) if (!str(EX[k])) err(`exam.${k} missing`)
if (!/^https?:\/\//.test(EX.url || '')) err('exam.url must be an absolute URL')
if (typeof EX.minutes !== 'number' || EX.minutes < 30) err('exam.minutes must be a number of minutes')
if (typeof EX.passPct !== 'number' || EX.passPct < 50 || EX.passPct > 95) err('exam.passPct must be a number 50-95')
if (typeof EX.mockQuestions !== 'number' || EX.mockQuestions < 20) err('exam.mockQuestions must be a number >= 20')
if (typeof EX.mockMinutes !== 'number' || EX.mockMinutes < 20) err('exam.mockMinutes must be a number >= 20')

// Resources
const R = T.resources || []
if (R.length < 4) err(`resources: need at least 4, got ${R.length}`)
R.forEach((r, i) => { if (!str(r.t)) err(`resources[${i}].t missing`); if (!/^https?:\/\//.test(r.u || '')) err(`resources[${i}].u must be an absolute URL`); if (!str(r.n)) warn(`resources[${i}].n (why it helps) missing`) })
if (!R.some(r => r.free)) warn('no resource marked free:true')

// Domains
const D = T.domains || []
if (D.length < 3 || D.length > 10) err(`domains: need 3-10, got ${D.length}`)
const ids = new Set()
let wsum = 0
D.forEach((d, i) => {
  if (!/^[a-z][a-z0-9]*$/.test(d.id || '')) err(`domains[${i}].id must be a short lowercase key`)
  if (ids.has(d.id)) err(`duplicate domain id ${d.id}`); ids.add(d.id)
  if (!str(d.name)) err(`domains[${i}].name missing`)
  if (typeof d.weight !== 'number' || d.weight <= 0) err(`domains[${i}].weight must be a positive number`); else wsum += d.weight
  if (!str(d.summary, '', 40)) err(`domains[${i}].summary short or missing`)
  if (!Array.isArray(d.objectives) || d.objectives.length < 3) err(`domains[${i}].objectives: need at least 3`)
  if (!str(d.notes, '', 700)) err(`domains[${i}].notes: need at least 700 characters of HTML`)
  else { if (!/<h4>/.test(d.notes)) warn(`domains[${i}].notes has no <h4> headings`); if (!/<p>/.test(d.notes)) err(`domains[${i}].notes has no <p>`) }
})
if (Math.abs(wsum - 100) > 1) err(`domain weights sum to ${wsum}, expected 100`)

// Questions
const Q = T.Q || []
if (Q.length < 50) err(`Q: need at least 50 questions, got ${Q.length}`)
const seen = new Set(), perDomain = {}
Q.forEach((q, i) => {
  const at = `Q[${i}]`
  if (!ids.has(q.d)) err(`${at}.d "${q.d}" is not a domain id`)
  perDomain[q.d] = (perDomain[q.d] || 0) + 1
  if (!str(q.q, '', 20)) err(`${at}.q short or missing`)
  const k = (q.q || '').trim().toLowerCase(); if (seen.has(k)) err(`${at} duplicates an earlier question`); seen.add(k)
  if (!Array.isArray(q.o) || q.o.length !== 4) err(`${at}.o must have exactly 4 options (correct first)`)
  else { q.o.forEach((o, j) => { if (!str(o)) err(`${at}.o[${j}] empty`) }); if (new Set(q.o.map(o => String(o).trim().toLowerCase())).size !== 4) err(`${at}.o has duplicate options`) }
  if (!str(q.e, '', 40)) err(`${at}.e (why correct) short or missing`)
  if (!Array.isArray(q.w) || q.w.length !== 3) err(`${at}.w must have exactly 3 wrong-answer explanations`)
  else q.w.forEach((w, j) => { if (!str(w, '', 40)) err(`${at}.w[${j}] short or missing`) })
  if (!str(q.m, '', 120)) err(`${at}.m (deeper background) must be at least 120 characters`)
  if (!str(q.a, '', 30)) err(`${at}.a (analogy) must be at least 30 characters`)
  if (/\b(all|none) of the above\b/i.test((q.o || []).join(' '))) warn(`${at} uses "all/none of the above"`)
})

// Answer-length tell: the correct option (index 0) should not be guessable by being the longest.
{ const qs = (Q||[]).filter(q => Array.isArray(q.o) && q.o.length === 4 && q.o.every(o => typeof o === 'string'))
  let longest = 0, ratio = 0
  for (const q of qs) { const c = q.o[0].length, w = q.o.slice(1).map(o => o.length); if (c >= Math.max(...w)) longest++; ratio += c / (w.reduce((a, b) => a + b, 0) / 3) }
  if (qs.length) { const pct = 100 * longest / qs.length, r = ratio / qs.length
    if (pct > 40 || r > 1.2) warn(`answer-length tell: the correct option is the longest in ${pct.toFixed(0)}% of questions and averages ${r.toFixed(2)}x the wrong options' length (aim for 35% or less and 0.9-1.1x; lengthen the wrong options)`) } }
D.forEach(d => {
  const n = perDomain[d.id] || 0
  if (n < 5) err(`domain ${d.id}: only ${n} questions (need at least 5)`)
  const share = Q.length ? 100 * n / Q.length : 0
  if (Math.abs(share - d.weight) > 10) warn(`domain ${d.id}: ${n} questions is ${share.toFixed(0)}% of the bank but the exam weight is ${d.weight}%`)
})

// Glossary and acronym coverage
const G = T.G || {}
const gk = Object.keys(G)
if (gk.length < 40) err(`G: need at least 40 glossary terms, got ${gk.length}`)
gk.forEach(k => { const g = G[k]; if (!Array.isArray(g) || g.length !== 3 || !g.every(x => str(x))) err(`G["${k}"] must be [expansion, definition, analogy]`) })
const pats = (T.termPatterns || []).map(p => new RegExp('^(?:' + p[0] + ')$'))
const IGN = new Set(['SELECT','FROM','WHERE','JOIN','GROUP','ORDER','BY','AS','ON','AND','OR','NOT','NULL','INSERT','UPDATE','DELETE','MERGE','INTO','VALUES','CREATE','ALTER','DROP','TABLE','VIEW','WITH','CASE','WHEN','THEN','ELSE','END','LIKE','IN','IS','DISTINCT','LIMIT','TOP','HAVING','UNION','ALL','USING','SET','TRUE','FALSE','OK','ID','US','USD','UK','EU','IT','AM','PM','FAQ','PDF','URL','HTTP','HTTPS','TCP','IP','DNS','UI','API','CPU','GPU','RAM','SSD','GB','TB','MB','KB','PB','GHZ','CSV','JSON','XML','HTML','SQL','ETL','ELT','ML','AI','BI','CI','CD','CLI','SDK','YAML','UTC','ISO','ASCII','UTF','SSO','MFA','KPI','SLA','PII','GDPR','HIPAA','SOC','AZ','GET','PUT','POST','PATCH','USE','TO','OF','IF','DO','NO','VS','ETC','NOTE','FAIL','PASS','READ','WRITE','GRANT','REVOKE','SHOW','DESCRIBE','COPY','LOAD','UNLOAD','RETURN','TRY','LIVE','AUTO','SCD','EC2','S3'])
const text = [T.intro, ...D.flatMap(d => [d.summary, ...(d.objectives || []), String(d.notes || '').replace(/<(pre|code)[\s\S]*?<\/\1>/g, ' ')]), ...Q.flatMap(q => [q.q, ...q.o, q.e, ...(q.w || []), q.m, q.a])].join(' ').replace(/<[^>]+>/g, ' ')
const acr = new Set()
for (const w of text.match(/\b[A-Z][A-Z0-9]{1,}(?:-[A-Z0-9]+)?\b/g) || []) if (!G[w] && !IGN.has(w) && !pats.some(p => p.test(w))) acr.add(w)
if (acr.size) warn('acronyms in the text with no glossary entry: ' + [...acr].sort().join(', '))

report()
function report() {
  for (const w of warns) console.log('warn: ' + w)
  for (const e of errors) console.log('ERROR: ' + e)
  if (T) console.log(`${file}: ${(T.Q || []).length} questions across ${(T.domains || []).length} domains, ${Object.keys(T.G || {}).length} glossary terms, ${(T.resources || []).length} resources; ${errors.length} errors, ${warns.length} warnings`)
  process.exit(errors.length ? 1 : 0)
}
