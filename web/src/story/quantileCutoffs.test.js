import { test } from 'node:test'
import assert from 'node:assert/strict'
import { quantileCutoffs } from './quantileCutoffs.js'

test('splits the active days into six equal groups', () => {
  const counts = Array.from({ length: 120 }, (_, index) => index + 1)
  assert.deepEqual(quantileCutoffs(counts), [21, 41, 61, 81, 101])
})

test('ignores days without messages', () => {
  const counts = [0, 0, ...Array.from({ length: 120 }, (_, index) => index + 1)]
  assert.deepEqual(quantileCutoffs(counts), [21, 41, 61, 81, 101])
})

test('spreads levels over a skewed distribution instead of the maximum', () => {
  const counts = [...Array.from({ length: 95 }, () => 50), 400, 400, 400, 400, 400]
  const cutoffs = quantileCutoffs(counts)
  assert.equal(cutoffs[0], 50)
  assert.equal(cutoffs[4], 50)
})
