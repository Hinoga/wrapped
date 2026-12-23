import { localDate } from '../schedule/localDate.js'
import { SCENE_START_HOURS } from './sceneStartHours.js'

export function unlockedScenes(sceneDate, now) {
  const today = localDate(now)
  if (today < sceneDate) return 0
  if (today > sceneDate) return SCENE_START_HOURS.length
  return SCENE_START_HOURS.filter((hour) => hour <= now.getHours()).length
}
