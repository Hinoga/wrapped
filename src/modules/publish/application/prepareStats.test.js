import { test } from 'node:test'
import assert from 'node:assert/strict'
import { prepareStats } from './prepareStats.js'
import { createInMemoryFileSystem } from '../infrastructure/createInMemoryFileSystem.js'

const paths = { chat: 'chat.txt', config: 'config.json' }

function config(overrides = {}) {
  return {
    year: 2026,
    unlock_date: '2026-12-25',
    expire_date: '2026-12-31',
    exclude: [],
    closing_text: 'fin',
    names: { yo: 'Leo', tu: 'Ana' },
    first_message: { messages: [{ from: 'yo', kind: 'audio', time: '9:00' }] },
    scenes: [{ type: 'quote', date: '2026-01-01', text: 'q', from: 'yo' }],
    words_show: ['cariño'],
    emojis_show: [],
    ...overrides,
  }
}

function headers(count, text = 'cariño playa', speaker = 'Anastasia') {
  return Array.from({ length: count }, (_, index) => `[1/01/26, 10:${String(index).padStart(2, '0')}:00] ${speaker}: ${text}`)
}

function run(lines, overrides) {
  const fileSystem = createInMemoryFileSystem({ [paths.chat]: lines.join('\n'), [paths.config]: JSON.stringify(config(overrides)) })
  return prepareStats(fileSystem, paths)
}

const garbage = (count) => Array.from({ length: count }, (_, index) => `basura ${index}`)

test('fails when more than 2 percent of lines are unparsed', () => {
  assert.throws(() => run([...garbage(3), ...headers(97)]), /Too many unparsed lines: 3/)
})

test('accepts 1 percent and exactly 2 percent unparsed lines', () => {
  assert.equal(run([...garbage(1), ...headers(99)]).report.unparsed, 1)
  assert.equal(run([...garbage(2), ...headers(98)]).report.unparsed, 2)
})

test('speaker display-name words never appear in the computed words', () => {
  const lines = [
    ...headers(5, 'cariño anastasia perez pérez playa', 'Anastasia Pérez'),
    ...headers(5, 'hola leonardo cariño', 'Leonardo').map((line) => line.replace('10:', '11:')),
  ]
  const { stats } = run(lines)
  const found = stats.words.map((entry) => entry.word)
  assert.ok(found.includes('cariño'))
  assert.ok(found.includes('playa'))
  for (const name of ['anastasia', 'perez', 'pérez', 'leonardo']) assert.ok(!found.includes(name), name)
})

test('mid-sentence capitalised names are removed but the lowercase word is kept', () => {
  const lines = [
    '[1/01/26, 10:00:00] Ana: vi a Dario ayer',
    '[1/01/26, 10:01:00] Ana: con Dario hoy',
    '[1/01/26, 10:02:00] Ana: dile a Dario cariño',
    '[1/01/26, 10:03:00] Ana: cariño playa',
  ]
  const found = run(lines).stats.words.map((entry) => entry.word)
  assert.ok(!found.includes('dario'))
  assert.ok(found.includes('playa'))
  assert.ok(found.includes('cariño'))
})
