import { test } from 'node:test'
import assert from 'node:assert/strict'
import { parseHeader } from './parseHeader.js'

test('parses an iOS header with seconds', () => {
  assert.deepEqual(parseHeader('[1/01/26, 01:57:03] Ana: hola'), { date: '2026-01-01', hour: 1, minute: 57, second: 3, rest: 'Ana: hola' })
})

test('parses an Android header without seconds', () => {
  assert.deepEqual(parseHeader('12/03/26, 21:45 - Ana: hola'), { date: '2026-03-12', hour: 21, minute: 45, second: 0, rest: 'Ana: hola' })
})

test('keeps four digit years', () => {
  assert.equal(parseHeader('[1/01/2026, 01:57:03] Ana: hola').date, '2026-01-01')
})

test('converts 12 hour pm and midnight', () => {
  assert.equal(parseHeader('1/02/26, 11:00 p. m. - Ana: x').hour, 23)
  assert.equal(parseHeader('1/02/26, 12:10 a. m. - Ana: x').hour, 0)
  assert.equal(parseHeader('1/02/26, 12:10 p. m. - Ana: x').hour, 12)
})

test('returns null for a non header line', () => {
  assert.equal(parseHeader('just text'), null)
})

test('throws on a month above 12', () => {
  assert.throws(() => parseHeader('[1/13/26, 10:00:00] A: x'), /Unsupported date order/)
})

test('throws on a day above 31', () => {
  assert.throws(() => parseHeader('[32/01/26, 10:00:00] A: x'), /Unsupported date order/)
})

test('throws on a zero day or month', () => {
  assert.throws(() => parseHeader('[0/01/26, 10:00:00] A: x'), Error)
  assert.throws(() => parseHeader('[1/00/26, 10:00:00] A: x'), Error)
})

test('accepts the last valid day and month', () => {
  assert.equal(parseHeader('[31/12/26, 10:00:00] A: x').date, '2026-12-31')
})
