import { test } from 'node:test'
import assert from 'node:assert/strict'
import { localDate } from './localDate.js'

test('formats the local date with zero padding', () => {
  assert.equal(localDate(new Date(2026, 0, 5, 23, 59)), '2026-01-05')
})
