import { test } from 'node:test'
import assert from 'node:assert/strict'
import { formatDate } from './formatDate.js'

test('writes day de month in Spanish', () => {
  assert.equal(formatDate('2026-03-15'), '15 de marzo')
  assert.equal(formatDate('2026-07-05'), '5 de julio')
  assert.equal(formatDate('2026-12-31'), '31 de diciembre')
})
