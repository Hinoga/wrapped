import { test } from 'node:test'
import assert from 'node:assert/strict'
import { intensityLevel } from './intensityLevel.js'

const cutoffs = [10, 20, 30, 40, 50]

test('a day without messages is level zero, apart from every active day', () => {
  assert.equal(intensityLevel(0, cutoffs), 0)
  assert.equal(intensityLevel(1, cutoffs), 1)
})

test('counts at or below the first cutoff are level 1', () => {
  assert.equal(intensityLevel(10, cutoffs), 1)
})

test('each cutoff crossed adds a level up to 6', () => {
  assert.equal(intensityLevel(11, cutoffs), 2)
  assert.equal(intensityLevel(21, cutoffs), 3)
  assert.equal(intensityLevel(31, cutoffs), 4)
  assert.equal(intensityLevel(41, cutoffs), 5)
  assert.equal(intensityLevel(51, cutoffs), 6)
  assert.equal(intensityLevel(5000, cutoffs), 6)
})
