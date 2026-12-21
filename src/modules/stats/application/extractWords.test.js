import { test } from 'node:test'
import assert from 'node:assert/strict'
import { extractWords } from './extractWords.js'

const words = (result) => result.map((entry) => entry.word)

test('removes stopwords, short words, urls and numbers', () => {
  assert.deepEqual(extractWords(['el cariño de la https://x.com/playa 2024 yo cariño']), [{ word: 'cariño', count: 2 }])
})

test('normalises stretched letters', () => {
  assert.deepEqual(extractWords(['amooor amoor amor']), [{ word: 'amor', count: 3 }])
})

test('removes laughter', () => {
  assert.deepEqual(words(extractWords(['jajaja jejeje hahaha casa'])), ['casa'])
})

test('hidden words are removed unless kept', () => {
  assert.deepEqual(words(extractWords(['playa casa'], { hidden: new Set(['playa']) })), ['casa'])
  assert.deepEqual(words(extractWords(['playa casa'], { hidden: new Set(['playa']), keep: new Set(['playa']) })), ['casa', 'playa'])
})

test('name-like capitalised words are removed', () => {
  const result = words(extractWords(['dile a Leo', 'vi a Leo', 'con Leo', 'casa']))
  assert.ok(!result.includes('leo'))
  assert.ok(result.includes('casa'))
})

test('sorts by count then alphabetically and respects the limit', () => {
  assert.deepEqual(extractWords(['beta alfa alfa gamma'], { limit: 2 }), [{ word: 'alfa', count: 2 }, { word: 'beta', count: 1 }])
})

test('mid-sentence capitalised names are removed while sentence-initial capitals and lowercase words stay', () => {
  const result = words(extractWords(['dile a Leo', 'vi a Leo', 'con Leo', 'Casa bonita', 'Casa linda', 'Casa grande', 'casa playa']))
  assert.ok(!result.includes('leo'))
  assert.ok(result.includes('casa'))
  assert.ok(result.includes('playa'))
})

test('merges accent variants under the most common spelling', () => {
  assert.deepEqual(extractWords(['súper super súper']), [{ word: 'súper', count: 3 }])
})
