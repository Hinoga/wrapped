import { localDate } from './localDate.js'

export function getPhase(schedule, now) {
  const today = localDate(now)
  if (today < schedule.unlock_date) return 'countdown'
  if (today > schedule.expire_date) return 'expired'
  return 'story'
}
