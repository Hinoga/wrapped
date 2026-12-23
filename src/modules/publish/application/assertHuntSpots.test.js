import { test } from 'node:test'
import assert from 'node:assert/strict'
import { assertHuntSpots } from './assertHuntSpots.js'

const payload = (slide) => ({
  stats: {
    year: 2026,
    data_through: '2026-12-20',
    days_elapsed: 100,
    first_message: { date: '2026-01-01', count_that_day: 7 },
    totals: { messages: 5000, active_days: 100, longest_streak: { days: 40 } },
    per_month: [{ month: '2026-01', messages: 100, days: 31 }],
    per_hour: Array(24).fill(1),
    daily: { start: '2026-01-01', counts: Array(100).fill(1) },
    words: [],
    emojis: [],
    phrases: {},
  },
  config: {
    closing_text: 'fin',
    closing_lines: [],
    signature: 's',
    names: { yo: 'Leo', tu: 'Ana' },
    first_message: { messages: [{ from: 'yo', kind: 'audio', text: '', time: '9:00' }] },
    photos: {},
    scenes: [{ type: 'quote', date: '2026-01-01', text: 'inicio', from: 'yo' }],
    words_show: [],
    emojis_show: [],
    day_notes: {},
    playful: null,
    hunt: { items: [{ id: 'a', spot: { slide } }] },
  },
})

test('does nothing when there is no hunt', () => {
  const { hunt, ...config } = payload('x').config
  assert.doesNotThrow(() => assertHuntSpots({ stats: payload('x').stats, config }))
})

test('accepts spots on slides that exist', () => {
  assert.doesNotThrow(() => assertHuntSpots(payload('cover')))
  assert.doesNotThrow(() => assertHuntSpots(payload('quote-0')))
})

test('rejects a spot that points to a slide id that does not exist', () => {
  assert.throws(() => assertHuntSpots(payload('moment-99')), /a -> moment-99/)
})
