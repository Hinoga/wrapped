import { test } from 'node:test'
import assert from 'node:assert/strict'
import { classifyBody } from './classifyBody.js'

test('plain text is text', () => {
  assert.deepEqual(classifyBody('hola'), { kind: 'text', text: 'hola' })
})

test('whitespace only is empty', () => {
  assert.equal(classifyBody('  \u200e ').kind, 'empty')
})

test('Spanish media markers are recognised', () => {
  assert.deepEqual(classifyBody('imagen omitida'), { kind: 'media', text: '', mediaType: 'image' })
  assert.equal(classifyBody('sticker omitted').mediaType, 'sticker')
})

test('a caption plus marker keeps the caption', () => {
  assert.deepEqual(classifyBody('mira video omitted'), { kind: 'text', text: 'mira', mediaType: 'video' })
})

test('voice call and video call are calls', () => {
  assert.equal(classifyBody('voice call').kind, 'call')
  assert.equal(classifyBody('video call').kind, 'call')
})

test('deleted markers are deleted', () => {
  assert.equal(classifyBody('This message was deleted').kind, 'deleted')
})

test('encryption notice is system', () => {
  assert.equal(classifyBody('Messages are end-to-end encrypted').kind, 'system')
})

test('edited marker is removed', () => {
  assert.deepEqual(classifyBody('hola <This message was edited>'), { kind: 'text', text: 'hola' })
})

test('android media placeholders are media in both languages', () => {
  assert.deepEqual(classifyBody('<Media omitted>'), { kind: 'media', text: '' })
  assert.deepEqual(classifyBody('<Multimedia omitido>'), { kind: 'media', text: '' })
})

test('edited markers with a trailing period are removed', () => {
  assert.deepEqual(classifyBody('hola <Se editó este mensaje.>'), { kind: 'text', text: 'hola' })
  assert.deepEqual(classifyBody('hola <This message was edited.>'), { kind: 'text', text: 'hola' })
})
