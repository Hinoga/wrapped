import { test } from 'node:test'
import assert from 'node:assert/strict'
import { computeStats } from './computeStats.js'

function msg(date, hour, text, extra = {}) {
  return { date, hour, minute: 0, second: 0, speaker: 0, kind: 'text', text, ...extra }
}

const base = [
  msg('2025-12-31', 23, 'viejo'),
  msg('2026-01-01', 8, 'buenos días mi amor'),
  msg('2026-01-01', 9, 'te amo mucho'),
  msg('2026-01-01', 9, 'jajaja gracias'),
  msg('2026-01-02', 21, '¿vamos? ❤️'),
  msg('2026-01-02', 22, '', { kind: 'media', mediaType: 'image' }),
  msg('2026-01-02', 22, '', { kind: 'call' }),
  msg('2026-01-05', 10, 'hola'),
]

test('filters by year and reports totals', () => {
  const stats = computeStats(base, { year: 2026 })
  assert.equal(stats.year, 2026)
  assert.equal(stats.totals.messages, 7)
  assert.equal(stats.totals.text_messages, 5)
  assert.equal(stats.totals.non_text_messages, 2)
  assert.equal(stats.data_through, '2026-01-05')
  assert.equal(stats.days_elapsed, 5)
  assert.deepEqual(stats.first_message, { date: '2026-01-01', count_that_day: 3 })
})

test('daily has zeros for empty days and active_days counts non-empty ones', () => {
  const stats = computeStats(base, { year: 2026 })
  assert.deepEqual(stats.daily, { start: '2026-01-01', counts: [3, 3, 0, 0, 1] })
  assert.equal(stats.totals.active_days, 3)
})

test('longest streak is the longest run of active days', () => {
  const stats = computeStats(base, { year: 2026 })
  assert.deepEqual(stats.totals.longest_streak, { start: '2026-01-01', end: '2026-01-02', days: 2 })
})

test('per_month carries messages and days', () => {
  const stats = computeStats(base, { year: 2026 })
  assert.deepEqual(stats.per_month, [{ month: '2026-01', messages: 7, days: 5 }])
})

test('per_weekday starts on Monday', () => {
  const stats = computeStats(base, { year: 2026 })
  assert.equal(stats.per_weekday[3].messages, 3)
  assert.equal(stats.per_weekday[4].messages, 3)
  assert.equal(stats.per_weekday[0].messages, 1)
})

test('per_hour counts by hour', () => {
  const stats = computeStats(base, { year: 2026 })
  assert.equal(stats.per_hour.length, 24)
  assert.equal(stats.per_hour[9], 2)
  assert.equal(stats.per_hour[22], 2)
})

test('busiest days exclude excluded dates', () => {
  const stats = computeStats(base, { year: 2026, excludedDates: new Set(['2026-01-01']) })
  assert.equal(stats.busiest_days[0].date, '2026-01-02')
})

test('quiet days exclude the last day, zero days and excluded dates', () => {
  const stats = computeStats(base, { year: 2026, excludedDates: new Set(['2026-01-02']) })
  assert.deepEqual(stats.quiet_days.map((day) => day.date), ['2026-01-01'])
  assert.equal(stats.quiet_days[0].next_day_count, 3)
})

test('pauses over 24h are reported', () => {
  const stats = computeStats(base, { year: 2026 })
  assert.equal(stats.pauses.over_24h.length, 2)
  assert.equal(stats.pauses.over_24h[1].start, '2026-01-02')
  assert.equal(stats.pauses.over_24h[1].end, '2026-01-05')
})

test('words drop stopwords, urls and numbers', () => {
  const stats = computeStats(
    [msg('2026-01-01', 1, 'el cariño https://example.com/cariño 12345 cariño de la')],
    { year: 2026 },
  )
  assert.deepEqual(stats.words, [{ word: 'cariño', count: 2 }])
})

test('words normalise stretched letters', () => {
  const stats = computeStats([msg('2026-01-01', 1, 'amooor amor')], { year: 2026 })
  assert.deepEqual(stats.words, [{ word: 'amor', count: 2 }])
})

test('hidden words are removed and keep overrides hidden', () => {
  const messages = [msg('2026-01-01', 1, 'secreto cariño')]
  assert.deepEqual(computeStats(messages, { year: 2026, hiddenWords: new Set(['secreto']) }).words.map((entry) => entry.word), ['cariño'])
  assert.deepEqual(
    computeStats(messages, { year: 2026, hiddenWords: new Set(['secreto']), keptWords: new Set(['secreto']) }).words.map((entry) => entry.word),
    ['cariño', 'secreto'],
  )
})

test('name-like capitalised words are removed', () => {
  const texts = ['dile a Leo hoy', 'vi a Leo ayer', 'con Leo siempre', 'playa']
  const stats = computeStats(texts.map((text) => msg('2026-01-01', 1, text)), { year: 2026 })
  assert.ok(!stats.words.some((entry) => entry.word === 'leo'))
  assert.ok(stats.words.some((entry) => entry.word === 'playa'))
})

test('emojis count graphemes with the variation selector stripped', () => {
  const stats = computeStats([msg('2026-01-01', 1, '❤️ ❤ 😂')], { year: 2026 })
  assert.deepEqual(stats.emojis, [{ emoji: '❤', count: 2 }, { emoji: '😂', count: 1 }])
})

test('phrases are counted', () => {
  const stats = computeStats(base, { year: 2026 })
  assert.equal(stats.phrases.te_amo, 1)
  assert.equal(stats.phrases.mi_amor, 1)
  assert.equal(stats.phrases.jajaja, 1)
  assert.equal(stats.phrases.gracias, 1)
  assert.equal(stats.phrases.buenos_dias, 1)
})

test('media and calls are counted', () => {
  const stats = computeStats(base, { year: 2026 })
  assert.equal(stats.media.image, 1)
  assert.equal(stats.calls.count, 1)
})

test('text filter and excluded dates keep texts out of words, emojis and phrases', () => {
  const messages = [msg('2026-01-01', 1, 'te amo ❤'), msg('2026-01-02', 1, 'te amo 😂')]
  const stats = computeStats(messages, { year: 2026, excludedDates: new Set(['2026-01-01']), isTextUsable: (message) => message.text !== 'nada' })
  assert.equal(stats.phrases.te_amo, 1)
  assert.deepEqual(stats.emojis.map((entry) => entry.emoji), ['😂'])
  assert.equal(stats.totals.messages, 2)
})

test('no key is named who, sender, author or speaker', () => {
  const stats = computeStats(base, { year: 2026 })
  const keys = []
  const walk = (value) => {
    if (Array.isArray(value)) value.forEach(walk)
    else if (value && typeof value === 'object') for (const [key, child] of Object.entries(value)) { keys.push(key); walk(child) }
  }
  walk(stats)
  for (const key of ['who', 'sender', 'author', 'speaker', 'speakers']) assert.ok(!keys.includes(key))
})

test('throws when the year has no messages', () => {
  assert.throws(() => computeStats(base, { year: 2024 }), /No messages found for 2024/)
})

test('out-of-order messages give finite daily counts, earliest first message and latest data_through', () => {
  const stats = computeStats([msg('2026-01-05', 10, 'hola'), msg('2026-01-03', 10, 'hola'), msg('2026-01-04', 10, 'hola')], { year: 2026 })
  assert.deepEqual(stats.daily.counts, [0, 0, 1, 1, 1])
  assert.ok(stats.daily.counts.every(Number.isFinite))
  assert.equal(stats.first_message.date, '2026-01-03')
  assert.equal(stats.first_message.count_that_day, 1)
  assert.equal(stats.data_through, '2026-01-05')
})
