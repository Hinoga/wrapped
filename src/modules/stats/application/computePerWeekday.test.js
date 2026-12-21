import { test } from 'node:test'
import assert from 'node:assert/strict'
import { computePerWeekday } from './computePerWeekday.js'

test('index 0 is Monday', () => {
  const result = computePerWeekday({ start: '2026-01-05', counts: [7, 1, 1, 1, 1, 1, 1, 3] })
  assert.equal(result[0].messages, 10)
  assert.equal(result[0].occurrences, 2)
  assert.equal(result[6].messages, 1)
})
