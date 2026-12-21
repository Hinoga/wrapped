import { test } from 'node:test'
import assert from 'node:assert/strict'
import { computeStyle } from './computeStyle.js'

test('averages length per month and measures question share', () => {
  const style = computeStyle([
    { date: '2026-01-01', text: 'abcd' },
    { date: '2026-01-02', text: 'ab?' },
    { date: '2026-03-01', text: 'abcde' },
    { date: '2026-03-02', text: 'x' },
  ])
  assert.equal(style.avg_message_length_by_month[0], 3.5)
  assert.equal(style.avg_message_length_by_month[1], null)
  assert.equal(style.avg_message_length_by_month[2], 3)
  assert.equal(style.question_share, 0.25)
})

test('no text gives zero share', () => {
  assert.equal(computeStyle([]).question_share, 0)
})
