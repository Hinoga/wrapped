import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mosaicScene } from './mosaicScene.js'

test('lists every config photo in chapter 3', () => {
  const slide = mosaicScene({ type: 'mosaic', headline: 'Todo', sub: 'el año' }, 7, { 'a.jpg': 'data:a', 'b.jpg': 'data:b' })
  assert.equal(slide.id, 'mosaic-7')
  assert.equal(slide.chapter, 3)
  assert.equal(slide.headline, 'Todo')
  assert.equal(slide.sub, 'el año')
  assert.deepEqual(slide.visual, { type: 'mosaic', photos: ['data:a', 'data:b'] })
})
