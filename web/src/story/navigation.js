const LOCK_MS = 250

export function createNavigation(total) {
  return { index: 0, total, lockedUntil: 0 }
}

export function navigate(state, action, now) {
  if (now < state.lockedUntil) return state
  if (action === 'next' && state.index < state.total - 1) return { ...state, index: state.index + 1, lockedUntil: now + LOCK_MS }
  if (action === 'back' && state.index > 0) return { ...state, index: state.index - 1, lockedUntil: now + LOCK_MS }
  return state
}

export function progressOf(state) {
  return state.total > 1 ? state.index / (state.total - 1) : 1
}
