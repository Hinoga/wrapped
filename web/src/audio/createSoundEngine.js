import { CUE_TABLE } from './cueTable.js'
import { playTone } from './playTone.js'

const MASTER_GAIN = 0.55

export function createSoundEngine() {
  let context = null
  let master = null
  let muted = false

  const schedule = (cue) => {
    const tones = [...CUE_TABLE.tick.map((tone) => ({ ...tone, g: 0.03 })), ...(cue === 'tick' ? [] : CUE_TABLE[cue] ?? [])]
    for (const tone of tones) playTone(context, master, tone, context.currentTime)
  }

  return {
    unlock() {
      if (!context) {
        const AudioContextClass = window.AudioContext ?? window.webkitAudioContext
        if (!AudioContextClass) return
        if (navigator.audioSession) navigator.audioSession.type = 'playback'
        context = new AudioContextClass()
        master = context.createGain()
        master.gain.value = MASTER_GAIN
        master.connect(context.destination)
      }
      if (context.state !== 'running') context.resume()
    },
    play(cue) {
      if (!context || muted) return
      if (context.state === 'running') schedule(cue)
      else context.resume().then(() => schedule(cue))
    },
    setMuted(value) {
      muted = value
    },
    isMuted: () => muted,
  }
}
