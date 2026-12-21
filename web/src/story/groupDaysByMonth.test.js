import { test } from 'node:test'
import assert from 'node:assert/strict'
import { groupDaysByMonth } from './groupDaysByMonth.js'

test('groups days by month with Monday-first leading offset', () => {
  const months = groupDaysByMonth({ start: '2026-01-30', counts: [1, 2, 3, 4] })
  assert.equal(months.length, 2)
  assert.deepEqual(months[0], {
    key: '2026-01', label: 'ene', leading: 4,
    cells: [{ date: '2026-01-30', count: 1 }, { date: '2026-01-31', count: 2 }],
  })
  assert.equal(months[1].key, '2026-02')
  assert.equal(months[1].label, 'feb')
  assert.equal(months[1].leading, 6)
  assert.deepEqual(months[1].cells.map((cell) => cell.date), ['2026-02-01', '2026-02-02'])
})

test('a month starting on Monday has no leading offset', () => {
  assert.equal(groupDaysByMonth({ start: '2026-06-01', counts: [1] })[0].leading, 0)
})
