import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createNavigation, navigate, progressOf } from './navigation.js'

test('next advances and back returns', () => {
  const start = createNavigation(3)
  const forward = navigate(start, 'next', 1000)
  assert.equal(forward.index, 1)
  assert.equal(navigate(forward, 'back', 2000).index, 0)
})

test('cannot go back from the first slide', () => {
  const start = createNavigation(3)
  assert.equal(navigate(start, 'back', 1000), start)
})

test('cannot go past the last slide', () => {
  let state = createNavigation(2)
  state = navigate(state, 'next', 1000)
  assert.equal(navigate(state, 'next', 5000), state)
  assert.equal(state.index, 1)
})

test('a second action within 250 ms is blocked, at 250 ms it works', () => {
  const first = navigate(createNavigation(5), 'next', 1000)
  assert.equal(navigate(first, 'next', 1249), first)
  assert.equal(navigate(first, 'next', 1250).index, 2)
})

test('progressOf runs from 0 to 1 and is 1 for a single slide', () => {
  assert.equal(progressOf({ index: 0, total: 5 }), 0)
  assert.equal(progressOf({ index: 2, total: 5 }), 0.5)
  assert.equal(progressOf({ index: 4, total: 5 }), 1)
  assert.equal(progressOf({ index: 0, total: 1 }), 1)
})
