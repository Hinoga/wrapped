const DATE = /^\d{4}-\d{2}-\d{2}$/
const GESTURES = ['tap', 'hold', 'cell']
const HOLD_TARGETS = ['.signature']

function itemProblems(item, stats) {
  const label = `hunt item "${item.id}"`
  const problems = []
  for (const field of ['id', 'emoji', 'line', 'hint']) if (!item[field]) problems.push(`${label}: ${field} is required`)
  if (!['easy', 'medium', 'hard'].includes(item.tier)) problems.push(`${label}: tier must be easy, medium or hard`)
  if (!item.spot?.slide || !GESTURES.includes(item.spot.gesture)) problems.push(`${label}: spot needs a slide and a gesture (${GESTURES.join(', ')})`)
  else if (item.spot.gesture === 'tap' && !item.spot.at) problems.push(`${label}: a tap spot needs "at"`)
  else if (item.spot.gesture === 'hold' && !HOLD_TARGETS.includes(item.spot.selector)) problems.push(`${label}: a hold spot needs a selector from ${HOLD_TARGETS.join(', ')}`)
  else if (item.spot.gesture === 'cell') {
    if (!item.spot.message) problems.push(`${label}: a cell spot needs a message`)
    if (!DATE.test(item.spot.date ?? '')) problems.push(`${label}: a cell spot needs a date`)
    else if (item.spot.date < stats.daily.start || item.spot.date > stats.data_through) problems.push(`${label}: ${item.spot.date} is outside the data`)
  }
  return problems
}

export function assertHunt(hunt, stats) {
  if (!hunt) return []
  const problems = []
  for (const field of ['title', 'intro', 'prize_title', 'prize_signature', 'found_label']) if (!hunt[field]) problems.push(`hunt.${field} is required`)
  if (!hunt.items?.length) problems.push('hunt.items is empty')
  const ids = (hunt.items ?? []).map((item) => item.id)
  if (new Set(ids).size !== ids.length) problems.push('hunt item ids must be unique')
  for (const item of hunt.items ?? []) problems.push(...itemProblems(item, stats))
  return problems
}
