import { test } from 'node:test'
import assert from 'node:assert/strict'
import { firstMessageSlide } from './firstMessageSlide.js'

const messages = [{ from: 'yo', text: 'hola Ana', time: '9:00' }, { from: 'tu', text: 'hola Leo', time: '9:01' }]

test('shows the configured chat with the formatted first-message date, in chapter 0', () => {
  const slide = firstMessageSlide({
    stats: { first_message: { date: '2026-01-01' } },
    config: { first_message: { contact: 'Ana', messages } },
  })
  assert.equal(slide.id, 'first')
  assert.equal(slide.chapter, 0)
  assert.equal(slide.kicker, 'Todo empezó así')
  assert.deepEqual(slide.visual, { type: 'chat', contact: 'Ana', status: '1 de enero', messages })
})

test('the status follows the first-message date', () => {
  const slide = firstMessageSlide({
    stats: { first_message: { date: '2026-03-15' } },
    config: { first_message: { contact: 'Ana', messages } },
  })
  assert.equal(slide.visual.status, '15 de marzo')
})
