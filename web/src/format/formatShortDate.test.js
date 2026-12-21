import { test } from 'node:test'
import assert from 'node:assert/strict'
import { formatShortDate } from './formatShortDate.js'

test('writes day without leading zero and the first three letters of the Spanish month', () => {
  assert.equal(formatShortDate('2026-03-05'), '5 mar')
  assert.equal(formatShortDate('2026-12-01'), '1 dic')
  assert.equal(formatShortDate('2026-01-31'), '31 ene')
})
