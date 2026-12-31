// Writes docs/learning-exam-review.md: every practice exam form of every track, with the correct option(s) marked.
// Usage: node scripts/export-exam-questions.mjs
import fs from 'fs'
import vm from 'vm'
import path from 'path'

const dir = 'public/learning/exams'
const out = 'docs/learning-exam-review.md'
const files = fs.readdirSync(dir).filter(f => /-exam\.js$/.test(f)).sort()
const lines = ['# Practice exam forms for review', '', `Generated ${new Date().toISOString().slice(0, 10)} by scripts/export-exam-questions.mjs. Each track has fixed full-length forms that never appear in the study path. The correct option(s) carry a check mark; "(Choose two.)" items have two. Send corrections as "<track> form <A/B> Q<n>: ...".`, '']
let tracks = 0, total = 0, multi = 0
const toc = []
for (const f of files) {
  const id = f.replace(/-exam\.js$/, '')
  const ctx = { window: {} }
  vm.runInNewContext(fs.readFileSync(path.join(dir, f), 'utf8'), ctx)
  const X = ctx.window.TRACK_EXAM
  let T = null
  try { const html = fs.readFileSync(`public/learning/${id}.html`, 'utf8'); const m = /<script>\s*window\.TRACK\s*=\s*([\s\S]*?)<\/script>/.exec(html); const c = { window: {} }; vm.runInNewContext('window.TRACK=' + m[1], c); T = c.window.TRACK } catch (e) {}
  const DI = {}; (T ? T.domains : []).forEach(d => { DI[d.id] = d })
  const title = T ? T.title : id
  tracks++
  const n = X.forms.reduce((s, fm) => s + fm.Q.length, 0)
  toc.push(`| ${title} | ${X.forms.map(fm => `${fm.id}: ${fm.Q.length}`).join(', ')} | ${X.count} questions, ${X.minutes} min |`)
  lines.push(`## ${title}`, '', `**Forms:** ${X.forms.length} · **Per form:** ${X.count} questions in ${X.minutes} minutes · **Multiple-select:** ${X.multi === false ? 'none (single answer only)' : 'yes, scored all-or-nothing'}`, '')
  if ((X.practice || []).length) { lines.push('**Official practice tests linked from the Mock exam tab:**'); X.practice.forEach(r => lines.push(`- ${r.t} (${r.free ? 'free' : 'paid'}): ${r.u}${r.n ? ' — ' + r.n : ''}`)); lines.push('') }
  for (const fm of X.forms) {
    lines.push(`### ${fm.title || 'Form ' + fm.id}`, '')
    fm.Q.forEach((q, i) => {
      const k = q.k || 1; total++; if (k > 1) multi++
      lines.push(`**${fm.id}-${i + 1}.** [${DI[q.d] ? DI[q.d].name : q.d}] ${q.q}`)
      q.o.forEach((o, j) => lines.push(`- ${j < k ? '✅ ' : ''}${o}`))
      lines.push(`  - Why: ${q.e}`, '')
    })
  }
}
lines.splice(4, 0, '| Track | Forms | Length |', '|---|---|---|', ...toc, '')
fs.writeFileSync(out, lines.join('\n') + '\n')
console.log(`${out}: ${tracks} tracks, ${total} questions (${multi} multiple-select), ${(fs.statSync(out).size / 1024).toFixed(0)} KB`)
