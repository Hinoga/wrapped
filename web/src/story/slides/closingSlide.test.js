import { test } from 'node:test'
import assert from 'node:assert/strict'
import { closingSlide } from './closingSlide.js'

const config = { closing_text: 'Gracias, Ana.', closing_lines: ['Una', 'Dos'], signature: 'Te amo - Leo' }

test('headlines the closing text with the configured lines, the fixed last line and the signature', () => {
  const slide = closingSlide({ config })
  assert.equal(slide.id, 'closing')
  assert.equal(slide.headline, 'Gracias, Ana.')
  assert.deepEqual(slide.lines, ['Una', 'Dos', 'Y esto apenas empieza.'])
  assert.equal(slide.signature, 'Te amo - Leo')
})

test('ends the story in chapter 3 with the night theme and finale cue', () => {
  const slide = closingSlide({ config })
  assert.equal(slide.chapter, 3)
  assert.equal(slide.theme, 'night')
  assert.equal(slide.cue, 'finale')
})

test('without configured lines only the fixed line remains', () => {
  assert.deepEqual(closingSlide({ config: { ...config, closing_lines: [] } }).lines, ['Y esto apenas empieza.'])
})
