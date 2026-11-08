import { execFileSync } from 'node:child_process'
import { pathToFileURL } from 'node:url'
import path from 'node:path'

export function forbiddenPaths(files) {
  return files.filter(file => /(^|\/)(AGENTS\.md|SPEC\.md|CLAUDE\.md|GEMINI\.md)$/i.test(file) || /^(docs|\.agents|\.claude|\.codex|screenshots|review|\.github\/(agents|instructions))\//i.test(file))
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  try {
    const revision = process.argv[2] ?? 'HEAD'
    const files = execFileSync('git', ['ls-tree', '-r', '--name-only', '-z', revision]).toString('utf8').split('\0').filter(Boolean)
    const forbidden = forbiddenPaths(files)
    if (forbidden.length) {
      console.error('Arquivos internos ou de revisão na árvore:', forbidden.join('\n'))
      process.exitCode = 1
    } else console.log(`Árvore ${revision} validada: ${files.length} arquivos, sem arquivos proibidos.`)
  } catch (error) {
    console.error(`Não foi possível verificar a árvore: ${error.message}`)
    process.exitCode = 1
  }
}
