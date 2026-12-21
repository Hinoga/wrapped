import { test } from 'node:test'
import assert from 'node:assert/strict'
import { computeBusiestDays } from './computeBusiestDays.js'

const daily = { start: '2026-01-01', counts: [2, 5, 5, 1, 3, 0, 4] }
const messages = [
  { date: '2026-01-02', hour: 7 },
  { date: '2026-01-02', hour: 7 },
  { date: '2026-01-02', hour: 20 },
]

test('returns the top five, ties resolved to the earliest date', () => {
  const days = computeBusiestDays(messages, daily, new Set())
  assert.deepEqual(days.map((day) => day.date), ['2026-01-02', '2026-01-03', '2026-01-07', '2026-01-05', '2026-01-01'])
})

test('skips excluded dates', () => {
  const days = computeBusiestDays(messages, daily, new Set(['2026-01-02']))
  assert.ok(!days.some((day) => day.date === '2026-01-02'))
  assert.equal(days[0].date, '2026-01-03')
})

test('by_hour counts that day messages per hour', () => {
  const [first] = computeBusiestDays(messages, daily, new Set())
  assert.equal(first.by_hour.length, 24)
  assert.equal(first.by_hour[7], 2)
  assert.equal(first.by_hour[20], 1)
})

test('equal counts are ordered by earliest date', () => {
  const flat = { start: '2026-01-01', counts: [3, 3, 3, 3] }
  const days = computeBusiestDays([], flat, new Set(), 2)
  assert.deepEqual(days.map((day) => day.date), ['2026-01-01', '2026-01-02'])
})
