import { test } from 'node:test'
import assert from 'node:assert/strict'
import { wordsSlide } from './wordsSlide.js'

const stats = { days_elapsed: 100, words: [{ word: 'cariño', count: 778 }, { word: 'playa', count: 50 }] }

test('returns null when no shown word is in the stats', () => {
  assert.equal(wordsSlide({ stats, config: { words_show: ['inexistente'] } }), null)
  assert.equal(wordsSlide({ stats, config: { words_show: [] } }), null)
})

test('lists only shown words and headlines the top one', () => {
  const slide = wordsSlide({ stats, config: { words_show: ['playa'] } })
  assert.deepEqual(slide.visual.words, [{ word: 'playa', count: 50 }])
  assert.match(slide.sub, /«playa»/)
})

test('headlines the most written word of the year', () => {
  const slide = wordsSlide({ stats, config: { words_show: ['cariño'] } })
  assert.equal(slide.headline, 'La palabra que más escribimos este año.')
})

test('words the top count as more than the atLeast floor', () => {
  const slide = wordsSlide({ stats, config: { words_show: ['cariño'] } })
  assert.ok(slide.sub.includes('más de 750 veces'))
  assert.equal(slide.chapter, 1)
})
