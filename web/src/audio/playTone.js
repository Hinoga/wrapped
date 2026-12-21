export function playTone(context, destination, tone, startAt) {
  const begin = startAt + (tone.t ?? 0)
  const oscillator = context.createOscillator()
  const gain = context.createGain()
  oscillator.type = tone.type ?? 'sine'
  oscillator.frequency.setValueAtTime(tone.f, begin)
  if (tone.to) oscillator.frequency.exponentialRampToValueAtTime(tone.to, begin + tone.d)
  gain.gain.setValueAtTime(0.0001, begin)
  gain.gain.exponentialRampToValueAtTime(tone.g, begin + 0.015)
  gain.gain.exponentialRampToValueAtTime(0.0001, begin + tone.d)
  oscillator.connect(gain).connect(destination)
  oscillator.start(begin)
  oscillator.stop(begin + tone.d + 0.05)
}
