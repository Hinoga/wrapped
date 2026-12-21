import { test } from 'node:test'
import assert from 'node:assert/strict'
import { computeLongestStreak } from './computeLongestStreak.js'

test('finds the longest run of non-zero days', () => {
  assert.deepEqual(computeLongestStreak({ start: '2026-01-01', counts: [1, 0, 2, 3, 1, 0, 4] }), { start: '2026-01-03', end: '2026-01-05', days: 3 })
})

test('the first longest run wins ties', () => {
  assert.equal(computeLongestStreak({ start: '2026-01-01', counts: [1, 1, 0, 1, 1] }).start, '2026-01-01')
})
