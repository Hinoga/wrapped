export function createInMemoryClock(start) {
  let current = start.getTime()
  let pending = null
  let wake = null
  return {
    now: () => new Date(current),
    wait(ms, callback) {
      const timer = { ms, callback }
      pending = timer
      return () => {
        if (pending === timer) pending = null
      }
    },
    onWake(callback) {
      wake = callback
      return () => {
        wake = null
      }
    },
    advance() {
      const timer = pending
      pending = null
      current += timer.ms
      timer.callback()
    },
    sleep(ms) {
      current += ms
      wake?.()
    },
    pendingMs: () => pending?.ms ?? null,
    isListening: () => wake !== null,
  }
}
