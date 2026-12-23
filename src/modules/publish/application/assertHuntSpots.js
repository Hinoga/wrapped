import { buildSlides } from '../../../../web/src/story/buildSlides.js'

export function assertHuntSpots(payload) {
  const hunt = payload.config.hunt
  if (!hunt) return
  const ids = new Set(buildSlides(payload).map((slide) => slide.id))
  const missing = hunt.items.filter((item) => !ids.has(item.spot.slide)).map((item) => `${item.id} -> ${item.spot.slide}`)
  if (missing.length) throw new Error(`Hunt spots point to slides that do not exist: ${missing.join(', ')}`)
}
