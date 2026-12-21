import { test } from 'node:test'
import assert from 'node:assert/strict'
import { resolveCollisions } from './resolveCollisions.js'

const body = (overrides) => ({ x: 0, y: 0, w: 40, h: 20, vx: 0, vy: 0, pinned: false, ...overrides })

test('leaves bodies that do not overlap untouched', () => {
  const a = body()
  const b = body({ x: 100 })
  resolveCollisions([a, b])
  assert.equal(a.x, 0)
  assert.equal(b.x, 100)
})

test('pushes overlapping bodies apart along the shallow axis', () => {
  const a = body({ vx: 1 })
  const b = body({ x: 35, vx: -1 })
  resolveCollisions([a, b])
  assert.ok(b.x - a.x >= 40)
})

test('exchanges the velocity along the collision axis', () => {
  const a = body({ vx: 2 })
  const b = body({ x: 35, vx: -1 })
  resolveCollisions([a, b])
  assert.equal(a.vx, -1)
  assert.equal(b.vx, 2)
})

test('a pinned body does not move and the other one is pushed away', () => {
  const held = body({ pinned: true })
  const other = body({ x: 30, vx: -2 })
  resolveCollisions([held, other])
  assert.equal(held.x, 0)
  assert.ok(other.x >= 40)
  assert.ok(other.vx > 0)
})

test('separates vertically when that overlap is smaller', () => {
  const a = body({ vy: 1 })
  const b = body({ y: 15, vy: -1 })
  resolveCollisions([a, b])
  assert.ok(b.y - a.y >= 20)
})
