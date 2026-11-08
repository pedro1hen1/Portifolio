import { test } from 'node:test'
import assert from 'node:assert/strict'
import { forbiddenPaths } from './check-production-tree.mjs'

test('bloqueia documentação interna e evidências, preservando arquivos da aplicação', () => {
  const files = ['AGENTS.md', 'SPEC.md', 'CLAUDE.md', '.github/instructions/frontend.instructions.md', 'docs/adr.md', '.agents/skills/example/SKILL.md', 'screenshots/old.png', 'review/video.webm', 'src/App.tsx', 'public/images/example.png', 'README.md']
  assert.deepEqual(forbiddenPaths(files), files.slice(0, 8))
})
