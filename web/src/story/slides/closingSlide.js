export function closingSlide({ config }) {
  return {
    id: 'closing',
    chapter: 3,
    cue: 'finale',
    theme: 'night',
    kicker: '',
    headline: config.closing_text,
    lines: config.closing_lines,
    signature: config.signature,
    visual: { type: 'glow', hearts: true },
  }
}
