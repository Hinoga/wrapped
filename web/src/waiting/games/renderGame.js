import { renderPairsGame } from './renderPairsGame.js'
import { renderPhrasesGame } from './renderPhrasesGame.js'
import { renderCatchGame } from './renderCatchGame.js'
import { renderKeyGame } from './renderKeyGame.js'

const RENDERERS = { pairs: renderPairsGame, phrases: renderPhrasesGame, catch: renderCatchGame, key: renderKeyGame }

export function renderGame(game, context) {
  return RENDERERS[game.type](game, context)
}
