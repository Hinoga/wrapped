import { test } from 'node:test'
import assert from 'node:assert/strict'
import { assertHunt } from './assertHunt.js'
import { assertWaiting } from './assertWaiting.js'
import { waitingTexts } from './waitingTexts.js'
import { huntTexts } from './huntTexts.js'

const stats = { daily: { start: '2026-01-01' }, data_through: '2026-12-21' }
const item = (patch = {}) => ({ id: 'a', tier: 'easy', emoji: 'e', line: 'l', hint: 'h', spot: { slide: 'cover', gesture: 'tap', at: { left: '1%' } }, ...patch })
const hunt = (items = [item()]) => ({ title: 't', intro: 'i', prize_title: 'p', prize_signature: 's', items })

test('a complete hunt has no problems and none is fine', () => {
  assert.deepEqual(assertHunt(hunt(), stats), [])
  assert.deepEqual(assertHunt(undefined, stats), [])
})

test('rejects duplicate ids, a bad tier and missing gesture data', () => {
  assert.match(assertHunt(hunt([item(), item()]), stats).join(), /unique/)
  assert.match(assertHunt(hunt([item({ tier: 'x' })]), stats).join(), /tier/)
  assert.match(assertHunt(hunt([item({ spot: { slide: 'cover', gesture: 'tap' } })]), stats).join(), /needs "at"/)
  assert.match(assertHunt(hunt([item({ spot: { slide: 'cover', gesture: 'hold' } })]), stats).join(), /selector/)
  assert.match(assertHunt(hunt([item({ spot: { slide: 'cover', gesture: 'swipe' } })]), stats).join(), /gesture/)
})

test('a cell spot must be a date inside the data', () => {
  assert.match(assertHunt(hunt([item({ spot: { slide: 'every-day', gesture: 'cell', date: '2027-01-01' } })]), stats).join(), /outside the data/)
  assert.match(assertHunt(hunt([item({ spot: { slide: 'every-day', gesture: 'cell' } })]), stats).join(), /needs a date/)
  assert.deepEqual(assertHunt(hunt([item({ spot: { slide: 'every-day', gesture: 'cell', date: '2026-07-25' } })]), stats), [])
})

const game = { type: 'catch', intro: 'i', emojis: ['e'], seconds: 3 }
const scene = (patch = {}) => ({ icon: 'i', kicker: 'k', title: 't', clue: 'c', game, ...patch })
const waiting = (scenes = [scene(), scene(), scene(), scene()]) => ({ date: '2026-12-24', scenes })

test('a complete waiting config has no problems', () => {
  assert.deepEqual(assertWaiting(waiting(), '2026-12-25'), [])
  assert.deepEqual(assertWaiting(undefined, '2026-12-25'), [])
})

test('waiting needs a date before the unlock and one scene per start hour', () => {
  assert.match(assertWaiting({ ...waiting(), date: '2026-12-25' }, '2026-12-25').join(), /before unlock_date/)
  assert.match(assertWaiting({ ...waiting(), date: 'x' }, '2026-12-25').join(), /YYYY-MM-DD/)
  assert.match(assertWaiting(waiting([scene()]), '2026-12-25').join(), /exactly 4 scenes/)
})

test('waiting scenes need their fields and valid games', () => {
  assert.match(assertWaiting(waiting([scene({ clue: '' }), scene(), scene(), scene()]), '2026-12-25').join(), /clue is required/)
  assert.match(assertWaiting(waiting([scene({ game: { type: 'nope' } }), scene(), scene(), scene()]), '2026-12-25').join(), /unknown game type/)
  const phrases = { type: 'phrases', intro: 'i', rounds: [{ before: 'a', after: 'b', options: ['x', 'y'], answer: 'z' }] }
  assert.match(assertWaiting(waiting([scene({ game: phrases }), scene(), scene(), scene()]), '2026-12-25').join(), /not among its options/)
  assert.match(assertWaiting(waiting([scene({ game: { type: 'pairs', pairs: [{}] } }), scene(), scene(), scene()]), '2026-12-25').join(), /at least two pairs/)
  assert.match(assertWaiting(waiting([scene({ game: { type: 'key', lines: [], holdMs: 1 } }), scene(), scene(), scene()]), '2026-12-25').join(), /lines and holdMs/)
})

test('every game and hunt text is collected for the privacy scan', () => {
  const games = [
    { type: 'pairs', intro: 'pi', pairs: [{ emoji: 'e', label: 'pl' }] },
    { type: 'phrases', intro: 'qi', rounds: [{ before: 'qb', after: 'qa', options: ['qo'], answer: 'qo' }] },
    { type: 'catch', intro: 'ci' },
    { type: 'key', intro: 'ki', lines: ['kl'] },
  ]
  const texts = waitingTexts({ scenes: games.map((entry) => scene({ game: entry })) })
  for (const expected of ['pi', 'pl', 'qi', 'qb', 'qa', 'qo', 'ci', 'ki', 'kl', 'k', 't', 'c']) assert.ok(texts.includes(expected), expected)
  assert.deepEqual(huntTexts(hunt()).sort(), ['h', 'i', 'l', 'p', 's', 't'])
  assert.deepEqual(huntTexts(undefined), [])
})

test('a hold spot only accepts a known target', () => {
  assert.match(assertHunt(hunt([item({ spot: { slide: 'closing', gesture: 'hold', selector: '[' } })]), stats).join(), /selector from/)
  assert.deepEqual(assertHunt(hunt([item({ spot: { slide: 'closing', gesture: 'hold', selector: '.signature' } })]), stats), [])
})

test('text collection survives malformed config so the readable error can be raised', () => {
  assert.deepEqual(huntTexts({ title: 't' }), ['t', undefined, undefined, undefined])
  assert.doesNotThrow(() => waitingTexts({ scenes: [{ kicker: 'k', title: 't', clue: 'c', game: { type: 'pairs' } }, { kicker: 'k', title: 't', clue: 'c' }] }))
})
