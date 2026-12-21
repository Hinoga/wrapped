import { test } from 'node:test'
import assert from 'node:assert/strict'
import { hourSlide } from './hourSlide.js'

function stats(peak) {
  const per_hour = Array(24).fill(10)
  per_hour[peak] = 400
  return { per_hour, totals: { messages: 1000 } }
}

test('headlines the peak hour in chapter 1 with the question kicker', () => {
  const slide = hourSlide({ stats: stats(19) })
  assert.equal(slide.headline, 'Las 7 de la noche.')
  assert.equal(slide.kicker, '¿Y a qué hora?')
  assert.equal(slide.chapter, 1)
})

test('the sub carries the share of the year and the peak-hour message count', () => {
  const { sub } = hourSlide({ stats: stats(19) })
  assert.ok(sub.includes('40%'))
  assert.ok(sub.includes('400 mensajes'))
})

test('offers a guess with tap hint and count label', () => {
  const { visual } = hourSlide({ stats: stats(19) })
  assert.equal(visual.type, 'guess')
  assert.equal(visual.countLabel, 'mensajes')
  assert.ok(visual.tapHint.length > 0)
  assert.equal(visual.hours.length, 24)
})

test('offers a guess whose options include the peak and three hours at least three apart', () => {
  for (const peak of [0, 8, 12, 19, 23]) {
    const { visual } = hourSlide({ stats: stats(peak) })
    assert.equal(visual.peak, peak)
    const hours = visual.options.map((option) => option.hour)
    assert.ok(hours.includes(peak))
    assert.equal(hours.length, 4)
    for (const hour of hours.filter((candidate) => candidate !== peak)) assert.ok(Math.abs(hour - peak) >= 3)
  }
})

test('labels each option with its hour phrase', () => {
  const { visual } = hourSlide({ stats: stats(19) })
  assert.equal(visual.options.find((option) => option.hour === 19).label, '7 de la noche')
})
