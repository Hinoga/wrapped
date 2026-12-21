import { test } from 'node:test'
import assert from 'node:assert/strict'
import { findTopics } from './findTopics.js'

test('detects credentials, health and money topics', () => {
  assert.deepEqual(findTopics('la contraseña es'), ['credentials'])
  assert.deepEqual(findTopics('tengo cita en el hospital'), ['health'])
  assert.deepEqual(findTopics('te hago un bizum'), ['money'])
})

test('detects intimate and politics topics', () => {
  assert.deepEqual(findTopics('hablamos de sexo'), ['intimate'])
  assert.deepEqual(findTopics('mi voto es secreto'), ['politics-religion'])
})

test('neutral text has no topics', () => {
  assert.deepEqual(findTopics('buenos días mi amor'), [])
})
