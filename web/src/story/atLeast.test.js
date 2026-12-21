import { test } from 'node:test'
import assert from 'node:assert/strict'
import { atLeast } from './atLeast.js'

test('floors to a step of 100 from one thousand', () => {
  assert.equal(atLeast(6267), 6200)
  assert.equal(atLeast(1000), 1000)
  assert.equal(atLeast(1099), 1000)
})

test('floors to a step of 50 from one hundred', () => {
  assert.equal(atLeast(778), 750)
  assert.equal(atLeast(235), 200)
  assert.equal(atLeast(100), 100)
  assert.equal(atLeast(999), 950)
})

test('floors to a step of 10 below one hundred', () => {
  assert.equal(atLeast(51), 50)
  assert.equal(atLeast(99), 90)
  assert.equal(atLeast(9), 0)
})
