import { test } from 'node:test'
import assert from 'node:assert/strict'
import { keepInside } from './keepInside.js'

const box = { width: 200, height: 100 }

test('pulls a body that pokes out of the box back inside', () => {
  const bodies = [{ x: -5, y: 95, w: 40, h: 20 }, { x: 190, y: -3, w: 40, h: 20 }]
  keepInside(bodies, box)
  assert.deepEqual(bodies.map(({ x, y }) => [x, y]), [[0, 80], [160, 0]])
})

test('leaves a body that is already inside untouched', () => {
  const body = { x: 10, y: 10, w: 40, h: 20 }
  keepInside([body], box)
  assert.deepEqual([body.x, body.y], [10, 10])
})
