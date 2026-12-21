import { test } from 'node:test'
import assert from 'node:assert/strict'
import { selectPublishedStats } from './selectPublishedStats.js'

const stats = {
  year: 2026, data_through: '2026-01-03', days_elapsed: 3, first_message: {}, totals: {}, per_month: [], per_hour: [], daily: {},
  busiest_days: [], quiet_days: [], per_weekday: [{ secret: 1 }], pauses: {}, style: {}, media: {}, calls: {},
  words: [{ word: 'a', count: 2 }, { word: 'b', count: 1 }],
  emojis: [{ emoji: '❤', count: 2 }, { emoji: '😂', count: 1 }, { emoji: '🔥', count: 1 }],
  phrases: { te_amo: 1 },
  terms: [{ label: 'mi amor', count: 5 }, { label: 'nunca', count: 0 }],
}

test('keeps only the shown words and emojis, including playful emojis', () => {
  const published = selectPublishedStats(stats, { words_show: ['a'], emojis_show: ['❤'], playful: { emojis: ['🔥'] } })
  assert.deepEqual(published.words, [{ word: 'a', count: 2 }])
  assert.deepEqual(published.emojis.map((entry) => entry.emoji), ['❤', '🔥'])
})

test('publishes the terms that appear and drops those with no uses', () => {
  const published = selectPublishedStats(stats, { words_show: [], emojis_show: [] })
  assert.deepEqual(published.terms, [{ label: 'mi amor', count: 5 }])
})

test('omits unpublished sections', () => {
  const published = selectPublishedStats(stats, { words_show: [], emojis_show: [] })
  for (const key of ['per_weekday', 'pauses', 'style', 'media', 'calls']) assert.ok(!(key in published))
})
