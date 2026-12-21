export function resolveCollisions(bodies) {
  for (let first = 0; first < bodies.length; first += 1) {
    for (let second = first + 1; second < bodies.length; second += 1) {
      const a = bodies[first]
      const b = bodies[second]
      const overlapX = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x)
      const overlapY = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y)
      if (overlapX <= 0 || overlapY <= 0) continue
      const axis = overlapX < overlapY ? 'x' : 'y'
      const size = axis === 'x' ? 'w' : 'h'
      const speed = axis === 'x' ? 'vx' : 'vy'
      const overlap = axis === 'x' ? overlapX : overlapY
      const direction = a[axis] + a[size] / 2 < b[axis] + b[size] / 2 ? -1 : 1
      const shareA = b.pinned ? 1 : a.pinned ? 0 : 0.5
      a[axis] += direction * overlap * shareA
      b[axis] -= direction * overlap * (1 - shareA)
      if (!a.pinned && !b.pinned) {
        const swap = a[speed]
        a[speed] = b[speed]
        b[speed] = swap
      } else if (b.pinned && !a.pinned) a[speed] = direction * Math.abs(a[speed])
      else if (a.pinned && !b.pinned) b[speed] = -direction * Math.abs(b[speed])
    }
  }
}
