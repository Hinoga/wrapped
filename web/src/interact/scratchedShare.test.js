import { test } from 'node:test'
import assert from 'node:assert/strict'
import { scratchedShare } from './scratchedShare.js'

const pixels = (alphas) => Uint8ClampedArray.from(alphas.flatMap((alpha) => [10, 20, 30, alpha]))

test('is zero for a fully covered canvas', () => {
  assert.equal(scratchedShare(pixels([255, 255, 255, 255]), 1), 0)
})

test('is one for a fully cleared canvas', () => {
  assert.equal(scratchedShare(pixels([0, 0, 0, 0]), 1), 1)
})

test('counts only fully transparent pixels', () => {
  assert.equal(scratchedShare(pixels([0, 0, 120, 255]), 1), 0.5)
})

test('samples every step-th pixel', () => {
  assert.equal(scratchedShare(pixels([0, 255, 0, 255]), 2), 1)
})

test('an empty buffer is zero', () => {
  assert.equal(scratchedShare(new Uint8ClampedArray(0), 1), 0)
})
