import { test } from 'node:test'
import assert from 'node:assert/strict'
import { phrasesSlide } from './phrasesSlide.js'

const stats = {
  phrases: { jajaja: 6267, te_amo: 778, mi_amor: 235, buenos_dias: 0, gracias: 51, ya_llegue: 33, te_extraño: 1234 },
  emojis: [{ emoji: '❤', count: 90 }, { emoji: '🔥', count: 12 }],
}

test('shows each phrase count floored with atLeast, in chapter 1', () => {
  const slide = phrasesSlide({ stats, config: { emojis_show: ['❤'] } })
  assert.equal(slide.chapter, 1)
  assert.deepEqual(slide.visual.rows, [
    { label: 'Jajaja', value: 6200 },
    { label: 'Mi amor', value: 200 },
    { label: 'Te amo', value: 750 },
    { label: 'Gracias', value: 50 },
    { label: 'Ya llegué', value: 30 },
  ])
  assert.equal(slide.visual.max, 6200)
})

test('headlines what we say most', () => {
  assert.equal(phrasesSlide({ stats, config: { emojis_show: [] } }).headline, 'Lo que nos decimos siempre.')
})

test('words the te extraño count as more than the floored value', () => {
  const slide = phrasesSlide({ stats, config: { emojis_show: [] } })
  assert.ok(slide.sub.includes('más de 1.200 veces'))
})

test('lists only the emojis the config shows', () => {
  assert.deepEqual(phrasesSlide({ stats, config: { emojis_show: ['❤'] } }).visual.emojis, ['❤'])
})
