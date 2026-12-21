import { test } from 'node:test'
import assert from 'node:assert/strict'
import { momentScene } from './momentScene.js'

const photos = { 'a.jpg': 'data:a', 'b.jpg': 'data:b' }
const names = { yo: 'Leo', tu: 'Ana' }
const scene = { type: 'moment', date: '2026-07-25', title: 'Un viaje', caption: 'Para recordar', photos: ['b.jpg', 'a.jpg'], peak: false, quote: null }

test('takes photo sources from the photos map in order, in chapter 2', () => {
  const slide = momentScene(scene, 1, photos, names)
  assert.equal(slide.id, 'moment-1')
  assert.equal(slide.chapter, 2)
  assert.equal(slide.kicker, '25 de julio')
  assert.equal(slide.headline, 'Un viaje')
  assert.equal(slide.sub, 'Para recordar')
  assert.deepEqual(slide.visual.photos, [{ src: 'data:b', alt: 'Un viaje' }, { src: 'data:a', alt: 'Un viaje' }])
})

test('carries no quote when the scene has none', () => {
  assert.equal(momentScene(scene, 0, photos, names).quote, null)
})

test('carries the optional quote with a voice label', () => {
  const slide = momentScene({ ...scene, quote: { date: '2026-07-24', text: 'sí', from: 'tu' } }, 0, photos, names)
  assert.deepEqual(slide.quote, { text: 'sí', label: 'Ana · 24 de julio' })
})

test('a peak moment uses a distinct cue and theme', () => {
  const normal = momentScene(scene, 0, photos, names)
  const peak = momentScene({ ...scene, peak: true }, 0, photos, names)
  assert.notEqual(peak.cue, normal.cue)
  assert.notEqual(peak.theme, normal.theme)
  assert.equal(peak.visual.peak, true)
})
