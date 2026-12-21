import { test } from 'node:test'
import assert from 'node:assert/strict'
import { computePerMonth } from './computePerMonth.js'

test('groups messages and days by month', () => {
  const counts = [...Array(31).fill(1), 5, 0]
  assert.deepEqual(computePerMonth({ start: '2026-01-01', counts }), [
    { month: '2026-01', messages: 31, days: 31 },
    { month: '2026-02', messages: 5, days: 2 },
  ])
})
