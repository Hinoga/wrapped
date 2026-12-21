import { test } from 'node:test'
import assert from 'node:assert/strict'
import { parseChat } from './parseChat.js'

test('parses iOS lines with day-first dates and two digit years', () => {
  const { messages, speakers } = parseChat('[1/01/26, 01:57:03] Ana: hola')
  assert.deepEqual(messages, [
    { date: '2026-01-01', hour: 1, minute: 57, second: 3, speaker: 0, kind: 'text', mediaType: undefined, text: 'hola' },
  ])
  assert.deepEqual(speakers, ['Ana'])
})

test('parses Android lines without seconds', () => {
  const { messages } = parseChat('12/03/26, 21:45 - Leo: hola')
  assert.equal(messages[0].date, '2026-03-12')
  assert.equal(messages[0].hour, 21)
  assert.equal(messages[0].minute, 45)
  assert.equal(messages[0].second, 0)
  assert.equal(messages[0].text, 'hola')
})

test('ignores left-to-right marks and handles CRLF', () => {
  const raw = '\u200e[1/01/26, 01:57:03] Ana: hola\r\n\u200e[1/01/26, 01:58:00] Leo: que tal\r\n'
  const { messages, speakers } = parseChat(raw)
  assert.equal(messages.length, 2)
  assert.equal(messages[0].text, 'hola')
  assert.equal(messages[1].text, 'que tal')
  assert.deepEqual(speakers, ['Ana', 'Leo'])
})

test('joins continuation lines to the previous message with a newline', () => {
  const { messages } = parseChat('[1/01/26, 01:57:03] Ana: linea uno\nlinea dos\nlinea tres\n[1/01/26, 01:58:03] Leo: ok')
  assert.equal(messages[0].text, 'linea uno\nlinea dos\nlinea tres')
  assert.equal(messages.length, 2)
})

test('classifies a whole-line image marker as media', () => {
  const { messages } = parseChat('[1/01/26, 01:57:03] Ana: image omitted')
  assert.equal(messages[0].kind, 'media')
  assert.equal(messages[0].mediaType, 'image')
  assert.equal(messages[0].text, '')
})

test('keeps a caption before a media marker as text with the media type', () => {
  const { messages } = parseChat('[1/01/26, 01:57:03] Ana: mira esto image omitted')
  assert.equal(messages[0].kind, 'text')
  assert.equal(messages[0].mediaType, 'image')
  assert.equal(messages[0].text, 'mira esto')
})

test('classifies voice and video calls as calls', () => {
  const { messages } = parseChat('[1/01/26, 01:57:03] Ana: voice call\n[1/01/26, 02:00:00] Leo: video call')
  assert.deepEqual(messages.map((message) => message.kind), ['call', 'call'])
})

test('classifies deleted markers as deleted', () => {
  const { messages } = parseChat('[1/01/26, 01:57:03] Ana: This message was deleted\n[1/01/26, 01:58:03] Leo: You deleted this message')
  assert.deepEqual(messages.map((message) => message.kind), ['deleted', 'deleted'])
})

test('strips the edited marker from the text', () => {
  const { messages } = parseChat('[1/01/26, 01:57:03] Ana: hola <This message was edited>')
  assert.equal(messages[0].text, 'hola')
})

test('drops the end-to-end encryption notice as system', () => {
  const raw = '[1/01/26, 01:00:00] Ana: Messages and calls are end-to-end encrypted. No one outside of this chat can read them.\n[1/01/26, 01:57:03] Ana: hola'
  const { messages, report } = parseChat(raw)
  assert.equal(messages.length, 1)
  assert.equal(report.system, 1)
})

test('drops a header with an empty body and counts it', () => {
  const { messages, report } = parseChat('[1/01/26, 01:57:03] Ana: \n[1/01/26, 01:58:03] Leo: hola')
  assert.equal(messages.length, 1)
  assert.equal(report.emptyBody, 1)
})

test('reads 12 hour am and pm times', () => {
  const raw = '12/03/26, 12:05 a. m. - Ana: a\n12/03/26, 12:05 p. m. - Ana: b\n12/03/26, 9:30 p. m. - Ana: c\n12/03/26, 9:30 a. m. - Ana: d'
  const { messages } = parseChat(raw)
  assert.deepEqual(messages.map((message) => message.hour), [0, 12, 21, 9])
})

test('stores speakers as indices and names only in the speakers list', () => {
  const { messages, speakers } = parseChat('[1/01/26, 01:00:00] Ana: a\n[1/01/26, 01:01:00] Leo: b\n[1/01/26, 01:02:00] Ana: c')
  assert.deepEqual(messages.map((message) => message.speaker), [0, 1, 0])
  assert.deepEqual(speakers, ['Ana', 'Leo'])
  assert.ok(!JSON.stringify(messages).includes('Ana'))
})

test('counts lines before any header as unparsed', () => {
  const { report, messages } = parseChat('basura\n[1/01/26, 01:00:00] Ana: a')
  assert.equal(report.unparsed, 1)
  assert.equal(messages.length, 1)
})

test('throws on a month above 12 and still parses valid lines', () => {
  assert.throws(() => parseChat('[1/01/26, 10:00:00] A: x\n[1/13/26, 10:00:00] A: y'), /Unsupported date order/)
  assert.equal(parseChat('[31/12/26, 10:00:00] A: x').messages.length, 1)
})

test('android media placeholder is a media message', () => {
  const { messages } = parseChat('12/03/26, 21:45 - Leo: <Media omitted>\n12/03/26, 21:46 - Leo: <Multimedia omitido>')
  assert.deepEqual(messages.map((message) => message.kind), ['media', 'media'])
})
