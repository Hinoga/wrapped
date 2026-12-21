import { test } from 'node:test'
import assert from 'node:assert/strict'
import { pickScene } from './pickScene.js'

test('turns cards into labelled texts in chapter 2', () => {
  const slide = pickScene({
    type: 'pick', headline: 'Elige', sub: 'una',
    cards: [{ date: '2026-02-01', text: 'uno', from: 'yo' }, { date: '2026-02-02', text: 'dos', from: 'tu' }],
  }, 4, {}, { yo: 'Leo', tu: 'Ana' })
  assert.equal(slide.id, 'pick-4')
  assert.equal(slide.chapter, 2)
  assert.equal(slide.headline, 'Elige')
  assert.equal(slide.sub, 'una')
  assert.deepEqual(slide.visual, {
    type: 'pick',
    cards: [{ text: 'uno', label: 'Leo · 1 de febrero' }, { text: 'dos', label: 'Ana · 2 de febrero' }],
  })
})
