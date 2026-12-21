import { test } from 'node:test'
import assert from 'node:assert/strict'
import { matchesExclude } from './matchesExclude.js'

test('keyword matches case-insensitively inside text', () => {
  assert.equal(matchesExclude(['Secreto'], { text: 'esto es SECRETO total' }), true)
})

test('keyword that is absent does not match', () => {
  assert.equal(matchesExclude(['secreto'], { text: 'nada' }), false)
})

test('a date entry matches only the exact date', () => {
  assert.equal(matchesExclude(['2026-03-10'], { date: '2026-03-10' }), true)
  assert.equal(matchesExclude(['2026-03-10'], { date: '2026-03-11' }), false)
})

test('a date entry is not matched as a keyword inside text', () => {
  assert.equal(matchesExclude(['2026-03-10'], { text: 'el 2026-03-10 fue genial' }), false)
})

test('empty exclude list never matches', () => {
  assert.equal(matchesExclude([], { text: 'x', date: '2026-01-01' }), false)
})

test('an unaccented keyword matches accented text', () => {
  assert.equal(matchesExclude(['jose'], { text: 'Gracias José' }), true)
})

test('an accented keyword matches unaccented text', () => {
  assert.equal(matchesExclude(['josé'], { text: 'gracias jose' }), true)
})

test('decomposed text matches a composed keyword and the reverse', () => {
  assert.equal(matchesExclude(['josé'], { text: 'Gracias Jose\u0301' }), true)
  assert.equal(matchesExclude(['jose\u0301'], { text: 'Gracias José' }), true)
})
