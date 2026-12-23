import { test } from 'node:test'
import assert from 'node:assert/strict'
import { selectPublishedConfig } from './selectPublishedConfig.js'

const config = {
  closing_text: 'fin',
  teasers: ['pista'],
  closing_lines: ['una', 'dos'],
  signature: 'Leo',
  nickname: 'Ani',
  names: { yo: 'Leo', tu: 'Ana', apodo: 'privado' },
  month_notes: { '2026-09': 'nota' },
  first_message: { contact: 'Ana', who: 'privado', messages: [{ from: 'yo', text: 'hola', time: '9:00', author: 'privado' }, { from: 'tu', kind: 'audio', time: '9:01' }] },
  scenes: [{ type: 'quote', date: 'd', text: 'q', from: 'yo', source: 'privado' }],
  words_show: ['a'],
  emojis_show: ['❤'],
  exclude: ['secreto'],
  unlock_date: '2026-12-25',
  expire_date: '2026-12-31',
}

test('publishes the explicit fields and the photos map, dropping private settings', () => {
  const published = selectPublishedConfig(config, new Map([['a.jpg', 'data:x']]))
  assert.deepEqual(Object.keys(published).sort(), ['closing_lines', 'closing_text', 'day_notes', 'emojis_show', 'first_message', 'hunt', 'month_notes', 'names', 'nickname', 'photos', 'playful', 'scenes', 'signature', 'teasers', 'waiting', 'words_show'])
  assert.deepEqual(published.photos, { 'a.jpg': 'data:x' })
  assert.deepEqual(published.first_message, { messages: [{ from: 'yo', kind: 'text', text: 'hola', time: '9:00' }, { from: 'tu', kind: 'audio', text: '', time: '9:01' }] })
  assert.deepEqual(published.names, { yo: 'Leo', tu: 'Ana' })
  assert.deepEqual(published.month_notes, { '2026-09': 'nota' })
  assert.deepEqual(published.closing_lines, ['una', 'dos'])
  assert.equal(published.signature, 'Leo')
  assert.deepEqual(published.teasers, ['pista'])
  assert.equal(published.nickname, 'Ani')
  assert.deepEqual(published.scenes, [{ type: 'quote', date: 'd', text: 'q', from: 'yo' }])
})

test('applies defaults for day_notes, month_notes, playful, closing lines and signature', () => {
  const { teasers, closing_lines, signature, nickname, month_notes, ...bare } = config
  const published = selectPublishedConfig(bare, new Map())
  assert.deepEqual(published.closing_lines, [])
  assert.equal(published.signature, '')
  assert.deepEqual(published.teasers, [])
  assert.equal(published.nickname, '')
  assert.deepEqual(published.day_notes, {})
  assert.deepEqual(published.month_notes, {})
  assert.equal(published.playful, null)
})

test('keeps day_notes when configured', () => {
  assert.deepEqual(selectPublishedConfig({ ...config, day_notes: { '2026-01-01': 'n' } }, new Map()).day_notes, { '2026-01-01': 'n' })
})

test('publishes only explicit fields of playful and its lines', () => {
  const published = selectPublishedConfig({
    ...config,
    playful: { headline: 'h', emojis: ['❤'], extra: 'privado', lines: [{ date: 'd', text: 'x', from: 'tu', author: 'privado' }] },
  }, new Map())
  assert.deepEqual(Object.keys(published.playful).sort(), ['emojis', 'headline', 'lines'])
  assert.deepEqual(published.playful.lines, [{ date: 'd', text: 'x', from: 'tu' }])
  assert.ok(!JSON.stringify(published).includes('privado'))
})

test('throws on an unknown scene type', () => {
  assert.throws(() => selectPublishedConfig({ ...config, scenes: [{ type: 'video' }] }, new Map()), /Unknown scene type/)
})
