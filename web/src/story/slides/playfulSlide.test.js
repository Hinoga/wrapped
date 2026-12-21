import { test } from 'node:test'
import assert from 'node:assert/strict'
import { playfulSlide } from './playfulSlide.js'

const stats = { emojis: [{ emoji: '🔥', count: 778 }, { emoji: '❤', count: 51 }] }
const names = { yo: 'Leo', tu: 'Ana' }
const playful = { headline: 'Solo nosotros', emojis: ['🔥'], lines: [{ date: '2026-05-01', text: 'guiño', from: 'tu' }] }

test('returns null without a playful block or without lines', () => {
  assert.equal(playfulSlide({ stats, config: {} }), null)
  assert.equal(playfulSlide({ stats, config: { playful: null } }), null)
  assert.equal(playfulSlide({ stats, config: { playful: { ...playful, lines: [] }, names } }), null)
})

test('builds emoji pills with "más de" and atLeast counts, only for playful emojis', () => {
  const slide = playfulSlide({ stats, config: { playful, names } })
  assert.equal(slide.chapter, 1)
  assert.equal(slide.headline, 'Solo nosotros')
  assert.deepEqual(slide.visual.pills, [{ emoji: '🔥', label: 'más de 750' }])
})

test('sets the kicker and the note that introduce the moments', () => {
  const slide = playfulSlide({ stats, config: { playful, names } })
  assert.equal(slide.kicker, 'Y como no todo es dulce…')
  assert.equal(slide.note, 'Ahora, los momentos que no caben en un chat.')
})

test('labels each line with its voice and date', () => {
  const slide = playfulSlide({ stats, config: { playful, names } })
  assert.deepEqual(slide.visual.lines, [{ text: 'guiño', from: 'tu', label: 'Ana · 1 de mayo' }])
})
