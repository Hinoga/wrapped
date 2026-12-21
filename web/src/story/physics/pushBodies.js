export function pushBodies(bodies, point, radius, strength, maxSpeed) {
  for (const body of bodies) {
    if (body.pinned) continue
    const dx = body.x + body.w / 2 - point.x
    const dy = body.y + body.h / 2 - point.y
    const distance = Math.hypot(dx, dy)
    if (distance > radius) continue
    const falloff = (radius - distance) / radius
    const force = falloff * falloff * strength
    const norm = distance || 1
    body.vx += (dx / norm) * force
    body.vy += (dy / norm) * force
    const speed = Math.hypot(body.vx, body.vy)
    if (speed > maxSpeed) {
      body.vx = (body.vx / speed) * maxSpeed
      body.vy = (body.vy / speed) * maxSpeed
    }
  }
}
