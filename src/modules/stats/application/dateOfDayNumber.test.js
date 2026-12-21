import { test } from 'node:test'
import assert from 'node:assert/strict'
import { dateOfDayNumber } from './dateOfDayNumber.js'

test('converts a day number to an ISO date', () => {
  assert.equal(dateOfDayNumber(20454), '2026-01-01')
})
