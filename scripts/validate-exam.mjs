// Validates a practice exam bank (public/learning/exams/<track>-exam.js) against its track page.
// Usage: node scripts/validate-exam.mjs public/learning/exams/<track>-exam.js
import fs from 'fs'
import vm from 'vm'
import path from 'path'

const file = process.argv[2]
if (!file) { console.error('usage: node scripts/validate-exam.mjs <exam.js>'); process.exit(2) }
const errors = [], warns = []
const err = m => errors.push(m), warn = m => warns.push(m)
const str = (s, min = 1) => typeof s === 'string' && s.trim().length >= min
const norm = s => String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()
function report () {
  for (const w of warns) console.log('warn:', w)
  for (const e of errors) console.log('ERROR:', e)
  console.log(`${file}: ${summary}; ${errors.length} errors, ${warns.length} warnings`)
  process.exit(errors.length ? 1 : 0)
}
let summary = 'not loaded'

const js = fs.readFileSync(file, 'utf8')
if (/[^\x00-\x7f]/.test(js)) warn('file contains non-ASCII characters')
if (/\r/.test(js)) warn('file contains CR line endings')
let X
try { const ctx = { window: {} }; vm.runInNewContext(js, ctx); X = ctx.window.TRACK_EXAM } catch (e) { err('exam file does not run: ' + e.message); report() }
if (!X || !Array.isArray(X.forms)) { err('window.TRACK_EXAM.forms missing'); report() }

// Matching track page: exams/<id>-exam[.part].js -> <id>.html
const base = path.basename(file).replace(/-exam(\.[A-Za-z0-9]+)?\.js$/, '')
const trackFile = path.join(path.dirname(file), '..', base + '.html')
let T = null
try {
  const html = fs.readFileSync(trackFile, 'utf8')
  const m = /<script>\s*window\.TRACK\s*=\s*([\s\S]*?)<\/script>/.exec(html)
  const ctx = { window: {} }; vm.runInNewContext('window.TRACK=' + m[1], ctx); T = ctx.window.TRACK
} catch (e) { err('could not load the track page ' + trackFile + ': ' + e.message); report() }
const D = T.domains || [], DI = {}; D.forEach(d => { DI[d.id] = d })
const bank = new Set((T.Q || []).map(q => norm(q.q)))
const G = T.G || {}

if (!Number.isInteger(X.count) || X.count < 20) err('count must be the number of questions per form (integer >= 20)')
if (!Number.isInteger(X.minutes) || X.minutes < 20) err('minutes must be the real exam time (integer)')
const multiAllowed = X.multi !== false
const PR = X.practice || []
if (!PR.length) warn('practice (official practice tests) list is empty')
PR.forEach((r, i) => { if (!str(r.t)) err(`practice[${i}].t missing`); if (!/^https?:\/\//.test(r.u || '')) err(`practice[${i}].u must be an absolute URL`); if (!str(r.n)) warn(`practice[${i}].n missing`); if (typeof r.free !== 'boolean') warn(`practice[${i}].free should be true or false`) })

if (X.forms.length < 2) warn(`only ${X.forms.length} form(s); the finished bank needs two`)
const ids = new Set(), seen = new Map()
let total = 0, longest = 0, ratio = 0, nq = 0, multiTotal = 0
const perForm = []
X.forms.forEach((f, fi) => {
  const at = `forms[${fi}]`
  if (!str(f.id)) err(at + '.id missing'); else if (ids.has(f.id)) err(at + '.id duplicates another form'); else ids.add(f.id)
  if (!str(f.title)) warn(at + '.title missing')
  if (!Array.isArray(f.Q)) { err(at + '.Q missing'); return }
  if (Number.isInteger(X.count) && f.Q.length !== X.count) err(`${at}: ${f.Q.length} questions but count is ${X.count}; a form must match exactly`)
  const per = {}; let multi = 0
  f.Q.forEach((q, i) => {
    const a = `${at}.Q[${i}]`, k = q.k || 1
    if (!DI[q.d]) err(`${a}.d "${q.d}" is not a domain id of the track`); else per[q.d] = (per[q.d] || 0) + 1
    if (!str(q.q, 40)) err(a + '.q short or missing')
    if (k !== 1 && k !== 2) err(a + '.k must be omitted (single answer) or 2')
    if (k === 2) { multi++; if (!multiAllowed) err(a + ' is multiple-select but multi is false'); if (!/choose two/i.test(q.q || '')) warn(a + ' is multiple-select but the stem does not say "(Choose two.)"') }
    else if (/choose two/i.test(q.q || '')) err(a + ' says "Choose two" but has no k:2')
    const want = k === 1 ? 4 : 5
    if (!Array.isArray(q.o) || q.o.length !== want) err(`${a}.o must have ${want} options (k=${k})`)
    else {
      q.o.forEach((o, j) => { if (!str(o)) err(`${a}.o[${j}] empty`) })
      if (new Set(q.o.map(o => String(o).trim().toLowerCase())).size !== q.o.length) err(a + '.o has duplicate options')
      const c = q.o.slice(0, k).reduce((s, o) => s + String(o).length, 0) / k, w = q.o.slice(k).map(o => String(o).length)
      if (c >= Math.max(...w)) longest++
      ratio += c / (w.reduce((s, x) => s + x, 0) / w.length); nq++
    }
    if (!str(q.e, 40)) err(a + '.e (why correct) short or missing')
    const wn = (Array.isArray(q.o) ? q.o.length : want) - k
    if (!Array.isArray(q.w) || q.w.length !== wn) err(`${a}.w must have ${wn} entries, one per wrong option`)
    else q.w.forEach((w, j) => { if (!str(w, 30)) err(`${a}.w[${j}] short or missing`) })
    if (q.m != null && !str(q.m, 80)) warn(a + '.m is present but under 80 characters')
    if (q.a != null && !str(q.a, 20)) warn(a + '.a is present but under 20 characters')
    if (/\b(all|none) of the above\b/i.test((q.o || []).join(' '))) warn(a + ' uses "all/none of the above"')
    const n = norm(q.q)
    if (bank.has(n)) err(a + ' duplicates a study-bank question')
    if (seen.has(n)) err(a + ' duplicates ' + seen.get(n)); else seen.set(n, a)
  })
  total += f.Q.length; multiTotal += multi
  const share = f.Q.length ? 100 * multi / f.Q.length : 0
  if (multiAllowed && (share < 10 || share > 30)) warn(`${at}: ${multi} multiple-select questions (${share.toFixed(0)}%); aim for 15-25%`)
  D.forEach(d => { const n = per[d.id] || 0, s = f.Q.length ? 100 * n / f.Q.length : 0; if (Math.abs(s - d.weight) > 8) warn(`${at}: domain ${d.id} has ${n} questions (${s.toFixed(0)}%) but the exam weight is ${d.weight}%`) })
  perForm.push(`${f.id || fi}:${f.Q.length}`)
})
if (nq) { const pct = 100 * longest / nq, r = ratio / nq; if (pct > 40 || r > 1.2) warn(`answer-length tell: the correct option is the longest in ${pct.toFixed(0)}% of questions and averages ${r.toFixed(2)}x the wrong options' length (aim for 35% or less and 0.9-1.1x)`) }

// Acronyms with no glossary entry in the track.
const text = X.forms.flatMap(f => (f.Q || []).flatMap(q => [q.q, ...(q.o || []), q.e, ...(q.w || []), q.m || '', q.a || ''])).join(' ')
const seenAc = new Set([...text.matchAll(/(?<![\w-])([A-Z][A-Z0-9]{1,6})(?![\w-])/g)].map(x => x[1]))
const ignore = new Set(['A','I','II','III','IV','OK','ID','AM','PM','US','UK','EU','HTML','CSS','JSON','URL','PC','HD','TV','CPU','RAM','XS','XL','XXL','ETC','FAQ','NOTE','SELECT','FROM','WHERE','AND','OR','NOT','AS','BY','ON','INTO','SET','VALUES','INSERT','UPDATE','DELETE','MERGE','CREATE','ALTER','DROP','TABLE','VIEW','TEMP','REPLACE','USING','WHEN','MATCHED','THEN','ORDER','DESC','ASC','OVER','MAX','MIN','SUM','COUNT','GRANT','DENY','WITH','JOIN','LEFT','INNER','NULL','TRUE','FALSE','LIMIT','GROUP','HAVING','COPY','LIKE','IN','IS','IF','END','CASE','ELSE','DISTINCT','UNION','ALL','TOP','REF','CTE','SQL','UI','BI','DNS','EC2','GB','MB','KB','TB','PB','HTTP','HTTPS','IP','S3','TCP','UDP','SSH','TLS','SSL','VPC','AZ','ARN','IAM','AWS','GCP','URI','ID','UTC','PDF','MD5','GPU','CPU','JVM','ETL','ELT','CI','CD','UUID','SSN','PII','OS','VM','API','SDK','CLI','AFTER','CASCADE','CHANGES','ILIKE','INTEGER','MEDIAN','MINHASH','MINUS','NONE','OPTION','PARQUET','PREFIX','REVOKE','RLIKE','STALE','STARTS','SWAP','VECTOR','WITHIN','BEFORE','AT','OFFSET','STATEMENT','RETENTION','ACCOUNT','REGION','CLUSTERING','SECURE','AUTO','GEN','INT','SMALLINT','DOUBLE','DECIMAL','TEXT','BINARY','TIME','TIMEZONE','GEOGRAPHY','GEOMETRY','MAP','EXCEPT','INTERSECT','EXISTS','ANY','SOME','BOTH','TRAILING','LEADING','ONLY','FIRST','LAST','NULLS','OUTER','RIGHT','FULL','CROSS','NATURAL','USING','WINDOW','ROLLUP','CUBE','GROUPING','SETS','FETCH','NEXT','ROW','ROWS','TEMPORARY','VOLATILE','MATERIALIZED','RECURSIVE','ALWAYS','NEVER','DEFERRED','IMMEDIATE','INITIALLY','ON_ERROR','UNLOAD','PUT','GET','YAML','CSV','JSON','XML','AVRO','ORC','YEAR','MONTH','DAY','QUARTER','API','CLI','SDK','YAML','JSON','CSV','ID','URL','CACHE','REFRESH','VARCHAR','VARIANT','NUMBER','FLOAT','DATE','TIMESTAMP','BOOLEAN','ARRAY','OBJECT','STRING','INT','BIGINT','SHOW','USE','ROLE','USER','SCHEMA','DATABASE','WAREHOUSE','STAGE','PIPE','TASK','STREAM','CLONE','UNDROP','EXECUTE','CALL','BEGIN','COMMIT','ROLLBACK','PUT','GET','LIST','REMOVE','DESCRIBE','OPTIMIZE','VACUUM','ZORDER','RESTORE','ANALYZE','EXPLAIN','APPLY','ADD','MODIFY','RENAME','TO','FOR','EACH','ROW','ROWS','BETWEEN','UNBOUNDED','PRECEDING','FOLLOWING','CURRENT','RANGE','PARTITION','CLUSTER','LAG','LEAD','RANK','ROUND','CAST','TRY','CATCH','RETURN','RETURNS','LANGUAGE','HANDLER','RUNTIME','VERSION','PACKAGES','IMPORTS','TARGET','SOURCE','MATERIALIZED','TRANSIENT','TEMPORARY','EXTERNAL','ICEBERG','HYBRID','DYNAMIC','SECURE','PUBLIC','SYSADMIN','ACCOUNTADMIN','SECURITYADMIN','USERADMIN','ORGADMIN','READ','WRITE','TRUNCATE','UNSET','ENABLE','DISABLE','SUSPEND','RESUME','START','STOP','ABORT','CONTINUE','SKIP','FILE','FORMAT','TYPE','SIZE','NAME','VALUE','KEY','MODE','LEVEL','SCOPE','OWNER','OWNERSHIP','PRIVILEGES','FUTURE','MANAGED','ACCESS','POLICY','MASKING','TAG','TAGS','COMMENT','EXISTS','UNIQUE','PRIMARY','FOREIGN','CHECK','DEFAULT','IDENTITY','AUTOINCREMENT','SEQUENCE','SAMPLE','FLATTEN','LATERAL','PIVOT','UNPIVOT','QUALIFY','WINDOW','MATCH','RECOGNIZE','CONNECT','PRIOR','UNLOAD','FILES','PATTERN','PURGE','FORCE','ON_ERROR','VALIDATION_MODE','SIZE_LIMIT','MATCH_BY_COLUMN_NAME','AUTO_INGEST','AUTO_SUSPEND','AUTO_RESUME','MIN_CLUSTER_COUNT','MAX_CLUSTER_COUNT','SCALING_POLICY','STANDARD','ECONOMY','TARGET_LAG','DOWNSTREAM','INITIALIZE','ON_CREATE','ON_SCHEDULE','WAREHOUSE_SIZE','XSMALL','SMALL','MEDIUM','LARGE','XLARGE','XXLARGE'])
const patterns = (T.termPatterns || []).map(p => new RegExp('^(?:' + p[0] + ')$'))
const missing = [...seenAc].filter(a => !G[a] && !ignore.has(a) && !patterns.some(r => r.test(a)) && !Object.keys(G).some(k => new RegExp('(^|\\s)' + a + '(\\s|$)').test(k)))
if (missing.length) warn('acronyms in the exam text with no glossary entry in the track: ' + missing.sort().join(', '))

summary = `${X.forms.length} form(s) [${perForm.join(', ')}], ${total} questions, ${multiTotal} multiple-select, ${PR.length} practice links`
report()
