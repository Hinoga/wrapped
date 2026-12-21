import { test } from 'node:test'
import assert from 'node:assert/strict'
import { recentGrowth } from './recentGrowth.js'

const months = [
  { month: '2026-01', messages: 100, days: 10 },
  { month: '2026-02', messages: 100, days: 10 },
  { month: '2026-09', messages: 300, days: 10 },
  { month: '2026-10', messages: 300, days: 10 },
]

test('percentage growth of the daily rate since September', () => {
  assert.equal(recentGrowth(months), 200)
})

test('zero when there is no data before or since', () => {
  assert.equal(recentGrowth(months.slice(0, 2)), 0)
  assert.equal(recentGrowth(months.slice(2)), 0)
})

test('negative when activity dropped', () => {
  assert.equal(recentGrowth([{ month: '2026-01', messages: 200, days: 10 }, { month: '2026-09', messages: 100, days: 10 }]), -50)
})
