import { test } from 'node:test'
import assert from 'node:assert/strict'
import { findIdentifiers } from './findIdentifiers.js'

test('detects urls', () => {
  assert.ok(findIdentifiers('mira https://example.com/a').includes('url'))
  assert.ok(findIdentifiers('mira www.example.com').includes('url'))
})

test('detects emails', () => {
  assert.ok(findIdentifiers('escribe a ana@example.com').includes('email'))
})

test('detects phone numbers', () => {
  assert.ok(findIdentifiers('llama al +34 600 123 456').includes('phone'))
})

test('detects long numbers', () => {
  assert.ok(findIdentifiers('mi codigo es 1234567').includes('long-number'))
})

test('detects ibans', () => {
  assert.ok(findIdentifiers('ES9121000418450200051332').includes('iban'))
})

test('detects coordinates', () => {
  assert.ok(findIdentifiers('estoy en 40.41678, -3.70379').includes('coordinates'))
})

test('plain sentences have no identifiers', () => {
  assert.deepEqual(findIdentifiers('te quiero mucho, nos vemos a las 7'), [])
})

test('detects handles', () => {
  assert.ok(findIdentifiers('mi insta es @ana_x').includes('handle'))
})

test('detects scheme-less links', () => {
  assert.ok(findIdentifiers('mira instagram.com/ana_x').includes('domain'))
})

test('a lone at sign and short handles are not identifiers', () => {
  assert.deepEqual(findIdentifiers('te quiero @ casa'), [])
  assert.deepEqual(findIdentifiers('nos vemos @ab'), [])
})

test('a short digit string after a country code is not an iban', () => {
  assert.ok(!findIdentifiers('ES12 3456').includes('iban'))
})

test('a spaced realistic iban is detected', () => {
  assert.ok(findIdentifiers('ES91 2100 0418 4502 0005 1332').includes('iban'))
})
