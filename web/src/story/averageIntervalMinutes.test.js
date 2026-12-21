import { test } from 'node:test'
import assert from 'node:assert/strict'
import { averageIntervalMinutes } from './averageIntervalMinutes.js'

test('spreads daily messages over the waking hours', () => {
  const per_hour = Array(24).fill(0)
  per_hour[10] = 100
  assert.equal(averageIntervalMinutes({ per_hour, totals: { messages: 100 }, days_elapsed: 10 }), 96)
})

test('is at least one minute', () => {
  const per_hour = Array(24).fill(0)
  per_hour[10] = 100000
  assert.equal(averageIntervalMinutes({ per_hour, totals: { messages: 100000 }, days_elapsed: 1 }), 1)
})
