import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { tmpdir } from 'node:os'
import { inspectLink } from './check-doc-links.mjs'

test('distinguishes local files, headings, missing targets and external evidence', () => {
  const directory = fs.mkdtempSync(path.join(tmpdir(), 'portfolio-doc-links-'))
  try {
    fs.writeFileSync(path.join(directory, 'guia com espaço.md'), '# Instalação\n## Testes\n## Testes\n')
    assert.equal(inspectLink(directory, 'README.md', 'guia%20com%20espa%C3%A7o.md#instalação').status, 'ok')
    assert.equal(inspectLink(directory, 'README.md', 'guia%20com%20espa%C3%A7o.md#testes-1').status, 'ok')
    assert.equal(inspectLink(directory, 'README.md', 'guia%20com%20espa%C3%A7o.md#inexistente').status, 'missing-anchor')
    assert.equal(inspectLink(directory, 'README.md', 'ausente.md').status, 'missing')
    assert.equal(inspectLink(directory, 'README.md', 'https://example.test/').status, 'external')
    assert.equal(inspectLink(directory, 'README.md', '../pacote-local/captura.png').status, 'local-evidence')
  } finally {
    assert.equal(path.dirname(directory), path.resolve(tmpdir()))
    fs.rmSync(directory, { recursive: true })
  }
})
