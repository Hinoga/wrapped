import { test } from 'node:test'
import assert from 'node:assert/strict'
import { catchPace } from './catchPace.js'
import { catchTarget } from './catchTarget.js'

test('the game gets faster as it goes and stays inside its bounds', () => {
  assert.deepEqual(catchPace(0), { fall: 4.4, gap: 760 })
  assert.ok(catchPace(0.5).fall < catchPace(0).fall)
  assert.ok(catchPace(0.5).gap < catchPace(0).gap)
  assert.deepEqual(catchPace(2), catchPace(1))
  assert.deepEqual(catchPace(-1), catchPace(0))
})

test('the target changes every eight seconds and cycles through the order', () => {
  const order = ['a', 'b', 'c']
  assert.equal(catchTarget(order, 0), 'a')
  assert.equal(catchTarget(order, 7999), 'a')
  assert.equal(catchTarget(order, 8000), 'b')
  assert.equal(catchTarget(order, 24000), 'a')
})
