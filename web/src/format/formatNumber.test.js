import { test } from 'node:test'
import assert from 'node:assert/strict'
import { formatNumber } from './formatNumber.js'

test('uses dots as thousands separators', () => {
  assert.equal(formatNumber(1234567), '1.234.567')
  assert.equal(formatNumber(999), '999')
  assert.equal(formatNumber(1000), '1.000')
})

test('rounds to an integer', () => {
  assert.equal(formatNumber(1999.6), '2.000')
})
