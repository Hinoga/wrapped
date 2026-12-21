import { test } from 'node:test'
import assert from 'node:assert/strict'
import { formatReview } from './formatReview.js'

const input = (overrides = {}) => ({
  config: {
    names: { yo: 'Leo', tu: 'Ana' },
    first_message: { messages: [{ from: 'yo', kind: 'audio', text: '', time: '0:05' }, { from: 'tu', kind: 'text', text: 'hola Leo', time: '0:13' }] },
    closing_lines: ['linea uno'],
    signature: 'Leo',
    scenes: [
      { type: 'quote', date: '2026-01-01', text: 'frase uno', from: 'yo' },
      { type: 'moment', date: '2026-01-02', title: 'Titulo', caption: 'Leyenda', photos: ['a.jpg', 'b.jpg'] },
    ],
    playful: { headline: 'h', emojis: [], lines: [{ date: '2026-01-03', text: 'guiño', from: 'tu' }] },
    closing_text: 'fin',
  },
  published: { totals: { messages: 6 }, data_through: '2026-01-03', words: [{ word: 'cariño', count: 3 }], emojis: [{ emoji: '❤', count: 2 }] },
  report: { lines: 10, unparsed: 1, system: 2 },
  topicWarnings: [],
  ...overrides,
})

test('summarises parse report, totals, words and emojis', () => {
  const text = formatReview(input())
  assert.match(text, /Chat lines 10, unparsed 1, system 2/)
  assert.match(text, /Messages 6 through 2026-01-03/)
  assert.match(text, /Words shown: cariño\(3\)/)
  assert.match(text, /Emojis shown: ❤\(2\)/)
})

test('lists the first message, every scene with its texts and photos, playful lines and closing', () => {
  const text = formatReview(input())
  assert.match(text, /First messages: yo: audio \/ tu: hola Leo/)
  assert.match(text, /quote\n\s+frase uno/)
  assert.match(text, /moment \[a\.jpg, b\.jpg\]\n\s+Titulo\n\s+Leyenda/)
  assert.match(text, /2026-01-03 tu: guiño/)
  assert.match(text, /Closing: fin \/ linea uno \/ Leo/)
})

test('reports no sensitive topics when there are no warnings', () => {
  assert.match(formatReview(input()), /No sensitive topics touched/)
})

test('lists topic warnings with a text excerpt of at most 80 characters', () => {
  const text = formatReview(input({ topicWarnings: [{ topics: ['dinero', 'salud'], text: 'x'.repeat(100) }] }))
  assert.match(text, /Sensitive topics touched/)
  assert.ok(text.includes(`[dinero, salud] ${'x'.repeat(80)}\n`) || text.endsWith(`[dinero, salud] ${'x'.repeat(80)}`))
  assert.ok(!text.includes('x'.repeat(81)))
})

test('works without a playful block', () => {
  const base = input()
  assert.match(formatReview({ ...base, config: { ...base.config, playful: null } }), /Playful lines:/)
})
