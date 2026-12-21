import { test } from 'node:test'
import assert from 'node:assert/strict'
import { buildReview } from './buildReview.js'
import { createInMemoryFileSystem } from '../infrastructure/createInMemoryFileSystem.js'

const paths = { chat: 'chat.txt', config: 'config.json' }

const CHAT = [
  '[1/01/26, 08:00:00] Ana: buenos días cariño playa',
  '[1/01/26, 09:00:00] Leo: te amo mucho cariño playa',
  '[2/01/26, 21:00:00] Leo: vamos a la playa cariño',
].join('\n')

function review(config) {
  const base = {
    year: 2026,
    unlock_date: '2026-12-25',
    expire_date: '2026-12-31',
    exclude: [],
    closing_text: 'fin',
    names: { yo: 'Leo', tu: 'Ana' },
    first_message: { messages: [{ from: 'yo', text: 'hola', time: '9:00' }, { from: 'tu', kind: 'audio', time: '9:01' }] },
    closing_lines: [],
    signature: '',
    scenes: [{ type: 'quote', date: '2026-01-01', text: 'frase tranquila', from: 'yo' }],
    words_show: ['cariño'],
    emojis_show: [],
    ...config,
  }
  return buildReview(createInMemoryFileSystem({ [paths.chat]: CHAT, [paths.config]: JSON.stringify(base) }), paths)
}

test('renders the scenes and first message from the config', () => {
  const text = review()
  assert.match(text, /First messages: yo: hola \/ tu: audio/)
  assert.match(text, /frase tranquila/)
  assert.match(text, /Messages 3 through 2026-01-02/)
})

test('reports no sensitive topics for neutral texts', () => {
  assert.match(review(), /No sensitive topics touched/)
})

test('flags sensitive topics in scene texts and playful lines', () => {
  const text = review({
    scenes: [{ type: 'quote', date: '2026-01-01', text: 'el médico dijo que mi salud', from: 'yo' }],
    playful: { headline: 'h', emojis: [], lines: [{ date: '2026-01-02', text: 'hablamos de dinero y deudas', from: 'tu' }] },
  })
  assert.match(text, /Sensitive topics touched/)
  assert.match(text, /\] el médico dijo/)
  assert.match(text, /\] hablamos de dinero/)
})

test('rejects a config that fails the privacy check', () => {
  assert.throws(() => review({ scenes: [] }), /Config rejected/)
})
