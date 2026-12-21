import { test } from 'node:test'
import assert from 'node:assert/strict'
import { quoteScene } from './quoteScene.js'

const names = { yo: 'Leo', tu: 'Ana' }
const scene = { type: 'quote', date: '2026-03-15', text: 'te quiero', from: 'yo' }

test('labels the quote with the voice and date in chapter 2', () => {
  const slide = quoteScene(scene, 3, {}, names)
  assert.equal(slide.id, 'quote-3')
  assert.equal(slide.chapter, 2)
  assert.equal(slide.kicker, 'Leo · 15 de marzo')
  assert.deepEqual(slide.visual, { type: 'quote', text: 'te quiero', from: 'yo' })
})

test('labels the other voice with their configured name', () => {
  assert.equal(quoteScene({ ...scene, from: 'tu' }, 0, {}, names).kicker, 'Ana · 15 de marzo')
})

test('alternates the theme by index', () => {
  assert.notEqual(quoteScene(scene, 0, {}, names).theme, quoteScene(scene, 1, {}, names).theme)
  assert.equal(quoteScene(scene, 0, {}, names).theme, quoteScene(scene, 2, {}, names).theme)
})
