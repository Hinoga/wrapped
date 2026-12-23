import { test } from 'node:test'
import assert from 'node:assert/strict'
import { runCountdown } from './runCountdown.js'
import { createInMemoryClock } from './createInMemoryClock.js'

const schedule = { unlock_date: '2026-12-25', expire_date: '2026-12-31' }

function start(now, teasers = ['uno', 'dos']) {
  const clock = createInMemoryClock(now)
  const times = []
  const shown = []
  let finished = 0
  const view = { showTime: (time) => times.push(time), showTeaser: (teaser) => shown.push(teaser) }
  runCountdown({ schedule, teasers, view, clock, onDone: () => { finished += 1 } })
  return { clock, times, shown, finished: () => finished }
}

test('shows the time at once and then on each second boundary', () => {
  const run = start(new Date(2026, 11, 24, 23, 0, 0, 400))
  assert.equal(run.clock.pendingMs(), 600)
  run.clock.advance()
  run.clock.advance()
  assert.deepEqual(run.times.map((time) => [time.minutes, time.seconds]), [[59, 59], [59, 59], [59, 58]])
  assert.equal(run.clock.pendingMs(), 1000)
})

test('changes the teaser every seven seconds and starts over after the last', () => {
  const run = start(new Date(2026, 11, 24, 12, 0, 0))
  for (let second = 0; second < 14; second += 1) run.clock.advance()
  assert.deepEqual([run.shown[0], run.shown[6], run.shown[7], run.shown[13], run.shown[14]], ['uno', 'uno', 'dos', 'dos', 'uno'])
})

test('shows no teaser when there is none', () => {
  assert.deepEqual(start(new Date(2026, 11, 24, 12), []).shown, [])
})

test('hands over exactly at local midnight of the unlock date and stops', () => {
  const run = start(new Date(2026, 11, 24, 23, 59, 59))
  assert.equal(run.finished(), 0)
  run.clock.advance()
  assert.equal(run.finished(), 1)
  assert.equal(run.clock.pendingMs(), null)
  assert.equal(run.clock.isListening(), false)
})

test('catches up and hands over once when the phone wakes after midnight', () => {
  const run = start(new Date(2026, 11, 24, 20))
  run.clock.sleep(5 * 3600000)
  assert.equal(run.finished(), 1)
  assert.equal(run.clock.pendingMs(), null)
})

test('refreshes on wake without stacking timers', () => {
  const run = start(new Date(2026, 11, 24, 12))
  run.clock.sleep(30000)
  assert.equal(run.times.at(-1).seconds, 30)
  assert.equal(run.times.length, 2)
  run.clock.advance()
  assert.equal(run.times.length, 3)
})

test('reports how many scenes are open on every tick', () => {
  const clock = createInMemoryClock(new Date(2026, 11, 24, 10, 59, 58))
  const counts = []
  runCountdown({
    schedule,
    teasers: [],
    view: { showTime: () => {}, showTeaser: () => {}, showScenes: (count) => counts.push(count) },
    clock,
    onDone: () => {},
    sceneCount: (now) => (now.getHours() >= 11 ? 2 : 1),
  })
  clock.advance()
  clock.advance()
  clock.advance()
  assert.deepEqual(counts, [1, 1, 2, 2])
})
