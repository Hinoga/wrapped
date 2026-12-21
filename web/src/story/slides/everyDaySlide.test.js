import { test } from 'node:test'
import assert from 'node:assert/strict'
import { everyDaySlide } from './everyDaySlide.js'

const stats = (activeDays, elapsed = 1000) => ({
  days_elapsed: elapsed,
  totals: { active_days: activeDays, longest_streak: { days: 40 } },
  daily: { start: '2026-01-01', counts: [0, 3, 5] },
})

test('headlines active days out of elapsed days with grouped thousands', () => {
  const slide = everyDaySlide({ stats: stats(980), config: {} })
  assert.equal(slide.headline, '980 de 1.000 días hablándonos.')
  assert.equal(slide.chapter, 1)
})

test('explains the squares and the empty days when some days were quiet', () => {
  const { sub } = everyDaySlide({ stats: stats(98, 100), config: {} })
  assert.ok(sub.includes('Cada cuadrito es un día.'))
  assert.ok(sub.includes('Los vacíos: era porque estábamos juntos.'))
})

test('omits the together explanation when every day was active', () => {
  const { sub } = everyDaySlide({ stats: stats(100, 100), config: {} })
  assert.ok(sub.includes('Cada cuadrito es un día.'))
  assert.ok(!sub.includes('Los vacíos'))
})

test('builds a heatmap with the max, notes, streak, legend and prompt', () => {
  const { visual } = everyDaySlide({ stats: stats(98, 100), config: { day_notes: { '2026-01-02': 'viaje' } } })
  assert.equal(visual.type, 'heatmap')
  assert.equal(visual.max, 5)
  assert.deepEqual(visual.notes, { '2026-01-02': 'viaje' })
  assert.ok(visual.streak.includes('40'))
  assert.ok(visual.streak.includes('Duolingo'))
  assert.deepEqual(Object.keys(visual.legend).sort(), ['less', 'more', 'together', 'togetherDay'])
  assert.ok(visual.prompt.length > 0)
})

test('the streak follows the longest streak in the stats', () => {
  const data = stats(98, 100)
  data.totals.longest_streak.days = 77
  assert.ok(everyDaySlide({ stats: data, config: {} }).visual.streak.includes('77'))
})

test('defaults the notes to an empty object', () => {
  assert.deepEqual(everyDaySlide({ stats: stats(98, 100), config: {} }).visual.notes, {})
})
