import { test } from 'node:test'
import assert from 'node:assert/strict'
import { computePauses } from './computePauses.js'

const at = (date, hour) => ({ date, hour, minute: 0, second: 0 })

test('counts gaps over 12h and lists gaps over 24h', () => {
  const pauses = computePauses([at('2026-01-01', 10), at('2026-01-01', 23), at('2026-01-04', 11)])
  assert.equal(pauses.over_12h_count, 2)
  assert.deepEqual(pauses.over_24h, [{ start: '2026-01-01', end: '2026-01-04', days: 2.5 }])
})

test('a gap of exactly 24h is not over 24h', () => {
  const pauses = computePauses([at('2026-01-01', 10), at('2026-01-02', 10)])
  assert.deepEqual(pauses.over_24h, [])
  assert.equal(pauses.over_12h_count, 1)
})

test('short gaps are ignored', () => {
  assert.deepEqual(computePauses([at('2026-01-01', 10), at('2026-01-01', 11)]), { over_12h_count: 0, over_24h: [] })
})
