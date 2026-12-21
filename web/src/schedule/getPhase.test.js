import { test } from 'node:test'
import assert from 'node:assert/strict'
import { getPhase } from './getPhase.js'

const schedule = { unlock_date: '2026-12-25', expire_date: '2026-12-31' }

test('before the unlock date it is countdown', () => {
  assert.equal(getPhase(schedule, new Date(2026, 11, 24, 23, 59)), 'countdown')
})

test('the unlock date itself is story', () => {
  assert.equal(getPhase(schedule, new Date(2026, 11, 25, 0, 0)), 'story')
})

test('the expire date itself is story until the end of the day', () => {
  assert.equal(getPhase(schedule, new Date(2026, 11, 31, 23, 59, 59)), 'story')
})

test('after the expire date it is expired', () => {
  assert.equal(getPhase(schedule, new Date(2027, 0, 1, 0, 0)), 'expired')
})

test('uses the local calendar date', () => {
  const local = new Date(2026, 11, 25, 0, 30)
  assert.equal(getPhase(schedule, local), 'story')
})
