import { test } from 'node:test'
import assert from 'node:assert/strict'
import { publishWaiting } from './publishWaiting.js'
import { publishHunt } from './publishHunt.js'

const scene = (game) => ({ icon: 'i', kicker: 'k', title: 't', clue: 'c', secret: 'privado', game })

test('publishes explicit fields for every game type', () => {
  const waiting = {
    date: '2026-12-24',
    private: 'x',
    scenes: [
      scene({ type: 'pairs', intro: 'a', pairs: [{ emoji: 'e', label: 'l', extra: 'x' }], extra: 'x' }),
      scene({ type: 'phrases', intro: 'a', rounds: [{ before: 'b', after: 'a', options: ['o'], answer: 'o', extra: 'x' }] }),
      scene({ type: 'catch', intro: 'a', rule: 'r', win: 'w', lose: 'l', goal: 1, emojis: ['e'], seconds: 5, extra: 'x' }),
      scene({ type: 'key', intro: 'a', lines: ['l'], holdMs: 100, extra: 'x' }),
    ],
  }
  const published = publishWaiting(waiting)
  assert.deepEqual(Object.keys(published).sort(), ['date', 'scenes'])
  assert.deepEqual(published.scenes[0], { icon: 'i', kicker: 'k', title: 't', clue: 'c', game: { type: 'pairs', intro: 'a', pairs: [{ emoji: 'e', label: 'l' }] } })
  assert.deepEqual(published.scenes[1].game.rounds[0], { before: 'b', after: 'a', options: ['o'], answer: 'o' })
  assert.deepEqual(published.scenes[2].game, { type: 'catch', intro: 'a', rule: 'r', win: 'w', lose: 'l', goal: 1, emojis: ['e'], seconds: 5 })
  assert.deepEqual(published.scenes[3].game, { type: 'key', intro: 'a', lines: ['l'], holdMs: 100 })
})

test('rejects an unknown game type', () => {
  assert.throws(() => publishWaiting({ date: 'd', scenes: [scene({ type: 'nope' })] }), /Unknown game type/)
})

test('publishes the hunt with explicit fields only', () => {
  const hunt = { title: 't', intro: 'i', prize_title: 'p', prize_signature: 's', found_label: 'f', secret: 'x', items: [{ id: 'a', tier: 'easy', emoji: 'e', line: 'l', hint: 'h', secret: 'x', spot: { slide: 'cover', gesture: 'tap' } }] }
  assert.deepEqual(publishHunt(hunt), { title: 't', intro: 'i', prize_title: 'p', prize_signature: 's', found_label: 'f', items: [{ id: 'a', tier: 'easy', emoji: 'e', line: 'l', hint: 'h', spot: { slide: 'cover', gesture: 'tap' } }] })
})

test('publishes only the known spot fields', () => {
  const hunt = { title: 't', intro: 'i', prize_title: 'p', prize_signature: 's', items: [{ id: 'a', tier: 'easy', emoji: 'e', line: 'l', hint: 'h', spot: { slide: 'cover', gesture: 'tap', at: { left: '1%' }, note: 'privado' } }] }
  assert.deepEqual(publishHunt(hunt).items[0].spot, { slide: 'cover', gesture: 'tap', at: { left: '1%' } })
})
