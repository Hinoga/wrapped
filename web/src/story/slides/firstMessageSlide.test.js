import { test } from 'node:test'
import assert from 'node:assert/strict'
import { firstMessageSlide } from './firstMessageSlide.js'

const messages = [{ from: 'yo', kind: 'audio', text: '', time: '0:05' }, { from: 'tu', kind: 'audio', text: '', time: '0:13' }]

test('shows the configured voice notes on the first-message date, in chapter 0', () => {
  const slide = firstMessageSlide({
    stats: { first_message: { date: '2026-01-01' } },
    config: { first_message: { messages } },
  })
  assert.equal(slide.id, 'first')
  assert.equal(slide.chapter, 0)
  assert.equal(slide.kicker, 'Todo empezó así')
  assert.equal(slide.headline, 'El año empezó con nuestras voces.')
  assert.equal(slide.sub, 'Antes de escribirnos, nos mandamos un audio. Así empezó este año: cerquita.')
  assert.deepEqual(slide.visual, { type: 'chat', day: '2026-01-01', messages })
})

test('the chat day follows the first-message date', () => {
  const slide = firstMessageSlide({
    stats: { first_message: { date: '2026-03-15' } },
    config: { first_message: { messages } },
  })
  assert.equal(slide.visual.day, '2026-03-15')
})
