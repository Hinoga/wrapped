export function keepInside(bodies, box) {
  for (const body of bodies) {
    body.x = Math.min(Math.max(0, body.x), Math.max(0, box.width - body.w))
    body.y = Math.min(Math.max(0, body.y), Math.max(0, box.height - body.h))
  }
}
