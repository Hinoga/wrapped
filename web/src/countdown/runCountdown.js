import { getPhase } from '../schedule/getPhase.js'
import { timeUntil } from '../schedule/timeUntil.js'

const TEASER_MS = 7000

export function runCountdown({ schedule, teasers, view, clock, onDone, sceneCount = () => 0 }) {
  const startedAt = clock.now().getTime()
  let cancel = () => {}
  let unsubscribe = () => {}
  let done = false

  const tick = () => {
    if (done) return
    cancel()
    const now = clock.now()
    if (getPhase(schedule, now) !== 'countdown') {
      done = true
      unsubscribe()
      onDone()
      return
    }
    view.showTime(timeUntil(schedule.unlock_date, now))
    view.showScenes?.(sceneCount(now))
    if (teasers.length) view.showTeaser(teasers[Math.floor((now.getTime() - startedAt) / TEASER_MS) % teasers.length])
    cancel = clock.wait(1000 - now.getMilliseconds(), tick)
  }

  unsubscribe = clock.onWake(tick)
  tick()
}
