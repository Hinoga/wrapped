import { test } from 'node:test'
import assert from 'node:assert/strict'
import { numberSlide } from './numberSlide.js'

const stats = (messages, days) => ({ totals: { messages }, days_elapsed: days })

test('counts the total messages with three lines and no sub, in chapter 1', () => {
  const slide = numberSlide({ stats: stats(5000, 100) })
  assert.equal(slide.chapter, 1)
  assert.equal(slide.headline, 'mensajes.')
  assert.deepEqual(slide.visual, { type: 'counter', value: 5000 })
  assert.equal(slide.lines.length, 3)
  assert.ok(slide.lines.every((line) => typeof line === 'string' && line.length))
  assert.equal(slide.sub, undefined)
})

test('the first line carries the rounded daily average and the days elapsed', () => {
  const [first] = numberSlide({ stats: stats(5000, 100) }).lines
  assert.ok(first.includes('50'))
  assert.ok(first.includes('100 días'))
})

test('changing the stats changes the first line', () => {
  const [first] = numberSlide({ stats: stats(12345, 100) }).lines
  assert.ok(first.includes('123'))
  assert.ok(!first.includes('50'))
})

test('makes no claim about minutes or pages', () => {
  const slide = numberSlide({ stats: stats(5000, 100) })
  assert.ok(!/minuto|página/i.test(`${slide.headline} ${slide.lines.join(' ')}`))
})
