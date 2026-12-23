import { test } from 'node:test'
import assert from 'node:assert/strict'
import { timeUntil } from './timeUntil.js'

test('splits the remaining time down to seconds until local midnight', () => {
  const now = new Date(2026, 11, 22, 21, 29, 18)
  assert.deepEqual(timeUntil('2026-12-25', now), { days: 2, hours: 2, minutes: 30, seconds: 42 })
})

test('the night of the 23rd at 1am is one day and 23 hours before the 25th', () => {
  assert.deepEqual(timeUntil('2026-12-25', new Date(2026, 11, 23, 1, 0, 0)), { days: 1, hours: 23, minutes: 0, seconds: 0 })
})

test('never goes negative', () => {
  assert.deepEqual(timeUntil('2026-12-25', new Date(2026, 11, 26)), { days: 0, hours: 0, minutes: 0, seconds: 0 })
})
