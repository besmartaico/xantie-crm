// Exports every certification track's question bank to one Markdown file for human review.
// Usage: node scripts/export-track-questions.mjs  (writes docs/learning-question-review.md)
import fs from 'node:fs'
import path from 'node:path'
import vm from 'node:vm'

const dir = 'public/learning'
const out = 'docs/learning-question-review.md'
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html') && !f.startsWith('_'))
const tracks = []
for (const f of files) {
  const html = fs.readFileSync(path.join(dir, f), 'utf8')
  const m = /<script>\s*window\.TRACK\s*=\s*([\s\S]*?)<\/script>/.exec(html)
  if (!m) continue
  const ctx = { window: {} }
  vm.runInNewContext('window.TRACK=' + m[1], ctx)
  tracks.push({ file: f, T: ctx.window.TRACK })
}
const strip = s => String(s || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
const order = ['Microsoft Fabric', 'Databricks', 'Snowflake', 'AWS']
tracks.sort((a, b) => order.indexOf(a.T.platform) - order.indexOf(b.T.platform) || a.T.title.localeCompare(b.T.title))

let md = `# Certification track questions for review\n\nGenerated ${new Date().toISOString().slice(0, 10)} from the track pages under public/learning. Each question lists its options with the correct one marked, then the one-line reason. The fuller explanations, wrong-answer notes, background and analogies live in the track pages themselves.\n\nTo request a change, note the track code and question number (for example "DP-700 Q12: the correct answer should be ...").\n\n`
md += '| Track | Questions | Domains | Glossary |\n|---|---|---|---|\n'
for (const { T } of tracks) md += `| ${T.title} | ${T.Q.length} | ${T.domains.length} | ${Object.keys(T.G || {}).length} |\n`
md += '\n'
for (const { T } of tracks) {
  const EX = T.exam || {}
  md += `\n---\n\n## ${T.title}\n\n`
  md += `**Exam:** ${EX.name || ''} (${EX.code || ''}) · ${EX.questions || '?'} questions · ${EX.minutes || '?'} minutes · passing ${EX.passing || '?'} · ${EX.cost || '?'}  \n**Official page:** ${EX.url || ''}\n\n`
  md += '**Domains and weights:** ' + T.domains.map(d => `${d.name} (${d.weight}%)`).join(' · ') + '\n\n'
  md += '**Free resources listed:**\n' + (T.resources || []).map(r => `- ${r.t}${r.free ? ' (free)' : ''}: ${r.u}`).join('\n') + '\n'
  let n = 0
  for (const d of T.domains) {
    const qs = T.Q.filter(q => q.d === d.id)
    md += `\n### ${d.name} (${d.weight}%, ${qs.length} questions)\n`
    for (const q of qs) {
      n++
      md += `\n**Q${n}.** ${strip(q.q)}\n\n`
      q.o.forEach((o, i) => { md += `- ${i === 0 ? '✅ ' : '◻ '}${strip(o)}\n` })
      md += `\n> ${strip(q.e)}\n`
    }
  }
}
fs.writeFileSync(out, md)
console.log(`${out}: ${tracks.length} tracks, ${tracks.reduce((a, t) => a + t.T.Q.length, 0)} questions, ${(md.length / 1024).toFixed(0)} KB`)
