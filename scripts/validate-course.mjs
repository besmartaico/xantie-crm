// Validates a Learning course page: node scripts/validate-course.mjs public/learning/<course>.html
// Checks the COURSE data shape, that every question points at a real deep dive, that the script
// parses, and reports glossary coverage. Exit code 1 on any error.
import fs from 'node:fs'
import vm from 'node:vm'

const file = process.argv[2]
if (!file) { console.error('usage: node scripts/validate-course.mjs <course.html>'); process.exit(2) }
const html = fs.readFileSync(file, 'utf8')
const errors = [], warns = []

const m = html.match(/<script>\s*(window\.COURSE\s*=[\s\S]*?)<\/script>/)
if (!m) { console.error('No <script>window.COURSE=...</script> block found'); process.exit(1) }
const ctx = { window: {} }
try { vm.runInNewContext(m[1], ctx) } catch (e) { console.error('COURSE script does not run:', e.message); process.exit(1) }
const K = ctx.window.COURSE
if (!K) { console.error('window.COURSE not set'); process.exit(1) }

const need = (cond, msg) => { if (!cond) errors.push(msg) }
need(typeof K.id === 'string' && /^[a-z0-9-]+$/.test(K.id), 'id must be a kebab-case string')
need(typeof K.title === 'string' && K.title, 'title missing')
need(K.topics && Object.keys(K.topics).length >= 5, 'topics: need at least 5')
const G = K.game || {}
need(Array.isArray(G.ladder) && G.ladder.length === 11, 'game.ladder must have exactly 11 names')
need(Array.isArray(G.stages) && G.stages.length === 5 && G.stages.every(s => Array.isArray(s) && s.length === 2), 'game.stages must be 5 [name, description] pairs')
for (const k of ['name','intro','rightMsg','wrongMsg','lastRightMsg','lastWrongMsg','climbText']) need(typeof G[k] === 'string' && G[k], 'game.' + k + ' missing')
for (const side of ['lose','win']) { const o = G[side] || {}; for (const k of ['title','text','button']) need(typeof o[k] === 'string' && o[k], 'game.' + side + '.' + k + ' missing') }

const ddIds = new Set([...html.matchAll(/<article class="dd" id="(dd-[a-z0-9-]+)"/g)].map(x => x[1]))
need(ddIds.size >= 6, 'need at least 6 deep-dive articles (found ' + ddIds.size + ')')
need(!ddIds.has('dd-gloss'), 'do not write a dd-gloss article; the engine adds it')
const tocNav = html.includes('<nav class="toc scroll" id="toc"')
need(tocNav, 'missing <nav class="toc scroll" id="toc" aria-label="Deep dive topics"></nav>')

need(Array.isArray(K.Q) && K.Q.length >= 36, 'Q: need at least 36 questions (found ' + (K.Q||[]).length + ')')
const topicCounts = {}
;(K.Q||[]).forEach((q, i) => {
  const at = 'Q[' + i + '] ' + JSON.stringify((q.q||'').slice(0, 50))
  need(K.topics[q.t], at + ': unknown topic ' + q.t); topicCounts[q.t] = (topicCounts[q.t]||0) + 1
  need(typeof q.q === 'string' && q.q.length > 10, at + ': question text')
  need(Array.isArray(q.o) && q.o.length === 4 && q.o.every(s => typeof s === 'string' && s), at + ': o must be 4 options, correct first')
  need(typeof q.e === 'string' && q.e.length > 10, at + ': e (why correct)')
  need(Array.isArray(q.w) && q.w.length === 3 && q.w.every(s => typeof s === 'string' && s.length > 20), at + ': w must be 3 explanations for options 2-4')
  need(typeof q.m === 'string' && q.m.length > 120, at + ': m (deeper explanation) too short')
  need(typeof q.a === 'string' && q.a.length > 30, at + ': a (analogy) too short')
  need(q.dd && ddIds.has(q.dd), at + ': dd must name an existing deep dive (got ' + q.dd + ')')
  if (q.o && new Set(q.o).size !== 4) errors.push(at + ': duplicate options')
})
for (const t of Object.keys(K.topics)) if (!topicCounts[t]) warns.push('topic ' + t + ' has no questions')

need(Array.isArray(K.C) && K.C.length >= 24, 'C: need at least 24 flashcards (found ' + (K.C||[]).length + ')')
;(K.C||[]).forEach((c, i) => need(Array.isArray(c) && c.length === 3 && K.topics[c[0]] && c[1] && c[2], 'C[' + i + ']: must be [topic, front, back]'))

need(Array.isArray(K.S) && K.S.length >= 3, 'S: need at least 3 scenarios')
;(K.S||[]).forEach((s, i) => {
  need(s.id && s.n && s.p, 'S[' + i + ']: id, n, p required')
  need(Array.isArray(s.k) && s.k.length >= 6, 'S[' + i + ']: k needs 6+ checklist items')
  need(typeof s.m === 'string' && s.m.includes('<h4>'), 'S[' + i + ']: m must be HTML with <h4> steps')
  need(Array.isArray(s.f) && s.f.length >= 2 && s.f.every(f => Array.isArray(f) && f.length === 2), 'S[' + i + ']: f must be [[question, answer], ...]')
})

const gloss = K.G || {}
need(Object.keys(gloss).length >= 40, 'G: need at least 40 glossary terms (found ' + Object.keys(gloss).length + ')')
for (const [k, v] of Object.entries(gloss)) need(Array.isArray(v) && v.length === 3 && v.every(s => typeof s === 'string' && s), 'G[' + k + '] must be [stands for, definition, analogy]')
// Acronyms used in the text but missing from the glossary.
const prose = html.replace(/<script>[\s\S]*?<\/script>/g, '').replace(/<(pre|code)\b[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ')
const text = [...(K.Q||[]).flatMap(q => [q.q, ...q.o, q.e, ...q.w, q.m, q.a]), ...(K.C||[]).flatMap(c => [c[1], c[2]]), prose].join(' ')
const seen = new Set([...text.matchAll(/(?<![\w-])([A-Z][A-Z0-9]{1,6})(?![\w-])/g)].map(x => x[1]))
const ignore = new Set(['A','I','II','III','IV','OK','ID','AM','PM','US','UK','EU','HTML','CSS','JSON','URL','PC','HD','TV','CPU','RAM','XS','XL','XXL','ETC','FAQ','NOTE',
  'SELECT','FROM','WHERE','AND','OR','NOT','AS','BY','ON','INTO','SET','VALUES','INSERT','UPDATE','DELETE','MERGE','CREATE','ALTER','DROP','TABLE','VIEW','TEMP','REPLACE','USING','WHEN','MATCHED','THEN','ORDER','DESC','ASC','OVER','MAX','MIN','SUM','COUNT','GRANT','DENY','WITH','JOIN','LEFT','INNER','NULL','TRUE','FALSE','LIMIT','GROUP','HAVING','COPY','LIKE','IN','IS','IF','END','CASE','ELSE','DISTINCT','UNION','ALL','TOP','REF','CTE','CACHE','REFRESH','VARCHAR','VARIANT','NUMBER','FLOAT','DATE','TIMESTAMP','BOOLEAN','ARRAY','OBJECT','STRING','INT','BIGINT'])
const patterns = (K.termPatterns || []).map(p => new RegExp('^(?:' + p[0] + ')$'))
const missing = [...seen].filter(a => !gloss[a] && !ignore.has(a) && !patterns.some(r => r.test(a)) && !Object.keys(gloss).some(k => k.startsWith(a + ' ')))
if (missing.length) warns.push('acronyms in the text with no glossary entry: ' + missing.sort().join(', '))


// Answer-length tell: the correct option (index 0) should not be guessable by being the longest.
{ const qs = (K.Q||[]).filter(q => Array.isArray(q.o) && q.o.length === 4 && q.o.every(o => typeof o === 'string'))
  let longest = 0, ratio = 0
  for (const q of qs) { const c = q.o[0].length, w = q.o.slice(1).map(o => o.length); if (c >= Math.max(...w)) longest++; ratio += c / (w.reduce((a, b) => a + b, 0) / 3) }
  if (qs.length) { const pct = 100 * longest / qs.length, r = ratio / qs.length
    if (pct > 40 || r > 1.2) warns.push(`answer-length tell: the correct option is the longest in ${pct.toFixed(0)}% of questions and averages ${r.toFixed(2)}x the wrong options' length (aim for 35% or less and 0.9-1.1x; lengthen the wrong options)`) } }
for (const w of warns) console.log('warn:', w)
for (const e of errors) console.log('ERROR:', e)
console.log(`${file}: ${K.Q.length} questions, ${K.C.length} cards, ${K.S.length} scenarios, ${ddIds.size} deep dives, ${Object.keys(gloss).length} glossary terms; ${errors.length} errors, ${warns.length} warnings`)
process.exit(errors.length ? 1 : 0)
