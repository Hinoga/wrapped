const PENTATONIC = [523.25, 587.33, 659.25, 783.99, 880, 1046.5]

const ascending = (count, from, to, step, gain) =>
  Array.from({ length: count }, (_, index) => ({ f: from + ((to - from) * index) / count, t: index * step, d: 0.06, g: gain, type: 'triangle' }))

const cascade = PENTATONIC.concat(PENTATONIC.slice().reverse()).map((f, index) => ({ f, t: index * 0.11, d: 0.5, g: 0.04 }))

export const CUE_TABLE = {
  tick: [{ f: 660, d: 0.08, g: 0.05 }],
  pad: [{ f: 220, d: 2.6, g: 0.04 }, { f: 329.6, t: 0.2, d: 2.4, g: 0.035 }, { f: 440, t: 0.5, d: 2, g: 0.02 }],
  pop: [{ f: 400, to: 900, d: 0.09, g: 0.07 }],
  count: [...ascending(14, 600, 1200, 0.07, 0.03), { f: 523.25, t: 1.05, d: 1.4, g: 0.06 }, { f: 659.25, t: 1.05, d: 1.4, g: 0.05 }],
  cascade,
  rise: [{ f: 300, to: 900, d: 0.8, g: 0.04 }, { f: 1046.5, t: 0.85, d: 1.6, g: 0.05 }],
  chips: PENTATONIC.slice(0, 5).map((f, index) => ({ f, t: index * 0.13, d: 0.3, g: 0.045 })),
  laugh: [{ f: 600, to: 760, d: 0.1, g: 0.05 }, { f: 760, to: 600, t: 0.12, d: 0.1, g: 0.05 }, { f: 600, to: 800, t: 0.24, d: 0.12, g: 0.05 }],
  wink: [{ f: 300, to: 700, d: 0.14, g: 0.06 }],
  quote: [{ f: 261.6, d: 2, g: 0.03 }, { f: 329.6, d: 2, g: 0.025 }, { f: 392, d: 2, g: 0.025 }],
  flip: [{ f: 880, to: 440, d: 0.12, g: 0.05 }],
  photo: [{ f: 523.25, d: 0.12, g: 0.04 }, { f: 784, t: 0.06, d: 0.14, g: 0.035 }],
  bell: [{ f: 523.25, d: 3, g: 0.07 }, { f: 1444, d: 2, g: 0.03 }, { f: 784, t: 0.25, d: 2.4, g: 0.04 }],
  sparkle: [1318, 1568, 1760, 2093, 1568, 2349].map((f, index) => ({ f, t: index * 0.09, d: 0.5, g: 0.03 })),
  finale: [
    { f: 261.6, d: 3.5, g: 0.035 }, { f: 329.6, t: 0.1, d: 3.4, g: 0.03 }, { f: 392, t: 0.2, d: 3.3, g: 0.03 }, { f: 493.9, t: 0.3, d: 3.2, g: 0.025 },
    ...[1568, 2093, 1760, 2349].map((f, index) => ({ f, t: 0.8 + index * 0.18, d: 0.6, g: 0.025 })),
    { f: 60, t: 2.2, d: 0.35, g: 0.2 }, { f: 55, t: 2.45, d: 0.4, g: 0.2 },
  ],
}
