import { test } from 'node:test'
import assert from 'node:assert/strict'
import { buildSlides } from './buildSlides.js'

function payload({ stats = {}, config = {} } = {}) {
  const per_hour = Array(24).fill(0)
  per_hour[19] = 4000
  per_hour[9] = 1000
  return {
    stats: {
      year: 2026,
      data_through: '2026-12-20',
      days_elapsed: 100,
      first_message: { date: '2026-01-01', count_that_day: 7 },
      totals: { messages: 5000, active_days: 100, longest_streak: { days: 40 } },
      per_month: [
        { month: '2026-01', messages: 100, days: 31 },
        { month: '2026-09', messages: 900, days: 30 },
      ],
      per_hour,
      daily: { start: '2026-01-01', counts: Array(100).fill(0).map((_, index) => index % 7) },
      words: [{ word: 'cariño', count: 250 }],
      emojis: [{ emoji: '❤', count: 90 }],
      phrases: { te_amo: 400, mi_amor: 300, jajaja: 200, gracias: 100, te_extraño: 25 },
      ...stats,
    },
    config: {
      closing_text: 'Gracias por todo.',
      closing_lines: ['Una linea.'],
      signature: 'Te amo - Leo',
      names: { yo: 'Leo', tu: 'Ana' },
      first_message: { messages: [{ from: 'yo', kind: 'audio', text: '', time: '9:00' }] },
      photos: { 'a.jpg': 'data:a' },
      scenes: [
        { type: 'quote', date: '2026-01-01', text: 'inicio', from: 'yo' },
        { type: 'moment', date: '2026-03-15', title: 'Primero', caption: 'c1', photos: ['a.jpg'], quote: null },
        { type: 'pick', headline: 'Elige', sub: 's', cards: [{ date: '2026-02-01', text: 'uno', from: 'tu' }] },
        { type: 'mosaic', headline: 'Todo', sub: 'el año' },
      ],
      words_show: ['cariño'],
      emojis_show: ['❤'],
      day_notes: {},
      playful: null,
      ...config,
    },
  }
}

const ids = (slides) => slides.map((slide) => slide.id)

test('slide order without playful', () => {
  assert.deepEqual(ids(buildSlides(payload())), [
    'cover', 'first', 'number', 'every-day', 'months', 'hour', 'words', 'phrases',
    'quote-0', 'moment-1', 'pick-2', 'mosaic-3', 'closing',
  ])
})

test('playful slide appears right after phrases when configured', () => {
  const playful = { headline: 'Solo nosotros', emojis: ['❤'], lines: [{ date: '2026-05-01', text: 'guiño', from: 'yo' }] }
  const order = ids(buildSlides(payload({ config: { playful } })))
  assert.equal(order[order.indexOf('phrases') + 1], 'playful')
  assert.equal(order[order.indexOf('playful') + 1], 'quote-0')
})

test('playful slide is skipped when it has no lines', () => {
  const playful = { headline: 'x', emojis: [], lines: [] }
  assert.ok(!ids(buildSlides(payload({ config: { playful } }))).includes('playful'))
})

test('scene slides follow the config order', () => {
  const scenes = [
    { type: 'mosaic', headline: 'Todo', sub: 's' },
    { type: 'quote', date: '2026-01-01', text: 'inicio', from: 'yo' },
  ]
  const order = ids(buildSlides(payload({ config: { scenes } })))
  assert.deepEqual(order.slice(-3), ['mosaic-0', 'quote-1', 'closing'])
})

test('chapters are 0 for cover and first, 1 for number through playful, 2 for quote, moment and pick, 3 for mosaic and closing', () => {
  const playful = { headline: 'h', emojis: [], lines: [{ date: '2026-05-01', text: 'x', from: 'yo' }] }
  const slides = buildSlides(payload({ config: { playful } }))
  const chapterOf = Object.fromEntries(slides.map((slide) => [slide.id, slide.chapter]))
  assert.deepEqual(chapterOf, {
    cover: 0, first: 0,
    number: 1, 'every-day': 1, months: 1, hour: 1, words: 1, phrases: 1, playful: 1,
    'quote-0': 2, 'moment-1': 2, 'pick-2': 2,
    'mosaic-3': 3, closing: 3,
  })
})

test('the closing slide is last and uses the closing text, lines and signature', () => {
  const closing = buildSlides(payload()).at(-1)
  assert.equal(closing.id, 'closing')
  assert.equal(closing.headline, 'Gracias por todo.')
  assert.deepEqual(closing.lines, ['Una linea.'])
  assert.equal(closing.signature, 'Te amo - Leo')
})

test('the number slide derives the daily average from the stats', () => {
  const slide = buildSlides(payload()).find((entry) => entry.id === 'number')
  assert.ok(slide.lines[0].includes('50'))
  assert.ok(slide.lines[0].includes('100 días'))
})

test('no words slide when no words_show entry is in the stats, and the story still builds', () => {
  const order = ids(buildSlides(payload({ config: { words_show: ['inexistente'] } })))
  assert.ok(!order.includes('words'))
  assert.ok(order.includes('closing'))
})
