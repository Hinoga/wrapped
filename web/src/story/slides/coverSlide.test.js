import { test } from 'node:test'
import assert from 'node:assert/strict'
import { coverSlide } from './coverSlide.js'

const stats = { year: 2026, data_through: '2026-12-01', daily: { start: '2026-01-01' } }
const config = { nickname: 'Ani' }

test('headlines the year to the nickname and shows the date range, in chapter 0', () => {
  const slide = coverSlide({ stats, config })
  assert.equal(slide.id, 'cover')
  assert.equal(slide.chapter, 0)
  assert.equal(slide.kicker, 'Wrapped')
  assert.equal(slide.headline, 'Nuestro 2026, Ani.')
  assert.equal(slide.note, '1 ene – 1 dic')
  assert.equal(slide.hint, 'Toca para empezar')
})

test('headlines only the year without a nickname', () => {
  assert.equal(coverSlide({ stats, config: {} }).headline, 'Nuestro 2026.')
})

test('the range follows the stats', () => {
  const slide = coverSlide({ stats: { ...stats, daily: { start: '2026-02-10' }, data_through: '2026-11-30' }, config })
  assert.equal(slide.note, '10 feb – 30 nov')
})
