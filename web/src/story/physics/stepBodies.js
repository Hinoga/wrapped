const DAMPING = 0.992
const MIN_SPEED = 0.14
const RECOVERY = 0.03

export function stepBodies(bodies, box, scale = 1) {
  for (const body of bodies) {
    if (body.pinned) continue
    const damping = Math.pow(DAMPING, scale)
    body.vx *= damping
    body.vy *= damping
    const speed = Math.hypot(body.vx, body.vy)
    if (speed === 0) body.vx = MIN_SPEED
    else if (speed < MIN_SPEED) {
      const factor = 1 + RECOVERY * scale
      body.vx *= factor
      body.vy *= factor
    }
    body.x += body.vx * scale
    body.y += body.vy * scale
    if (body.x < 0) {
      body.x = 0
      body.vx = Math.abs(body.vx)
    } else if (body.x + body.w > box.width) {
      body.x = box.width - body.w
      body.vx = -Math.abs(body.vx)
    }
    if (body.y < 0) {
      body.y = 0
      body.vy = Math.abs(body.vy)
    } else if (body.y + body.h > box.height) {
      body.y = box.height - body.h
      body.vy = -Math.abs(body.vy)
    }
  }
}
