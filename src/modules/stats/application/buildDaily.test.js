import { test } from 'node:test'
import assert from 'node:assert/strict'
import { buildDaily } from './buildDaily.js'

test('builds counts from Jan 1 to the last message with zero days', () => {
  const daily = buildDaily([{ date: '2026-01-02' }, { date: '2026-01-02' }, { date: '2026-01-04' }], 2026)
  assert.deepEqual(daily, { start: '2026-01-01', end: '2026-01-04', counts: [0, 2, 0, 1] })
})
