import { test } from 'node:test'
import assert from 'node:assert/strict'
import { selectYear } from './selectYear.js'

test('keeps only messages from the year', () => {
  const kept = selectYear([{ date: '2025-12-31' }, { date: '2026-01-01' }, { date: '2026-12-31' }], 2026)
  assert.deepEqual(kept.map((message) => message.date), ['2026-01-01', '2026-12-31'])
})

test('orders messages chronologically even when given out of order', () => {
  const kept = selectYear([
    { date: '2026-01-05', hour: 10, minute: 0, second: 0 },
    { date: '2026-01-03', hour: 11, minute: 0, second: 0 },
    { date: '2026-01-03', hour: 9, minute: 0, second: 0 },
  ], 2026)
  assert.deepEqual(kept.map((message) => `${message.date}T${message.hour}`), ['2026-01-03T9', '2026-01-03T11', '2026-01-05T10'])
})
