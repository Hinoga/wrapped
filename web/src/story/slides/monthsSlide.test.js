import { test } from 'node:test'
import assert from 'node:assert/strict'
import { monthsSlide } from './monthsSlide.js'

const perMonth = [
  { month: '2026-01', messages: 100, days: 31 },
  { month: '2026-02', messages: 200, days: 28 },
  { month: '2026-09', messages: 900, days: 30 },
]

test('names the busiest month by daily rate, capitalised, in chapter 1', () => {
  const slide = monthsSlide({ stats: { per_month: perMonth } })
  assert.equal(slide.chapter, 1)
  assert.equal(slide.kicker, 'Ahora, mes a mes')
  assert.equal(slide.headline, 'Septiembre fue nuestro mes.')
})

test('picks the peak by messages per day, not by messages', () => {
  const months = [{ month: '2026-01', messages: 900, days: 31 }, { month: '2026-02', messages: 800, days: 10 }]
  assert.equal(monthsSlide({ stats: { per_month: months } }).headline, 'Febrero fue nuestro mes.')
})

test('bars carry the full month name, messages, per day and exactly one peak flag', () => {
  const { bars } = monthsSlide({ stats: { per_month: perMonth } }).visual
  assert.deepEqual(bars.map((bar) => bar.label), ['E', 'F', 'S'])
  assert.deepEqual(bars.map((bar) => bar.full), ['Enero', 'Febrero', 'Septiembre'])
  assert.deepEqual(bars.map((bar) => bar.messages), [100, 200, 900])
  assert.deepEqual(bars.map((bar) => bar.perDay), [3, 7, 30])
  assert.deepEqual(bars.map((bar) => bar.peak), [false, false, true])
})

test('the readout formats messages and per day', () => {
  const { visual } = monthsSlide({ stats: { per_month: perMonth } })
  assert.equal(visual.readout({ messages: 1234, perDay: 40 }), '1.234 mensajes · 40 al día')
})

test('the sub does not repeat the message count', () => {
  assert.ok(!monthsSlide({ stats: { per_month: perMonth } }).sub.includes('900'))
})

test('mentions growth only when there is growth', () => {
  assert.ok(monthsSlide({ stats: { per_month: perMonth } }).sub.includes('cada vez más'))
  const flat = [{ month: '2026-01', messages: 100, days: 10 }, { month: '2026-09', messages: 100, days: 10 }]
  assert.ok(!monthsSlide({ stats: { per_month: flat } }).sub.includes('cada vez más'))
})
