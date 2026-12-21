import { test } from 'node:test'
import assert from 'node:assert/strict'
import { intensityLevel } from './intensityLevel.js'

test('zero is level zero', () => {
  assert.equal(intensityLevel(0, 100), 0)
})

test('scales from 1 to 4 against the max', () => {
  assert.equal(intensityLevel(1, 100), 1)
  assert.equal(intensityLevel(25, 100), 1)
  assert.equal(intensityLevel(26, 100), 2)
  assert.equal(intensityLevel(51, 100), 3)
  assert.equal(intensityLevel(100, 100), 4)
})
