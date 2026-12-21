import { test } from 'node:test'
import assert from 'node:assert/strict'
import { stripMarks } from './stripMarks.js'

test('removes directional marks and byte order marks', () => {
  assert.equal(stripMarks('\u200ehi\u200f\ufeff'), 'hi')
})

test('turns narrow and non breaking spaces into plain spaces', () => {
  assert.equal(stripMarks('a\u202fb\u00a0c'), 'a b c')
})
