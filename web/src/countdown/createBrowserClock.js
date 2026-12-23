export function createBrowserClock() {
  return {
    now: () => new Date(),
    wait(ms, callback) {
      const id = setTimeout(callback, ms)
      return () => clearTimeout(id)
    },
    onWake(callback) {
      document.addEventListener('visibilitychange', callback)
      return () => document.removeEventListener('visibilitychange', callback)
    },
  }
}
