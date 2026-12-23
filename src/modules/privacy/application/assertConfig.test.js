import { test } from 'node:test'
import assert from 'node:assert/strict'
import { assertConfig } from './assertConfig.js'

function stats(overrides = {}) {
  return {
    year: 2026,
    data_through: '2026-06-30',
    daily: { start: '2026-01-01', counts: [] },
    words: [{ word: 'amor', count: 3 }],
    emojis: [{ emoji: '❤', count: 2 }],
    ...overrides,
  }
}

function config(overrides = {}) {
  return {
    year: 2026,
    unlock_date: '2026-12-25',
    expire_date: '2026-12-31',
    closing_text: 'gracias',
    names: { yo: 'Leo', tu: 'Ana' },
    first_message: firstMessage(),
    scenes: [{ type: 'quote', date: '2026-02-01', text: 'te quiero', from: 'yo' }],
    words_show: ['amor'],
    emojis_show: ['❤'],
    exclude: ['secreto', '2026-05-05'],
    day_notes: { '2026-03-15': 'nota' },
    ...overrides,
  }
}

const firstMessage = (text = 'hola Leo') => ({ messages: [{ from: 'yo', text, time: '9:00' }] })

function problemsOf(cfg, st = stats()) {
  try {
    assertConfig(cfg, st)
    return null
  } catch (error) {
    return error.message
  }
}

const moment = (overrides = {}) => ({ type: 'moment', date: '2026-03-15', title: 'Un dia', caption: 'Fue bonito', photos: ['a.jpg'], ...overrides })
const pick = (overrides = {}) => ({ type: 'pick', headline: 'Elige', sub: 'una', cards: [{ date: '2026-02-01', text: 'uno', from: 'yo' }], ...overrides })
const mosaic = (overrides = {}) => ({ type: 'mosaic', headline: 'Todo', sub: 'el año', ...overrides })
const playful = (overrides = {}) => ({ headline: 'h', emojis: ['❤'], lines: [{ date: '2026-02-01', text: 'x', from: 'tu' }], ...overrides })

test('accepts a clean config with every scene type and playful', () => {
  assert.equal(problemsOf(config({ scenes: [moment(), pick(), mosaic(), { type: 'quote', date: '2026-02-01', text: 'q', from: 'tu' }], playful: playful() })), null)
})

test('rejects a year that does not match the chat', () => {
  assert.match(problemsOf(config({ year: 2025 })), /does not match the chat year/)
})

test('rejects unlock after expire', () => {
  assert.match(problemsOf(config({ unlock_date: '2027-01-01' })), /unlock_date is after expire_date/)
})

test('rejects an empty scenes list', () => {
  assert.match(problemsOf(config({ scenes: [] })), /scenes is empty/)
})

test('rejects a first_message without messages', () => {
  assert.match(problemsOf(config({ first_message: {} })), /first_message.messages is required/)
  assert.match(problemsOf(config({ first_message: { messages: [] } })), /first_message.messages is required/)
})

test('reports a missing first_message without throwing a TypeError', () => {
  assert.match(problemsOf(config({ first_message: undefined })), /first_message.messages is required/)
})

test('rejects missing names', () => {
  assert.match(problemsOf(config({ names: undefined })), /names.yo and names.tu are required/)
  assert.match(problemsOf(config({ names: { yo: 'Leo' } })), /names.yo and names.tu are required/)
  assert.match(problemsOf(config({ names: { tu: 'Ana' } })), /names.yo and names.tu are required/)
})

test('rejects identifiers and excluded keywords in names', () => {
  assert.match(problemsOf(config({ names: { yo: 'a@b.com', tu: 'Ana' } })), /email/)
  assert.match(problemsOf(config({ names: { yo: 'Leo', tu: 'un secreto' } })), /excluded keyword/)
})

test('rejects identifiers and excluded keywords in month notes', () => {
  assert.match(problemsOf(config({ month_notes: { '2026-10': 'a@b.com' } })), /email/)
  assert.match(problemsOf(config({ month_notes: { '2026-10': 'un secreto' } })), /excluded keyword/)
})

test('accepts clean month notes and audio messages without text', () => {
  assert.equal(problemsOf(config({ month_notes: { '2026-10': 'Nos separó una ciudad.' }, first_message: { messages: [{ from: 'yo', kind: 'audio', time: '0:05' }] } })), null)
})

test('rejects an empty words_show', () => {
  assert.match(problemsOf(config({ words_show: [] })), /words_show needs at least one word/)
})

test('rejects words_show not in the computed words', () => {
  assert.match(problemsOf(config({ words_show: ['inventada'] })), /words_show "inventada"/)
})

test('rejects emojis_show not in the computed emojis', () => {
  assert.match(problemsOf(config({ emojis_show: ['🔥'] })), /emoji 🔥/)
})

test('rejects playful emojis not in the computed emojis', () => {
  assert.match(problemsOf(config({ playful: playful({ emojis: ['🔥'] }) })), /emoji 🔥/)
})

test('rejects day_notes outside the data', () => {
  assert.match(problemsOf(config({ day_notes: { '2026-12-01': 'x' } })), /outside the data/)
  assert.match(problemsOf(config({ day_notes: { '2025-12-31': 'x' } })), /outside the data/)
})

test('rejects identifiers in a quote scene text', () => {
  const scenes = (text) => [{ type: 'quote', date: '2026-02-01', text, from: 'yo' }]
  assert.match(problemsOf(config({ scenes: scenes('llama 600 123 456') })), /phone/)
  assert.match(problemsOf(config({ scenes: scenes('a@b.com') })), /email/)
  assert.match(problemsOf(config({ scenes: scenes('https://x.com') })), /url/)
})

test('rejects an excluded keyword in a quote scene text', () => {
  assert.match(problemsOf(config({ scenes: [{ type: 'quote', date: '2026-02-01', text: 'un Secreto', from: 'yo' }] })), /excluded keyword/)
})

test('rejects an excluded keyword in a moment title', () => {
  assert.match(problemsOf(config({ scenes: [moment({ title: 'el secreto' })] })), /excluded keyword/)
})

test('rejects an excluded keyword in a moment caption', () => {
  assert.match(problemsOf(config({ scenes: [moment({ caption: 'el secreto' })] })), /excluded keyword/)
})

test('rejects identifiers in a moment quote', () => {
  assert.match(problemsOf(config({ scenes: [moment({ quote: { date: '2026-02-01', text: 'a@b.com', from: 'yo' } })] })), /email/)
})

test('rejects an excluded keyword in a pick headline, sub and card', () => {
  assert.match(problemsOf(config({ scenes: [pick({ headline: 'secreto' })] })), /excluded keyword/)
  assert.match(problemsOf(config({ scenes: [pick({ sub: 'secreto' })] })), /excluded keyword/)
  assert.match(problemsOf(config({ scenes: [pick({ cards: [{ date: '2026-02-01', text: 'secreto', from: 'yo' }] })] })), /excluded keyword/)
})

test('rejects identifiers in a pick headline, sub and card', () => {
  assert.match(problemsOf(config({ scenes: [pick({ headline: 'a@b.com' })] })), /email/)
  assert.match(problemsOf(config({ scenes: [pick({ sub: 'https://x.com' })] })), /url/)
  assert.match(problemsOf(config({ scenes: [pick({ cards: [{ date: '2026-02-01', text: '600 123 456', from: 'yo' }] })] })), /phone/)
})

test('rejects identifiers and excluded keywords in a mosaic headline and sub', () => {
  assert.match(problemsOf(config({ scenes: [mosaic({ headline: 'a@b.com' })] })), /email/)
  assert.match(problemsOf(config({ scenes: [mosaic({ sub: 'secreto' })] })), /excluded keyword/)
})

test('rejects identifiers and excluded keywords in first message texts', () => {
  assert.match(problemsOf(config({ first_message: firstMessage('a@b.com') })), /email/)
  assert.match(problemsOf(config({ first_message: firstMessage('un secreto') })), /excluded keyword/)
})

test('rejects identifiers and excluded keywords in closing lines', () => {
  assert.match(problemsOf(config({ closing_lines: ['bien', 'a@b.com'] })), /email/)
  assert.match(problemsOf(config({ closing_lines: ['un secreto'] })), /excluded keyword/)
})

test('rejects identifiers and excluded keywords in the signature', () => {
  assert.match(problemsOf(config({ signature: 'a@b.com' })), /email/)
  assert.match(problemsOf(config({ signature: 'un secreto' })), /excluded keyword/)
})

test('accepts a config without closing lines or signature', () => {
  assert.equal(problemsOf(config({ closing_lines: undefined, signature: undefined })), null)
})

test('rejects identifiers and excluded keywords in a day note', () => {
  assert.match(problemsOf(config({ day_notes: { '2026-03-15': 'llama 600 123 456' } })), /phone/)
  assert.match(problemsOf(config({ day_notes: { '2026-03-15': 'el secreto' } })), /excluded keyword/)
})

test('rejects identifiers and excluded keywords in the closing text', () => {
  assert.match(problemsOf(config({ closing_text: 'escribe a a@b.com' })), /email/)
  assert.match(problemsOf(config({ closing_text: 'un secreto' })), /excluded keyword/)
})

test('rejects identifiers and excluded keywords in the playful headline', () => {
  assert.match(problemsOf(config({ playful: playful({ headline: 'a@b.com' }) })), /email/)
  assert.match(problemsOf(config({ playful: playful({ headline: 'un secreto' }) })), /excluded keyword/)
})

test('rejects identifiers and excluded keywords in playful lines', () => {
  const lines = (text) => [{ date: '2026-02-01', text, from: 'yo' }]
  assert.match(problemsOf(config({ playful: playful({ lines: lines('a@b.com') }) })), /email/)
  assert.match(problemsOf(config({ playful: playful({ lines: lines('un secreto') }) })), /excluded keyword/)
})

test('rejects a quote scene on an excluded date', () => {
  assert.match(problemsOf(config({ scenes: [{ type: 'quote', date: '2026-05-05', text: 'hola', from: 'yo' }] })), /excluded date/)
})

test('rejects a moment on an excluded date', () => {
  assert.match(problemsOf(config({ scenes: [moment({ date: '2026-05-05' })] })), /excluded date/)
})

test('rejects a moment quote on an excluded date', () => {
  assert.match(problemsOf(config({ scenes: [moment({ quote: { date: '2026-05-05', text: 'hola', from: 'yo' } })] })), /excluded date/)
})

test('rejects a pick card on an excluded date', () => {
  assert.match(problemsOf(config({ scenes: [pick({ cards: [{ date: '2026-05-05', text: 'hola', from: 'yo' }] })] })), /excluded date/)
})

test('rejects a playful line on an excluded date', () => {
  assert.match(problemsOf(config({ playful: playful({ lines: [{ date: '2026-05-05', text: 'x', from: 'yo' }] }) })), /excluded date/)
})

test('rejects dates that are not YYYY-MM-DD in scenes, cards and playful lines', () => {
  assert.match(problemsOf(config({ scenes: [moment({ date: '15/03/2026' })] })), /not a YYYY-MM-DD date/)
  assert.match(problemsOf(config({ scenes: [{ type: 'quote', date: '2026-3-1', text: 'x', from: 'yo' }] })), /not a YYYY-MM-DD date/)
  assert.match(problemsOf(config({ scenes: [pick({ cards: [{ date: 'ayer', text: 'x', from: 'yo' }] })] })), /not a YYYY-MM-DD date/)
  assert.match(problemsOf(config({ playful: playful({ lines: [{ date: 'ayer', text: 'x', from: 'yo' }] }) })), /not a YYYY-MM-DD date/)
})

test('rejects a playful block missing headline, emojis or lines', () => {
  assert.match(problemsOf(config({ playful: playful({ headline: undefined }) })), /playful needs headline, emojis and lines/)
  assert.match(problemsOf(config({ playful: playful({ emojis: undefined }) })), /playful needs headline, emojis and lines/)
  assert.match(problemsOf(config({ playful: playful({ lines: undefined }) })), /playful needs headline, emojis and lines/)
})

test('rejects stats that carry a per-person key', () => {
  assert.match(problemsOf(config(), stats({ nested: { speakers: [] } })), /per-person key "speakers"/)
})

test('rejects every per-person key in the stats', () => {
  for (const key of ['who', 'sender', 'author', 'speaker', 'speakers']) {
    assert.match(problemsOf(config(), stats({ [key]: 1 })), new RegExp(`per-person key "${key}"`))
  }
})

test('the error lists every problem', () => {
  const message = problemsOf(config({ year: 2025, words_show: ['inventada'], emojis_show: ['🔥'], scenes: [], first_message: {} }))
  assert.match(message, /does not match/)
  assert.match(message, /scenes is empty/)
  assert.match(message, /first_message.messages is required/)
  assert.match(message, /words_show/)
  assert.match(message, /emoji/)
})

test('accepts configured terms that appear in the chat', () => {
  const terms = [{ match: 'mi amor', label: 'mi amor' }]
  assertConfig(config({ terms_show: terms }), stats({ terms: [{ label: 'mi amor', count: 4 }] }))
})

test('rejects a term that never appears in the chat', () => {
  const terms = [{ match: 'mi cielo', label: 'mi cielo' }]
  assert.throws(() => assertConfig(config({ terms_show: terms }), stats({ terms: [{ label: 'mi cielo', count: 0 }] })), /mi cielo/)
})

test('rejects a term without a match or label', () => {
  assert.throws(() => assertConfig(config({ terms_show: [{ match: 'mi amor' }] }), stats()), /match and label/)
})

test('rejects a term label with an excluded keyword', () => {
  const terms = [{ match: 'mi secreto', label: 'mi secreto' }]
  assert.throws(() => assertConfig(config({ terms_show: terms }), stats({ terms: [{ label: 'mi secreto', count: 2 }] })), /excluded keyword/)
})

const waitingConfig = (patch = {}) => ({
  date: '2026-12-24',
  scenes: Array.from({ length: 4 }, () => ({ icon: 'i', kicker: 'k', title: 't', clue: 'una pista', game: { type: 'catch', intro: 'toca', rule: 'r', win: 'w', lose: 'l', goal: 1, emojis: ['e', 'f'], seconds: 5 }, ...patch })),
})
const huntConfig = (patch = {}) => ({
  title: 't', intro: 'i', prize_title: 'p', prize_signature: 's', found_label: 'f',
  items: [{ id: 'a', tier: 'easy', emoji: 'e', line: 'l', hint: 'h', spot: { slide: 'cover', gesture: 'tap', at: { left: '1%' } }, ...patch }],
})

test('accepts a valid waiting room and hunt', () => {
  assert.equal(problemsOf(config({ waiting: waitingConfig(), hunt: huntConfig() })), null)
})

test('rejects an identifier or excluded keyword inside waiting and hunt texts', () => {
  assert.match(problemsOf(config({ waiting: waitingConfig({ clue: 'escríbeme a ana@correo.com' }) })), /ana@correo.com/)
  assert.match(problemsOf(config({ waiting: waitingConfig({ clue: 'es un secreto' }) })), /excluded keyword/)
  assert.match(problemsOf(config({ hunt: huntConfig({ hint: 'es un secreto' }) })), /excluded keyword/)
  assert.match(problemsOf(config({ hunt: huntConfig({ line: 'llama al 3001234567' }) })), /3001234567/)
})

test('reports waiting and hunt structure problems', () => {
  assert.match(problemsOf(config({ waiting: { ...waitingConfig(), date: '2026-12-25' } })), /before unlock_date/)
  assert.match(problemsOf(config({ hunt: huntConfig({ spot: { slide: 'every-day', gesture: 'cell', date: '2026-12-01' } }) })), /outside the data/)
})
