import { test } from 'node:test'
import assert from 'node:assert/strict'
import { computeQuietDays } from './computeQuietDays.js'

const daily = { start: '2026-01-01', counts: [4, 1, 0, 2, 1, 9] }

test('lists lowest non-zero days with the following day count', () => {
  assert.deepEqual(computeQuietDays(daily, new Set()), [
    { date: '2026-01-02', count: 1, next_day_count: 0 },
    { date: '2026-01-05', count: 1, next_day_count: 9 },
    { date: '2026-01-04', count: 2, next_day_count: 1 },
    { date: '2026-01-01', count: 4, next_day_count: 1 },
  ])
})

test('excludes the last day, zero days and excluded dates', () => {
  const dates = computeQuietDays(daily, new Set(['2026-01-02'])).map((day) => day.date)
  assert.ok(!dates.includes('2026-01-06'))
  assert.ok(!dates.includes('2026-01-03'))
  assert.ok(!dates.includes('2026-01-02'))
})
