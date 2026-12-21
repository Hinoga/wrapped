import { renderGlow } from './renderGlow.js'
import { renderChat } from './renderChat.js'
import { renderCounter } from './renderCounter.js'
import { renderHeatmap } from './renderHeatmap.js'
import { renderBars } from './renderBars.js'
import { renderGuess } from './renderGuess.js'
import { renderChips } from './renderChips.js'
import { renderCounters } from './renderCounters.js'
import { renderLines } from './renderLines.js'
import { renderPhotos } from './renderPhotos.js'
import { renderPick } from './renderPick.js'
import { renderMosaic } from './renderMosaic.js'
import { renderQuote } from './renderQuote.js'

const RENDERERS = {
  glow: renderGlow, chat: renderChat, counter: renderCounter, heatmap: renderHeatmap, bars: renderBars,
  guess: renderGuess, chips: renderChips, counters: renderCounters, lines: renderLines, photos: renderPhotos,
  pick: renderPick, mosaic: renderMosaic, quote: renderQuote,
}

export function renderVisual(visual) {
  return RENDERERS[visual.type](visual)
}
