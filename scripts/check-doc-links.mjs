import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { pathToFileURL } from 'node:url'

function withoutFences(text) {
  let fence = null
  return text.split('\n').map(line => {
    const marker = line.trimStart().match(/^(`{3,}|~{3,})/)?.[1]
    if (marker && !fence) { fence = marker[0]; return '' }
    if (marker?.[0] === fence) { fence = null; return '' }
    return fence ? '' : line
  }).join('\n')
}

function anchors(text) {
  const found = new Set()
  const counts = new Map()
  for (const line of withoutFences(text).split('\n')) {
    const heading = line.match(/^#{1,6}\s+(.+?)\s*#*$/)?.[1]
    if (!heading) continue
    const base = heading.toLowerCase().replace(/[^\p{L}\p{N}_\-\s]/gu, '').replace(/\s/g, '-')
    const count = counts.get(base) ?? 0
    found.add(count ? `${base}-${count}` : base)
    counts.set(base, count + 1)
  }
  for (const match of text.matchAll(/\bid=["']([^"']+)["']/g)) found.add(match[1])
  return found
}

export function inspectLink(root, source, target) {
  if (/^[a-z][a-z\d+.-]*:/i.test(target) && !/^[a-z]:[/\\]/i.test(target)) return { status: 'external', target }
  const [file, rawAnchor] = target.split('#')
  const resolved = file ? path.resolve(path.dirname(path.resolve(root, source)), decodeURIComponent(file.split('?')[0])) : path.resolve(root, source)
  const relative = path.relative(root, resolved)
  if (relative.startsWith(`..${path.sep}`) || path.isAbsolute(relative)) return { status: 'local-evidence', target, available: fs.existsSync(resolved) }
  if (!fs.existsSync(resolved)) return { status: 'missing', target }
  if (rawAnchor && resolved.endsWith('.md') && !anchors(fs.readFileSync(resolved, 'utf8')).has(decodeURIComponent(rawAnchor))) return { status: 'missing-anchor', target }
  return { status: 'ok', target }
}

export function auditDocs(root) {
  const files = execFileSync('git', ['-c', 'core.quotepath=false', 'ls-files', '--cached', '--others', '--exclude-standard'], { cwd: root, encoding: 'utf8' }).trim().split(/\r?\n/)
  const results = []
  for (const source of [...new Set(files)].filter(file => file.endsWith('.md') && fs.existsSync(path.join(root, file)))) {
    const content = withoutFences(fs.readFileSync(path.join(root, source), 'utf8'))
    for (const match of content.matchAll(/!?\[[^\]\n]*\]\((?:<([^>]+)>|([^\s)]+))(?:\s+["'][^\n]*?["'])?\)|^\s*\[[^\]]+\]:\s*(?:<([^>]+)>|(\S+))/gm)) {
      const target = match[1] ?? match[2] ?? match[3] ?? match[4]
      const line = content.slice(0, match.index).split('\n').length
      try { results.push({ source, line, ...inspectLink(root, source, target) }) }
      catch (error) { results.push({ source, line, status: 'invalid', target, error: error.message }) }
    }
  }
  return results
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  const results = auditDocs(process.cwd())
  const broken = results.filter(result => ['missing', 'missing-anchor', 'invalid'].includes(result.status))
  const counts = results.reduce((total, result) => ({ ...total, [result.status]: (total[result.status] ?? 0) + 1 }), {})
  if (process.argv.includes('--json')) console.log(JSON.stringify({ counts, broken, localEvidence: results.filter(result => result.status === 'local-evidence') }, null, 2))
  else {
    for (const result of broken) console.log(`${result.source}:${result.line} ${result.status}: ${result.target}`)
    console.log(JSON.stringify(counts))
    console.log('Remote URLs are not fetched. Local evidence outside Git is reported separately.')
  }
  process.exitCode = broken.length ? 1 : 0
}
