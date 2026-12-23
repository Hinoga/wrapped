export function stepParticles(particles, dt) {
  return particles
    .map((particle) => {
      if (particle.delay > 0) return { ...particle, delay: particle.delay - dt }
      return {
        ...particle,
        x: particle.x + particle.vx * dt,
        y: particle.y + particle.vy * dt,
        vx: particle.vx * (particle.drag ?? 1),
        vy: particle.vy * (particle.drag ?? 1) + particle.g * dt,
        rot: (particle.rot ?? 0) + (particle.spin ?? 0) * dt,
        life: particle.life - dt,
      }
    })
    .filter((particle) => particle.life > 0)
}
