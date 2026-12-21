import { test } from 'node:test'
import assert from 'node:assert/strict'
import { pushBodies } from './pushBodies.js'

const body = (overrides) => ({ x: 100, y: 100, w: 40, h: 20, vx: 0, vy: 0, pinned: false, ...overrides })

test('pushes a nearby body away from the touch point', () => {
  const near = body()
  pushBodies([near], { x: 80, y: 110 }, 100, 5, 12)
  assert.ok(near.vx > 0)
})

test('ignores bodies outside the radius', () => {
  const far = body({ x: 500 })
  pushBodies([far], { x: 0, y: 0 }, 100, 5, 12)
  assert.equal(far.vx, 0)
  assert.equal(far.vy, 0)
})

test('caps the speed', () => {
  const near = body({ vx: 50 })
  pushBodies([near], { x: 0, y: 110 }, 400, 20, 12)
  assert.ok(Math.hypot(near.vx, near.vy) <= 12.0001)
})

test('does not push a pinned body', () => {
  const held = body({ pinned: true })
  pushBodies([held], { x: 80, y: 110 }, 100, 5, 12)
  assert.equal(held.vx, 0)
})
