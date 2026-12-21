import { test } from 'node:test'
import assert from 'node:assert/strict'
import { timeUntil } from './timeUntil.js'

test('splits the remaining time into days, hours and minutes to local midnight', () => {
  const now = new Date(2026, 11, 22, 21, 30)
  assert.deepEqual(timeUntil('2026-12-25', now), { days: 2, hours: 2, minutes: 30 })
})

test('never goes negative', () => {
  assert.deepEqual(timeUntil('2026-12-25', new Date(2026, 11, 26)), { days: 0, hours: 0, minutes: 0 })
})
