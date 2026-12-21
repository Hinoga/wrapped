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

test('headlines the words and phrases we say most', () => {
  const slide = wordsSlide({ stats, config: { words_show: ['cariño'] } })
  assert.equal(slide.headline, 'Las palabras que más nos decimos.')
})

test('merges phrases into the words, sorted by count, and headlines the top item', () => {
  const withTerms = { ...stats, terms: [{ label: 'mi cielo', count: 900 }, { label: 'nunca', count: 0 }] }
  const slide = wordsSlide({ stats: withTerms, config: { words_show: ['cariño', 'playa'] } })
  assert.deepEqual(slide.visual.words.map((entry) => entry.word), ['mi cielo', 'cariño', 'playa'])
  assert.match(slide.sub, /«mi cielo»/)
})

test('a phrase alone is enough to show the slide', () => {
  const slide = wordsSlide({ stats: { ...stats, terms: [{ label: 'mi cielo', count: 10 }] }, config: { words_show: [] } })
  assert.deepEqual(slide.visual.words, [{ word: 'mi cielo', count: 10 }])
})

test('words the top count as more than the atLeast floor', () => {
  const slide = wordsSlide({ stats, config: { words_show: ['cariño'] } })
  assert.ok(slide.sub.includes('más de 750 veces'))
  assert.equal(slide.chapter, 1)
})
