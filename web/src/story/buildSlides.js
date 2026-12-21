import { coverSlide } from './slides/coverSlide.js'
import { firstMessageSlide } from './slides/firstMessageSlide.js'
import { numberSlide } from './slides/numberSlide.js'
import { everyDaySlide } from './slides/everyDaySlide.js'
import { monthsSlide } from './slides/monthsSlide.js'
import { hourSlide } from './slides/hourSlide.js'
import { wordsSlide } from './slides/wordsSlide.js'
import { phrasesSlide } from './slides/phrasesSlide.js'
import { playfulSlide } from './slides/playfulSlide.js'
import { sceneSlides } from './slides/sceneSlides.js'
import { closingSlide } from './slides/closingSlide.js'

const BUILDERS = [
  coverSlide, firstMessageSlide, numberSlide, everyDaySlide, monthsSlide, hourSlide, wordsSlide,
  phrasesSlide, playfulSlide, sceneSlides, closingSlide,
]

export function buildSlides(payload) {
  return BUILDERS.flatMap((build) => build(payload)).filter(Boolean)
}
