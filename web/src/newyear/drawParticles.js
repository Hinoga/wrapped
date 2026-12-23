export function drawParticles(context, particles) {
  for (const particle of particles) {
    if (particle.delay > 0) continue
    context.globalAlpha = Math.max(0, Math.min(1, particle.life / (particle.ttl ?? 1)))
    if (particle.kind === 'emoji') {
      context.font = `${particle.size}px serif`
      context.fillText(particle.glyph, particle.x, particle.y)
    } else if (particle.kind === 'confetti') {
      context.save()
      context.translate(particle.x, particle.y)
      context.rotate(particle.rot ?? 0)
      context.fillStyle = particle.color
      context.fillRect(-particle.size, -particle.size / 2, particle.size * 2, particle.size)
      context.restore()
    } else {
      context.fillStyle = particle.color
      context.beginPath()
      context.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
      context.fill()
    }
  }
  context.globalAlpha = 1
}
