import { test } from 'node:test'
import assert from 'node:assert/strict'
import { dayNumber } from './dayNumber.js'
import { dateOfDayNumber } from './dateOfDayNumber.js'

test('consecutive dates differ by one, across month ends and leap days', () => {
  assert.equal(dayNumber('2026-03-01') - dayNumber('2026-02-28'), 1)
  assert.equal(dayNumber('2028-03-01') - dayNumber('2028-02-28'), 2)
})

test('dateOfDayNumber inverts dayNumber', () => {
  assert.equal(dateOfDayNumber(dayNumber('2026-07-25')), '2026-07-25')
  assert.equal(dateOfDayNumber(0), '1970-01-01')
})
