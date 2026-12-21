import { test } from 'node:test'
import assert from 'node:assert/strict'
import { computePerHour } from './computePerHour.js'

test('counts messages by hour over 24 slots', () => {
  const hours = computePerHour([{ hour: 0 }, { hour: 23 }, { hour: 23 }])
  assert.equal(hours.length, 24)
  assert.equal(hours[0], 1)
  assert.equal(hours[23], 2)
})
